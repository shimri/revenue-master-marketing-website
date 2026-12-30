// The visitor's choice about optional tools (analytics and the like). Nothing optional loads before a yes.
// The app at revenuemaster.io has the same logic in client/src/consent/cookie-consent.js.

export const CONSENT_KEY = 'rm.consent';
/** Six months; after that the visitor is asked again. */
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;
/** The date at the top of the Cookie Policy, which a record of a choice names. Change both together, on the website and in the app. */
export const POLICY_VERSION = '2026-12-30';

/** @typedef {{ id: string, accepted: boolean, policyVersion: string, chosenAt: string }} ChoiceRecord */

/**
 * @param {{
 *   tools: Array<{ id: string, load: () => void, stop?: () => void }>,
 *   storage?: { getItem(key: string): string | null, setItem(key: string, value: string): void } | null,
 *   now?: () => number,
 *   newId?: () => string | undefined,
 *   send?: (choice: ChoiceRecord) => Promise<boolean>,
 * }} options send: puts a choice on our server, and says whether it arrived
 */
export function createConsent({
  tools, storage = null, now = Date.now, newId = () => globalThis.crypto?.randomUUID?.(), send = async () => false,
}) {
  const running = new Set();
  let saved = read();

  function read() {
    try {
      const value = JSON.parse(storage?.getItem(CONSENT_KEY) || 'null');
      if (!value || typeof value.at !== 'number' || !Array.isArray(value.tools)) return null;
      return value;
    } catch {
      return null; // Blocked or damaged storage is never consent.
    }
  }

  /** The saved answer, only while it is fresh and covers every tool the site has now. */
  function current() {
    if (!saved || now() - saved.at > CONSENT_MAX_AGE_MS) return null;
    return tools.every((tool) => saved.tools.includes(tool.id)) ? saved : null;
  }

  function keep(value) {
    saved = value;
    try { storage?.setItem(CONSENT_KEY, JSON.stringify(saved)); } catch { /* The choice still holds for this visit. */ }
  }

  function save(accepted) {
    // The number is new for every choice, so that records of one visitor cannot be connected.
    const id = accepted === null ? undefined : newId();
    keep({
      accepted, tools: tools.map((tool) => tool.id), at: now(),
      ...(id && { id, policyVersion: POLICY_VERSION, unsent: true }),
    });
  }

  /** Sends the saved choice to our server until it has arrived once. A failure never reaches the visitor. */
  async function sendUnsent() {
    if (!saved?.unsent || !saved.id || !saved.policyVersion || saved.accepted === null) return;
    const { id, accepted, policyVersion, at } = saved;
    let arrived = false;
    try {
      arrived = await send({ id, accepted, policyVersion, chosenAt: new Date(at).toISOString() });
    } catch { /* The next page load sends it again. */ }
    // A newer choice, here or in another tab, stays as it is.
    if (!arrived || saved.id !== id || (read() ?? saved).id !== id) return;
    const { unsent, ...sent } = saved;
    keep(sent);
  }

  function choice() {
    return tools.length ? current()?.accepted ?? null : null;
  }

  /** Loads the optional tools, only after a yes, and each one once. */
  function apply() {
    if (choice() !== true) return;
    for (const tool of tools) {
      if (running.has(tool.id)) continue;
      running.add(tool.id);
      tool.load();
    }
  }

  return {
    asksForChoice: tools.length > 0,
    needsNotice: () => current() === null,
    /** true = accepted, false = declined, null = not answered (or nothing to ask). */
    choice,
    apply,
    sendUnsent,
    /** Closes the notice of a site that has nothing optional to ask about. */
    acknowledge: () => save(null),
    /** @param {boolean} accepted @returns {{ reload: boolean }} reload: a tool that already ran must leave the page */
    decide(accepted) {
      save(accepted);
      sendUnsent();
      if (accepted) { apply(); return { reload: false }; }
      const stopped = tools.filter((tool) => running.has(tool.id));
      for (const tool of stopped) { running.delete(tool.id); tool.stop?.(); }
      return { reload: stopped.length > 0 };
    },
  };
}

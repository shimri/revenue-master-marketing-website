// The visitor's choice about optional tools (analytics and the like). Nothing optional loads before a yes.
// The app at revenuemaster.io has the same logic in client/src/consent/cookie-consent.js.

export const CONSENT_KEY = 'rm.consent';
/** Six months; after that the visitor is asked again. */
export const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000;

/**
 * @param {{
 *   tools: Array<{ id: string, load: () => void, stop?: () => void }>,
 *   storage?: { getItem(key: string): string | null, setItem(key: string, value: string): void } | null,
 *   now?: () => number,
 * }} options
 */
export function createConsent({ tools, storage = null, now = Date.now }) {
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

  function save(accepted) {
    saved = { accepted, tools: tools.map((tool) => tool.id), at: now() };
    try { storage?.setItem(CONSENT_KEY, JSON.stringify(saved)); } catch { /* The choice still holds for this visit. */ }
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
    /** Closes the notice of a site that has nothing optional to ask about. */
    acknowledge: () => save(null),
    /** @param {boolean} accepted @returns {{ reload: boolean }} reload: a tool that already ran must leave the page */
    decide(accepted) {
      save(accepted);
      if (accepted) { apply(); return { reload: false }; }
      const stopped = tools.filter((tool) => running.has(tool.id));
      for (const tool of stopped) { running.delete(tool.id); tool.stop?.(); }
      return { reload: stopped.length > 0 };
    },
  };
}

// Counts page views and clicks with PostHog, without cookies and without anything stored in the browser.
// It is an optional tool: helpers/cookie-consent.mjs loads it only after the visitor accepts.
// The app at revenuemaster.io has the same logic in client/src/analytics/usage-analytics.js.

/** Everything that may leave the browser. A detail that is not listed here is never sent. */
const ALLOWED = new Set([
  'token', 'distinct_id', '$cookieless_mode', '$process_person_profile', '$insert_id', '$time', '$lib', '$lib_version',
  // PostHog turns these into an anonymous count that changes every day, then drops the IP address.
  '$host', '$raw_user_agent', '$timezone', '$timezone_offset',
  '$browser', '$browser_version', '$os', '$os_version', '$device_type', '$browser_language_prefix',
  'label', 'kind', 'source',
]);
/** Steps toward becoming a customer, each counted once it really happened. */
const STEPS = new Set(['demo_requested']);
const EVENTS = new Set(['$pageview', 'click', ...STEPS]);
const CLICKABLE = 'a, button, summary, [role="button"], [role="link"], [role="tab"], [role="menuitem"], [role="switch"], [role="checkbox"]';
const KIND = { A: 'link', BUTTON: 'button', SUMMARY: 'button' };

/** The site's addresses are public, so they are kept; anything a visitor typed into one is not. */
export function sitePage(pathname) {
  const parts = pathname.split('/').filter(Boolean);
  return `/${parts.map((part) => (/^[\w-]{1,40}$/.test(part) ? part : ':other')).join('/')}`;
}

/** Where a visit can come from. Only one of these names is ever sent, never the address itself. */
const SOURCES = new Set(['linkedin', 'hotel-email', 'reddit', 'search', 'website', 'direct', 'other']);
const SOURCE_HOSTS = [
  ['linkedin', /(^|\.)linkedin\.com$|^lnkd\.in$|^com\.linkedin\.android$/],
  ['reddit', /(^|\.)reddit\.com$|^com\.reddit\.frontpage$/],
  ['search', /^(www\.)?(google\.[a-z.]{2,6}|bing\.com|duckduckgo\.com|ecosia\.org)$|^search\.(yahoo|brave)\.com$|^com\.google\.android\.googlequicksearchbox$/],
  ['website', /^(get\.|www\.)?revenuemaster\.io$/],
];

/**
 * Where the visit came from: the name in our own link (?utm_source=linkedin), or else the kind of site that linked here.
 * @param {{ search?: string, referrer?: string }} visit
 */
export function sourceOf({ search, referrer }) {
  const named = new URLSearchParams(search).get('utm_source')?.trim().toLowerCase();
  if (named) return SOURCES.has(named) ? named : 'other';
  if (!referrer) return 'direct';
  const host = /^[a-z-]+:\/\/([^/?#:]+)/i.exec(referrer)?.[1].toLowerCase() ?? '';
  return SOURCE_HOSTS.find(([, hosts]) => hosts.test(host))?.[0] ?? 'other';
}

// The app's own address, where a visit that starts here continues.
const APP_HOST = 'revenuemaster.io';

/** @param {string | null | undefined} text */
const tidy = (text) => (text || '').replace(/\s+/g, ' ').trim();

/**
 * @param {{
 *   key: string,
 *   importClient: () => Promise<any>,
 *   getWindow?: () => any,
 *   pageOf?: (pathname: string) => string | null,
 *   labelOf?: (text: string) => string | null,
 * }} options pageOf: the page's name, or null for a page that must not be measured.
 *   labelOf: the text to report for a click, or null when it may hold someone's data.
 */
export function createUsageAnalytics({ key, importClient, getWindow = () => globalThis.window, pageOf = sitePage, labelOf = (text) => text.slice(0, 80) }) {
  let client = null;
  let wanted = false;
  let lastPath = null;
  // Read at once, because the address changes with the first page change. There is no window while a page is built on the server.
  const opened = getWindow();
  const source = sourceOf({ search: opened?.location.search, referrer: opened?.document.referrer });

  function send(event, properties) {
    if (client && pageOf(getWindow().location.pathname) !== null) client.capture(event, { ...properties, source });
  }

  function clean(event) {
    const { origin, pathname } = getWindow().location;
    const page = pageOf(pathname);
    if (!event || !EVENTS.has(event.event) || page === null) return null;
    const { $set, $set_once, ...rest } = event;
    const kept = Object.entries(event.properties).filter(([name]) => ALLOWED.has(name));
    return { ...rest, properties: { ...Object.fromEntries(kept), $pathname: page, $current_url: origin + page } };
  }

  /** The app is another site, so a link to it takes the name of the source along. */
  function carrySource(element) {
    if (!URL.canParse?.(element.href)) return;
    const url = new URL(element.href);
    if (url.hostname !== APP_HOST) return;
    url.searchParams.set('utm_source', source);
    element.href = url.href;
  }

  function onClick({ target }) {
    const element = target?.closest?.(CLICKABLE);
    if (!element) return;
    if (client) carrySource(element);
    const label = labelOf(tidy(element.getAttribute('aria-label')) || tidy(element.textContent));
    send('click', { kind: element.getAttribute('role') || KIND[element.tagName] || 'other', ...(label && { label }) });
  }

  function trackPage() {
    const { pathname } = getWindow().location;
    if (!client || pathname === lastPath) return;
    lastPath = pathname;
    send('$pageview', {});
  }

  function trackStep(step) {
    if (STEPS.has(step)) send(step, {});
  }

  return {
    // A new name asks every visitor again. Change it when more is collected than the last yes was about.
    id: 'posthog-source',
    trackPage,
    trackStep,
    async load() {
      wanted = true;
      try {
        const posthog = await importClient();
        if (!wanted || client) return;
        posthog.init(key, {
          api_host: 'https://eu.i.posthog.com',
          defaults: '2026-08-30',
          cookieless_mode: 'always',
          person_profiles: 'never',
          before_send: clean,
          // Views and clicks are sent from here, with less detail than PostHog's own versions collect.
          autocapture: false,
          capture_pageview: false,
          capture_pageleave: false,
          capture_performance: false,
          capture_exceptions: false,
          capture_heatmaps: false,
          capture_dead_clicks: false,
          save_referrer: false,
          save_campaign_params: false,
          disable_session_recording: true,
          disable_surveys: true,
          disable_external_dependency_loading: true,
          advanced_disable_flags: true,
        });
        client = posthog;
        getWindow().document.addEventListener('click', onClick, true);
        trackPage();
      } catch { /* A blocked script must never affect the page. */ }
    },
    stop() {
      wanted = false;
      client = null;
      getWindow().document.removeEventListener('click', onClick, true);
    },
  };
}

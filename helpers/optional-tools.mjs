import { createUsageAnalytics } from './usage-analytics.mjs';

/**
 * The PostHog project key. It is public by design: every visitor's browser sends it.
 * While it is empty nothing is measured and the notice only informs.
 * Before filling it in, switch on cookieless tracking in the PostHog project's settings, or PostHog drops the events.
 */
export const POSTHOG_PROJECT_KEY = 'phc_nJkH8eiqRPP3sncQKr2a4JJ9hLngwy384CS5g9g3JU4T';

/** @param {string} key */
export const toolsFor = (key) => (key ? [createUsageAnalytics({
  key,
  importClient: () => import('posthog-js/dist/module.slim.no-external.js').then((module) => module.default),
})] : []);

/**
 * Tools the site can do without, such as analytics.
 *
 * To add one, put { id, load, stop } here and nowhere else: `load` adds its script, `stop` removes its cookies.
 * While the list is not empty the notice asks a real question (Decline / Accept) and `load` runs only after a yes.
 * Update the Cookie Policy (helpers/legal-pages.mjs) in the same change.
 *
 * @type {Array<{ id: string, load: () => void, stop?: () => void, trackPage?: () => void, trackStep?: (step: string) => void }>}
 */
export const optionalTools = toolsFor(POSTHOG_PROJECT_KEY);

/** Tells the tools that a step was finished. A tool that the visitor did not accept ignores it. */
export const reportStep = (step) => optionalTools.forEach((tool) => tool.trackStep?.(step));

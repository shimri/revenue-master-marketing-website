/**
 * Tools the site can do without, such as analytics. None today.
 *
 * To add one, put { id, load, stop } here and nowhere else: `load` adds its script, `stop` removes its cookies.
 * The notice then turns into a real question (Decline / Accept) and `load` runs only after a yes.
 * Update the Cookie Policy (helpers/legal-pages.mjs) in the same change.
 *
 * @type {Array<{ id: string, load: () => void, stop?: () => void }>}
 */
export const optionalTools = [];

import { optionalTools } from '~/helpers/optional-tools.mjs'

// Tells the optional tools about each new page. A tool that the visitor did not accept ignores it.
export default defineNuxtPlugin(() => {
  useRouter().afterEach(() => optionalTools.forEach((tool) => tool.trackPage?.()))
})

import { createConsent } from '~/helpers/cookie-consent.mjs'
import { optionalTools } from '~/helpers/optional-tools.mjs'
import { sendChoice } from '~/helpers/send-choice.mjs'

let consent = null

/** Browser only: call it from onMounted or from a click. */
function getConsent() {
  if (!consent) {
    let storage = null
    try { storage = window.localStorage } catch { /* storage is blocked */ }
    consent = createConsent({ tools: optionalTools, storage, send: sendChoice })
  }
  return consent
}

export function useCookieNotice() {
  const isOpen = useState('cookie-notice-open', () => false)

  // Counts the times the visitor asked for the notice, so that each one can move focus.
  const openedByVisitor = useState('cookie-notice-opened', () => 0)

  return {
    isOpen,
    openedByVisitor,
    asksForChoice: optionalTools.length > 0,
    start() {
      getConsent().apply()
      getConsent().sendUnsent()
      isOpen.value = getConsent().needsNotice()
    },
    open() {
      isOpen.value = true
      openedByVisitor.value += 1
    },
    acknowledge() {
      getConsent().acknowledge()
      isOpen.value = false
    },
    decide(accepted) {
      const { reload } = getConsent().decide(accepted)
      isOpen.value = false
      if (reload) window.location.reload()
    },
  }
}

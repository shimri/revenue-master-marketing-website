<script setup>
const POLICY_PATH = '/static/pimLHCTRWtVzY4pSIhfAP'
const { isOpen, openedByVisitor, asksForChoice, start, acknowledge, decide } = useCookieNotice()

// Decline and Accept share one look, so that saying no is as easy as saying yes.
const choiceButton = 'min-h-11 flex-1 sm:flex-none sm:min-w-28 py-2 px-5 rounded-lg text-sm font-semibold border border-primary-1000 text-primary-1000 bg-white hover:bg-primary-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary-1000'

// Reopened from the footer: take the keyboard and the screen reader to the notice.
const region = ref(null)
watch(openedByVisitor, async () => {
  await nextTick()
  region.value?.focus()
})

onMounted(start)
</script>

<template>
  <section
    v-if="isOpen"
    ref="region"
    role="region"
    tabindex="-1"
    aria-labelledby="cookie-notice-title"
    class="cookie-notice fixed inset-x-3 bottom-3 z-50 mx-auto max-w-3xl rounded-2xl border border-gray-200 bg-white p-4 text-tertiary shadow-xl focus:outline-none sm:flex sm:items-center sm:gap-6 sm:p-5"
  >
    <div class="sm:flex-1">
      <h2 id="cookie-notice-title" class="text-sm font-bold">{{ $t('cookieNotice.title') }}</h2>
      <p class="mt-1 text-sm leading-relaxed">
        {{ asksForChoice ? $t('cookieNotice.ask') : $t('cookieNotice.info') }}
        <NuxtLink :to="POLICY_PATH" class="font-semibold text-primary-1000 underline">{{ $t('cookiePolicy') }}</NuxtLink>
      </p>
    </div>
    <div class="mt-3 flex gap-3 sm:mt-0">
      <template v-if="asksForChoice">
        <button type="button" :class="choiceButton" data-choice="decline" @click="decide(false)">{{ $t('cookieNotice.decline') }}</button>
        <button type="button" :class="choiceButton" data-choice="accept" @click="decide(true)">{{ $t('cookieNotice.accept') }}</button>
      </template>
      <button v-else type="button" :class="choiceButton" @click="acknowledge">{{ $t('cookieNotice.ok') }}</button>
    </div>
  </section>
</template>

<style scoped>
.cookie-notice {
  margin-bottom: env(safe-area-inset-bottom, 0px);
}
</style>

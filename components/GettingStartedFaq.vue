<template>
  <section class="mb-16" aria-labelledby="getting-started-title">
    <h2 id="getting-started-title" class="text-2xl md:text-3xl font-semibold mb-8">{{ $t('pmReview.faqTitle') }}</h2>
    <div class="divide-y divide-gray-200 border-y border-gray-200">
      <details v-for="question in ['systems', 'setup', 'help', 'rates', 'access', 'plans']" :key="question" class="py-5">
        <summary class="cursor-pointer pl-[1.1rem] -indent-[1.1rem] text-base font-semibold leading-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-1000">
          {{ $t(`pmReview.faq.${question}.question`) }}
        </summary>
        <p class="mt-3 max-w-3xl text-base leading-7 text-secondary">{{ $t(`pmReview.faq.${question}.answer`) }}</p>
      </details>
    </div>
  </section>
</template>

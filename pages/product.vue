<script setup>
const { t, tm, rt } = useI18n();
const route = useRoute();
const config = useRuntimeConfig();
const localePath = useLocalePath();
useSeoMeta({ title: t('SEO.productTitle'), description: t('SEO.productDescription'), ogTitle: t('SEO.productTitle'), ogDescription: t('SEO.productDescription'), ogUrl: config.public.urlWebsite + route.path });
</script>

<template>
  <section class="pt-8 pb-12 md:pt-12">
    <p class="text-sm font-semibold text-primary-1000 mb-4">{{ $t('productName') }}</p>
    <h1 class="text-3xl md:text-5xl leading-tight font-semibold max-w-3xl mb-6">{{ $t('productOverview.title') }}</h1>
    <p class="text-lg leading-8 text-secondary max-w-2xl">{{ $t('productOverview.description') }}</p>
    <div class="flex flex-wrap items-center gap-5 mt-6">
      <ButtonComponent @handle-click="$router.push({ path: localePath({ name: 'resources-schedule-demo' }), query: { intent: 'trial' } })">{{ $t('trial.cta') }}</ButtonComponent>
      <NuxtLink :to="localePath({ name: 'resources-schedule-demo' })" class="w-full sm:w-auto text-center text-primary-1000 underline">{{ $t('home.scheduleDemo') }}</NuxtLink>
    </div>
    <p class="text-sm leading-6 text-secondary mt-4 max-w-2xl">{{ $t('trial.eligibility') }}</p>
  </section>
  <ChromeExtension />
  <AiConnections />
  <section class="mb-8" aria-labelledby="plans-title">
    <h2 id="plans-title" class="text-2xl md:text-4xl leading-tight font-semibold mb-4">{{ $t('pmReview.plans.title') }}</h2>
    <p class="text-base leading-7 text-secondary max-w-2xl">{{ $t('pmReview.plans.description') }}</p>
  </section>
  <section class="grid md:grid-cols-3 gap-6 mb-10" aria-label="Revenue Master plans">
    <article v-for="plan in ['business', 'smart', 'advanced']" :key="plan" class="flex flex-col rounded-3xl border p-6 md:p-8" :class="plan === 'smart' ? 'border-primary-1000 bg-primary-100 text-tertiary' : 'border-gray-200'">
      <h2 class="text-2xl font-semibold mb-4">{{ $t(`pmReview.plans.${plan}.name`) }}</h2>
      <p class="text-base leading-7 text-secondary mb-6">{{ $t(`pmReview.plans.${plan}.for`) }}</p>
      <ul class="space-y-3 mb-8 flex-grow">
        <li v-for="(feature, index) in tm(`pmReview.plans.${plan}.features`)" :key="index" class="text-base leading-7 flex gap-3"><span class="text-primary-1000" aria-hidden="true">✓</span>{{ rt(feature) }}</li>
      </ul>
      <ButtonComponent @handle-click="$router.push(localePath({ name: 'resources-schedule-demo' }))">{{ $t('pmReview.plans.quote') }}</ButtonComponent>
    </article>
  </section>
  <section class="rounded-3xl bg-gray-100 p-8 mb-16">
    <h2 class="text-xl font-semibold mb-3">{{ $t('pmReview.plans.priceTitle') }}</h2>
    <p class="text-base leading-7 text-secondary max-w-3xl mb-4">{{ $t('pmReview.plans.priceDescription') }}</p>
    <p class="text-base leading-7">{{ $t('pmReview.plans.assistantNote') }}</p>
  </section>
  <GettingStartedFaq />
</template>

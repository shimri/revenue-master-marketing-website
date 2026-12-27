<script setup>
const { t, tm, rt } = useI18n();
const route = useRoute();
const config = useRuntimeConfig();
const localePath = useLocalePath();
useSeoMeta({ title: t('cloudbedsPage.seoTitle'), description: t('cloudbedsPage.seoDescription'), ogTitle: t('cloudbedsPage.seoTitle'), ogDescription: t('cloudbedsPage.seoDescription'), ogUrl: config.public.urlWebsite + route.path, robots: 'noindex, follow' });
const trialRoute = computed(() => ({ path: localePath({ name: 'resources-schedule-demo' }), query: { intent: 'trial' } }));
</script>

<template>
  <section class="grid md:grid-cols-2 gap-10 pt-8 pb-12 md:pt-12 items-center">
    <div>
      <p class="text-sm font-semibold text-primary-1000 mb-4">{{ $t('cloudbedsPage.eyebrow') }}</p>
      <h1 class="text-3xl md:text-5xl leading-tight font-semibold mb-6">{{ $t('cloudbedsPage.title') }}</h1>
      <p class="text-lg leading-8 text-secondary">{{ $t('cloudbedsPage.description') }}</p>
      <div class="flex flex-wrap items-center gap-5 mt-6">
        <ButtonComponent @handle-click="$router.push(trialRoute)">{{ $t('trial.cta') }}</ButtonComponent>
        <NuxtLink :to="localePath({ name: 'resources-schedule-demo' })" class="w-full sm:w-auto text-center text-primary-1000 underline">{{ $t('home.scheduleDemo') }}</NuxtLink>
      </div>
      <p class="text-sm leading-6 text-secondary mt-4">{{ $t('trial.eligibility') }}</p>
    </div>
    <img src="/img/cloudbeds-pricing.jpg" :alt="$t('cloudbedsPage.imageAlt')" width="1568" height="706" class="w-full rounded-2xl border border-gray-200 shadow-sm" />
  </section>

  <section class="mb-16" aria-labelledby="cloudbeds-features">
    <h2 id="cloudbeds-features" class="text-2xl md:text-4xl leading-tight font-semibold mb-6">{{ $t('cloudbedsPage.featuresTitle') }}</h2>
    <ul class="grid md:grid-cols-2 gap-4">
      <li v-for="(feature, index) in tm('cloudbedsPage.features')" :key="index" class="card p-5 flex gap-3 text-base leading-7"><span aria-hidden="true" class="text-primary-1000">✓</span>{{ rt(feature) }}</li>
    </ul>
  </section>

  <section class="grid md:grid-cols-2 gap-6 mb-16">
    <article class="card p-6 md:p-8">
      <h2 class="text-xl font-semibold mb-4">{{ $t('cloudbedsPage.connectTitle') }}</h2>
      <ol class="space-y-3 list-decimal pl-5">
        <li v-for="(step, index) in tm('cloudbedsPage.connectSteps')" :key="index" class="text-base leading-7">{{ rt(step) }}</li>
      </ol>
      <p class="text-sm leading-6 text-secondary mt-4">{{ $t('cloudbedsPage.groupNote') }}</p>
    </article>
    <article class="card p-6 md:p-8">
      <h2 class="text-xl font-semibold mb-4">{{ $t('cloudbedsPage.accessTitle') }}</h2>
      <p class="text-base leading-7 text-secondary mb-3">{{ $t('cloudbedsPage.accessRead') }}</p>
      <p class="text-base leading-7 text-secondary mb-4">{{ $t('cloudbedsPage.accessWrite') }}</p>
      <p class="text-sm leading-6">
        <a href="https://revenuemaster.io/integrations/cloudbeds" class="text-primary-1000 underline">{{ $t('cloudbedsPage.supportLink') }}</a>
        ·
        <NuxtLink to="/static/42yf2GbGgfrnnOrLAznF04" class="text-primary-1000 underline">{{ $t('cloudbedsPage.privacyLink') }}</NuxtLink>
      </p>
    </article>
  </section>

  <section class="rounded-3xl bg-gray-100 p-8 mb-16">
    <h2 class="text-2xl font-semibold mb-4">{{ $t('cloudbedsPage.finalTitle') }}</h2>
    <p class="text-base leading-7 text-secondary mb-6">{{ $t('cloudbedsPage.finalDescription') }}</p>
    <div class="flex flex-wrap items-center gap-5">
      <ButtonComponent @handle-click="$router.push(trialRoute)">{{ $t('trial.cta') }}</ButtonComponent>
      <NuxtLink :to="localePath({ name: 'resources-schedule-demo' })" class="w-full sm:w-auto text-center text-primary-1000 underline">{{ $t('home.scheduleDemo') }}</NuxtLink>
    </div>
  </section>
</template>

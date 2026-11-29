<script setup>
const { t } = useI18n();
const route = useRoute();
const config = useRuntimeConfig();
const localePath = useLocalePath();
useSeoMeta({ title: t('SEO.solutionsTitle'), description: t('SEO.solutionsDescription'), ogTitle: t('SEO.solutionsTitle'), ogDescription: t('SEO.solutionsDescription'), ogUrl: config.public.urlWebsite + route.path });
</script>

<template>
  <section class="pt-8 pb-12 md:pt-12">
    <p class="text-sm font-semibold text-primary-1000 mb-4">{{ $t('solutions.title') }}</p>
    <h1 class="text-3xl md:text-5xl font-semibold leading-tight max-w-3xl mb-6">{{ $t('pmReview.solutions.title') }}</h1>
    <p class="text-lg leading-8 text-secondary max-w-2xl">{{ $t('pmReview.solutions.description') }}</p>
  </section>
  <section class="grid md:grid-cols-3 gap-6 mb-16">
    <article v-for="situation in ['morning', 'rates', 'groups']" :key="situation" class="card p-6 md:p-8">
      <h2 class="text-xl font-semibold mb-4">{{ $t(`pmReview.solutions.${situation}.title`) }}</h2>
      <p class="text-base leading-7 text-secondary">{{ $t(`pmReview.solutions.${situation}.description`) }}</p>
    </article>
  </section>
  <MorningReview />
  <GettingStartedFaq />
  <section class="rounded-3xl bg-gray-100 p-8 mb-16">
    <h2 class="text-2xl font-semibold mb-4">{{ $t('pmReview.finalTitle') }}</h2>
    <p class="text-base leading-7 text-secondary mb-6">{{ $t('pmReview.finalDescription') }}</p>
    <ButtonComponent @handle-click="$router.push(localePath({ name: 'resources-schedule-demo' }))">{{ $t('home.scheduleDemo') }}</ButtonComponent>
  </section>
</template>

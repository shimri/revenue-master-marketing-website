<script setup>
import dashboard from '/img/dash.jpg';
const config = useRuntimeConfig();
const { t } = useI18n();
useHead({ titleTemplate: title => title ? `${title} - Revenue Master` : 'Revenue Master' });
useSeoMeta({ keywords: t('SEO.defaultKeywords'), ogImage: config.public.urlWebsite + dashboard, ogType: 'website', twitterCard: 'summary_large_image' });
</script>

<template>
  <AppHeader />
  <main id="main_wrapper" class="container pt-20 px-6 md:px-8"><slot /></main>
  <AppFooter />
  <CookieNotice />
</template>

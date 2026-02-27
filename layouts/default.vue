<script setup>
import { onMounted, onBeforeUnmount, ref, watch } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import dashboard from '/img/dash.jpg';

const config = useRuntimeConfig();
const { t, locale } = useI18n();

const showBackground = ref(true);
const route = useRoute();
const isRoot = ref(false);

// Function to determine if the current route is the root for the given locale
const isLocalizedRoot = (path, userLocale) => {
  // Root URL for the current locale (e.g., '/', '/pt/', '/en/')
  const localizedRoot = userLocale === 'en' ? '/' : `/${userLocale}/`;
  return path === localizedRoot;
};

// Scroll handler to toggle background visibility
const handleScroll = () => {
  showBackground.value = window.scrollY === 0;
};

// Watch for route changes to update the root check and scroll event
watch([route, locale], () => {
  const currentPath = route.path.endsWith('/') ? route.path : `${route.path}/`;
  isRoot.value = isLocalizedRoot(currentPath, locale.value);
  
  if (isRoot.value) {
    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Ensure correct initial state
  } else {
    window.removeEventListener('scroll', handleScroll);
  }
});

onMounted(() => {
  const currentPath = route.path.endsWith('/') ? route.path : `${route.path}/`;
  isRoot.value = isLocalizedRoot(currentPath, locale.value);
  if (isRoot.value) {
    window.addEventListener('scroll', handleScroll);
  }
});

onBeforeUnmount(() => {
  if (isRoot.value) {
    window.removeEventListener('scroll', handleScroll);
  }
});

// General Title - SEO
useHead({
  titleTemplate: (titleChunk) => {
    return titleChunk ? `${titleChunk} - Revenue Master` : "Revenue Master";
  },
});

// Set SEO meta tags
useSeoMeta({
  keywords: t('SEO.defaultKeywords'),
  ogImage: config.public.urlWebsite + dashboard, // relative path to the image
  ogType: 'website',
  twitterCard: 'summary_large_image',
});
</script>

<template>
  <!-- Background is shown only on the localized root URL -->
  <div v-if="isRoot && showBackground" id="background"></div>
  <AppHeader/>
  <div id="main_wrapper" class="container pt-20 px-7 md:px-0">
    <slot />
  </div>
  <AppFooter />
</template>

<style scoped>
#background {
  height: min(70vh, 700px);
  min-height: 600px;
  background-color: #f5f5f5;
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: -1; /* Keep it behind content */
}

#main_wrapper {
  position: relative;
}

#main_wrapper > *:first-child {
  min-height: min(calc(100vh - 5rem), 1000px);
}

/* @media screen and (min-height: 992px) {
  #main_wrapper > *:first-child {
    max-height: 1000px;
  }
} */
</style>

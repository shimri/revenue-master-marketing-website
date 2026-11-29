<script setup>
import { useRoute } from 'vue-router'
import { documentToHtmlString } from '@contentful/rich-text-html-renderer'
import { useRuntimeConfig } from '#app'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'
import { legalPages } from '~/helpers/legal-pages.mjs'

const route = useRoute()
const legalPage = legalPages[route.params.id] || null
const config = useRuntimeConfig()
const { locale } = useI18n()

const richTextHtml = ref('')
const page = ref({
  title: '',
  description: ''
})

// Function to normalize the locale
const normalizeLocale = (userLocale) => {
  return userLocale.startsWith('en') ? 'en' : userLocale.startsWith('pt') ? 'en' : 'en'; // Fallback to 'en'
};

if (legalPage) {
  // Legal pages are maintained in code (helpers/legal-pages.mjs), not in Contentful.
  page.value = { title: legalPage.title, description: '' }
  richTextHtml.value = legalPage.html
}
useHead(() => (page.value.title ? { title: page.value.title } : {}))

const { pending: isLoading, error } = await useAsyncData(async () => {
  if (legalPage) return null
  try {
    const spaceId = config.public.contentfulSpaceId
    const accessToken = config.public.contentfulAccessToken
    const currentLocale = normalizeLocale(locale.value)
    const pageId = route.params.id

    // Fetch the content with the correct locale
    const url = `https://cdn.contentful.com/spaces/${spaceId}/entries/${pageId}?access_token=${accessToken}&include=2&locale=${currentLocale}`
    const response = await fetch(url)
    
    if (!response.ok) throw new Error('Failed to fetch page data')

    const data = await response.json()

    // Check if description exists before converting to HTML
    if (data.fields.description) {
      richTextHtml.value = documentToHtmlString(data.fields.description)
    }

    // Assign data to page ref
    page.value = {
      title: data.fields.title || '',
      description: data.fields.description || ''
    }
  } catch (err) {
    console.error(err)
  }
})
</script>

<template>
  <div class="static-page">
    <!-- <div v-if="isLoading" class="loading-message">
      <p>Loading...</p>
    </div> -->

    <div v-if="!isLoading || legalPage" class="page-content" :class="{ 'legal-page': legalPage }">
      <h1 class="page-title">{{ page.title }}</h1>
      <div v-if="richTextHtml" v-html="richTextHtml"></div>
    </div>
  </div>
</template>

<style scoped>
.static-page {
  padding: 50px 0;
}
.page-title {
  font-size: 2.5rem;
  font-weight: bold;
  text-align: center;
  margin-bottom: 30px;
}
.loading-message p {
  text-align: center;
  font-size: 1.5rem;
  color: #666;
  padding-top: 100px;
}
.page-content h1 {
  font-size: 2rem;
  font-weight: bold;
  margin-top: 20px;
  margin-bottom: 20px;
}
.page-content h2,
h3,
h4 {
  font-size: 1.5rem;
  font-weight: bold;
  margin-top: 20px;
  margin-bottom: 10px;
}
.page-content p {
  line-height: 1.6;
  margin-bottom: 20px;
}
.legal-page {
  max-width: 760px;
  margin: 0 auto;
  padding: 0 20px;
  font-size: 1rem;
  line-height: 1.65;
}
.legal-page :deep(.legal-updated) {
  text-align: center;
  color: #666;
  margin-top: -20px;
}
.legal-page :deep(h2) {
  font-size: 1.35rem;
  font-weight: bold;
  margin: 32px 0 10px;
}
.legal-page :deep(p) {
  margin-bottom: 14px;
}
.legal-page :deep(ul) {
  list-style: disc;
  padding-left: 1.4em;
  margin-bottom: 14px;
}
.legal-page :deep(li) {
  margin-bottom: 6px;
}
.legal-page :deep(a) {
  color: inherit;
  text-decoration: underline;
}
.legal-page :deep(.legal-table) {
  overflow-x: auto;
  margin-bottom: 18px;
}
.legal-page :deep(table) {
  width: 100%;
  border-collapse: collapse;
  font-size: 0.95rem;
}
.legal-page :deep(th),
.legal-page :deep(td) {
  border: 1px solid #ddd;
  padding: 8px 10px;
  text-align: left;
  vertical-align: top;
}
.legal-page :deep(th) {
  background: #f6f6f6;
  font-weight: 600;
}
</style>

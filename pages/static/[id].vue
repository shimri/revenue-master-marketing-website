<script setup>
import { useRoute } from 'vue-router'
import { documentToHtmlString } from '@contentful/rich-text-html-renderer'
import { useRuntimeConfig } from '#app'
import { useI18n } from 'vue-i18n'
import { ref } from 'vue'

const route = useRoute()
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

const { pending: isLoading, error } = await useAsyncData(async () => {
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

    <div v-if="!isLoading" class="page-content">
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
</style>

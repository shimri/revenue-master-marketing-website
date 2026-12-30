<script setup>
import { reportStep } from '~/helpers/optional-tools.mjs';
import { requestMessage, trialMessageLimit } from '~/helpers/trial-request.mjs';
const { t, tm, rt } = useI18n();
const route = useRoute();
const config = useRuntimeConfig();
const localePath = useLocalePath();
const hydrated = ref(false);
onMounted(() => { hydrated.value = true; });
const isTrial = computed(() => hydrated.value && route.query.intent === 'trial');
const copyKey = (key) => isTrial.value ? `trial.${key}` : `pmReview.demo.${key}`;
useSeoMeta({ title: t('SEO.scheduleDemoTitle'), description: t('SEO.scheduleDemoDescription'), ogTitle: t('SEO.scheduleDemoTitle'), ogDescription: t('SEO.scheduleDemoDescription'), ogUrl: config.public.urlWebsite + route.path });
const localPreview = import.meta.dev;
const form = ref(null);
const formData = reactive({ name: '', email: '', hotel: '', message: '', consent: false, website: '' });
const sending = ref(false);
const saved = ref(false);
const error = ref('');
watch(() => route.query.intent, () => { saved.value = false; error.value = ''; });
async function submitForm() {
  if (sending.value || !form.value.reportValidity()) return;
  sending.value = true;
  error.value = '';
  try {
    await $fetch('/api/demo-requests', { method: 'POST', body: { ...formData, message: requestMessage(formData.message, isTrial.value) } });
    saved.value = true;
    reportStep('demo_requested');
  } catch {
    error.value = t('pmReview.demo.error');
  } finally {
    sending.value = false;
  }
}
</script>

<template>
  <section class="grid md:grid-cols-2 gap-10 pt-8 mb-16 md:pt-12 items-start">
    <div>
      <p class="text-sm font-semibold text-primary-1000 mb-4">{{ $t(isTrial ? 'trial.cta' : 'home.scheduleDemo') }}</p>
      <h1 class="text-3xl md:text-4xl leading-tight font-semibold mb-6">{{ $t(copyKey('title')) }}</h1>
      <p class="text-lg leading-8 text-secondary mb-8">{{ $t(copyKey('description')) }}</p>
      <p v-if="isTrial" class="text-base leading-7 text-secondary mb-6">{{ $t('trial.eligibility') }} <NuxtLink :to="localePath({ name: 'resources-schedule-demo' })" class="text-primary-1000 underline">{{ $t('trial.demoAlternative') }}</NuxtLink></p>
      <h2 class="text-lg font-semibold mb-4">{{ $t('pmReview.demo.whatTitle') }}</h2>
      <ul class="space-y-3 mb-8">
        <li v-for="(topic, index) in tm('pmReview.demo.topics')" :key="index" class="flex gap-3 text-base leading-7"><span aria-hidden="true" class="text-primary-1000">✓</span>{{ rt(topic) }}</li>
      </ul>
      <h2 class="text-lg font-semibold mb-3">{{ $t('pmReview.demo.nextTitle') }}</h2>
      <p class="text-base leading-7 text-secondary">{{ $t(copyKey('nextDescription')) }}</p>
    </div>
    <div class="card p-6 md:p-8">
      <p v-if="localPreview" class="rounded-lg bg-gray-100 p-3 text-sm leading-6 text-secondary mb-6">{{ $t('pmReview.demo.preview') }}</p>
      <div v-if="saved" role="status" class="py-8">
        <h2 class="text-2xl font-semibold text-primary-1000 mb-4">{{ $t('pmReview.demo.savedTitle') }}</h2>
        <p class="text-base leading-7 text-secondary">{{ $t(copyKey('savedDescription')) }}</p>
      </div>
      <form v-else ref="form" @submit.prevent="submitForm">
        <h2 class="text-2xl font-semibold mb-6">{{ $t(copyKey('formTitle')) }}</h2>
        <div class="hidden" aria-hidden="true"><label for="demo-website">Website</label><input id="demo-website" v-model="formData.website" type="text" tabindex="-1" autocomplete="off" /></div>
        <div v-for="field in ['name', 'email', 'hotel']" :key="field" class="mb-5">
          <label :for="`demo-${field}`" class="block text-sm font-semibold mb-2">{{ $t(`pmReview.demo.${field}`) }} <span aria-hidden="true">*</span></label>
          <input :id="`demo-${field}`" v-model="formData[field]" :type="field === 'email' ? 'email' : 'text'" :autocomplete="field === 'name' ? 'name' : field === 'email' ? 'email' : 'organization'" required :maxlength="field === 'email' ? 254 : 120" class="w-full border border-gray-300 rounded-lg p-3 text-base focus:outline-primary-1000" />
        </div>
        <label for="demo-message" class="block text-sm font-semibold mb-2">{{ $t('pmReview.demo.message') }}</label>
        <textarea id="demo-message" v-model="formData.message" rows="3" :maxlength="isTrial ? trialMessageLimit : 1000" class="w-full border border-gray-300 rounded-lg p-3 text-base focus:outline-primary-1000 mb-5" />
        <label class="flex gap-3 text-sm leading-6 mb-6"><input v-model="formData.consent" type="checkbox" required class="mt-1" />{{ $t('pmReview.demo.consent') }}</label>
        <p v-if="error" role="alert" class="text-sm leading-6 text-primary-1000 mb-4">{{ error }}</p>
        <ButtonComponent type="submit" :disabled="sending" class="w-full disabled:opacity-60">{{ $t(sending ? 'pmReview.demo.sending' : copyKey('submit')) }}</ButtonComponent>
      </form>
      <p class="text-sm leading-6 text-secondary mt-6">{{ $t('pmReview.demo.emailAlternative') }} <a :href="`mailto:${config.public.mailtoEmail}`" class="text-primary-1000 underline">{{ config.public.mailtoEmail }}</a></p>
    </div>
  </section>
</template>

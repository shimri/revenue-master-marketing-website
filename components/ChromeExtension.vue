<script setup>
const { tm, rt } = useI18n();
const localePath = useLocalePath();
</script>

<template>
  <section id="chrome-extension" class="extension-section" aria-labelledby="chrome-extension-title">
    <div class="extension-copy">
      <div>
        <p class="text-sm font-semibold text-primary-1000 mb-3">{{ $t('chromeExtension.eyebrow') }}</p>
        <h2 id="chrome-extension-title" class="text-2xl md:text-4xl leading-tight font-semibold mb-4">{{ $t('chromeExtension.title') }}</h2>
        <p class="text-base leading-7 text-secondary max-w-xl">{{ $t('chromeExtension.description') }}</p>
      </div>
      <div>
        <ul class="space-y-3 mb-6">
          <li v-for="(feature, index) in tm('chromeExtension.features')" :key="index" class="flex gap-3 text-base leading-7"><span aria-hidden="true" class="text-primary-1000">✓</span>{{ rt(feature) }}</li>
        </ul>
        <ButtonComponent @handle-click="$router.push(localePath({ name: 'resources-schedule-demo' }))">{{ $t('chromeExtension.cta') }}</ButtonComponent>
      </div>
    </div>
    <figure class="mt-8">
      <img src="/img/chrome-extension-hero-v1.png" :alt="$t('chromeExtension.imageAlt')" width="1586" height="992" loading="lazy" decoding="async" class="block w-full h-auto rounded-2xl" />
      <figcaption class="text-xs leading-6 text-secondary mt-3">{{ $t('chromeExtension.caption') }}</figcaption>
    </figure>
  </section>
</template>

<style scoped>
.extension-section { scroll-margin-top: 96px; background: #faf7f5; border: 1px solid #eee4df; border-radius: 24px; padding: 40px; margin-bottom: 80px; }
.extension-copy { display: grid; grid-template-columns: 1.1fr 1fr; align-items: center; gap: 48px; }
@media (max-width: 767px) {
  .extension-copy { grid-template-columns: 1fr; gap: 24px; }
  .extension-section { padding: 28px 20px; }
}
</style>

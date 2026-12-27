<script setup>
import icon1 from '@/assets/img/home/icon1.svg';
import icon2 from '@/assets/img/home/icon2.svg';
import icon4 from '@/assets/img/home/icon4.svg';
const { t } = useI18n();
const config = useRuntimeConfig();
const route = useRoute();
const localePath = useLocalePath();
useSeoMeta({ title: '', ogTitle: 'Revenue Master', description: t('SEO.defaultDescription'), ogDescription: t('SEO.defaultDescription'), ogUrl: config.public.urlWebsite + route.path });
const benefits = computed(() => [icon1, icon2, icon4].map((icon, index) => ({
  icon, title: t(`home.keyFeature${index + 1}.title`), description: t(`home.keyFeature${index + 1}.description`),
})));
const { data: testimonials } = await useAsyncData('home-testimonials', async () => {
  try {
    const response = await $fetch(`https://cdn.contentful.com/spaces/${config.public.contentfulSpaceId}/entries`, {
      query: { access_token: config.public.contentfulAccessToken, content_type: 'testimonial', locale: 'en', include: 2 }, timeout: 8000,
    });
    return response.items.slice(0, 3).map(item => ({ id: item.sys.id, ...item.fields }));
  } catch {
    console.error('Customer reviews are temporarily unavailable.');
    return [];
  }
});
</script>

<template>
  <section class="hotel-hero">
    <div class="hero-copy">
    <p class="hero-eyebrow">{{ $t('pmReview.eyebrow') }}</p>
    <h1 v-html="$t('home.intro')" />
    <p class="hero-description">{{ $t('home.subIntro') }}</p>
    <div class="hero-actions">
      <DemoHotelButton />
      <NuxtLink :to="{ path: localePath({ name: 'resources-schedule-demo' }), query: { intent: 'trial' } }" class="hero-example-link">{{ $t('trial.cta') }}</NuxtLink>
      <NuxtLink :to="localePath({ name: 'resources-schedule-demo' })" class="hero-example-link hero-extra-link">{{ $t('home.scheduleDemo') }}</NuxtLink>
      <NuxtLink :to="{ path: localePath({ name: 'index' }), hash: '#morning-review' }" class="hero-example-link hero-extra-link">{{ $t('pmReview.showExample') }} <span aria-hidden="true">↗</span></NuxtLink>
    </div>
      <p class="text-sm leading-6 mt-4 text-white">{{ $t('demoHotel.note') }}</p>
      <p class="text-sm leading-6 mt-2 text-white">{{ $t('trial.eligibility') }}</p>
      <div class="hero-topics" aria-label="Hotel planning tools">
        <span>{{ $t('design.hero.reports') }}</span>
        <span>{{ $t('design.hero.rates') }}</span>
        <span>{{ $t('design.hero.forecasts') }}</span>
      </div>
    </div>
    <div class="hero-media">
      <img class="hotel-photo" src="/img/hotel-hero.jpg" :alt="$t('design.hero.imageAlt')" width="1122" height="1402" fetchpriority="high" />
      <div class="hero-charts">
        <div class="flex items-center justify-between gap-3 px-4 pt-4">
          <span class="text-xs font-semibold text-tertiary">{{ $t('design.hero.overview') }}</span>
          <span class="text-[10px] text-secondary">{{ $t('design.hero.sample') }}</span>
        </div>
        <img class="w-full" src="@/assets/img/home/charts.svg" alt="Illustration of hotel performance charts" width="1118" height="276" />
        <NuxtLink :to="{ path: localePath({ name: 'index' }), hash: '#morning-review' }" class="hero-card-link">{{ $t('pmReview.showExample') }} <span aria-hidden="true">↗</span></NuxtLink>
      </div>
    </div>
  </section>
  <section class="customer-strip" aria-label="Revenue Master customers">
    <p class="text-sm leading-6 text-secondary max-w-52">{{ $t('pmReview.reviewsDescription') }}</p>
    <img class="w-full max-w-xl" src="@/assets/img/home/partners.svg" alt="Rom Farm, GLOW, and Shittim" />
  </section>
  <section class="mb-20">
    <figure class="mx-auto max-w-6xl">
      <video
        class="block w-full aspect-video rounded-2xl bg-gray-900 shadow-lg"
        controls
        playsinline
        preload="none"
        :poster="'/videos/revenue-master-brand-film-v1-poster.webp'"
        :aria-label="$t('home.film.title')"
      >
        <source src="/videos/revenue-master-brand-film-v1.mp4" type="video/mp4" />
        <track kind="captions" src="/videos/revenue-master-brand-film-v1-en.vtt" srclang="en" label="English" />
        <a href="/videos/revenue-master-brand-film-v1.mp4">{{ $t('home.film.download') }}</a>
      </video>
    </figure>
  </section>
  <MorningReview />
  <section class="mb-20" aria-labelledby="benefits-title">
    <h2 id="benefits-title" class="section-heading mb-4">{{ $t('pmReview.benefitsTitle') }}</h2>
    <p class="text-base leading-7 text-secondary mb-8">{{ $t('pmReview.benefitsDescription') }}</p>
    <div class="grid md:grid-cols-3 gap-5">
      <CardComponent v-for="benefit in benefits" :key="benefit.title" :card="benefit" class="benefit-card" image-class="h-12" title-class="!text-lg" description-class="!text-base !leading-7" />
    </div>
  </section>
  <ChromeExtension />
  <AiConnections />
  <section class="mb-16" aria-labelledby="customer-reviews-title">
    <h2 id="customer-reviews-title" class="section-heading mb-4">{{ $t('pmReview.reviewsTitle') }}</h2>
    <p class="text-base leading-7 text-secondary mb-6">{{ $t('pmReview.reviewsDescription') }}</p>
    <div v-if="testimonials?.length" class="grid md:grid-cols-3 gap-6">
      <figure v-for="testimonial in testimonials" :key="testimonial.id" class="review-card">
        <span aria-hidden="true" class="text-4xl text-primary-1000 leading-none">“</span>
        <blockquote class="text-base leading-7 mb-5 mt-3">{{ testimonial.text }}</blockquote>
        <figcaption class="text-sm leading-6"><span class="font-semibold">{{ testimonial.authorName }}</span><br/><span class="text-secondary">{{ testimonial.authorRole }}</span></figcaption>
      </figure>
    </div>
  </section>
  <section class="mb-16" aria-labelledby="setup-title">
    <h2 id="setup-title" class="section-heading mb-4">{{ $t('pmReview.gettingStartedTitle') }}</h2>
    <p class="text-base leading-7 text-secondary max-w-3xl mb-8">{{ $t('pmReview.gettingStartedDescription') }}</p>
    <ol class="grid md:grid-cols-3 gap-6">
      <li v-for="(step, index) in ['connect', 'review', 'choose']" :key="step" class="border-t-2 border-primary-1000 pt-5">
        <p class="text-4xl font-semibold text-primary-1000 mb-4">0{{ index + 1 }}</p>
        <h3 class="text-lg font-semibold mb-3">{{ $t(`pmReview.steps.${step}.title`) }}</h3>
        <p class="text-base leading-7 text-secondary">{{ $t(`pmReview.steps.${step}.description`) }}</p>
      </li>
    </ol>
  </section>
  <GettingStartedFaq />
  <section class="final-invitation">
    <div class="relative max-w-2xl">
    <h2 class="text-2xl md:text-4xl font-semibold leading-tight mb-4">{{ $t('pmReview.finalTitle') }}</h2>
    <p class="text-base leading-7 max-w-2xl mb-6">{{ $t('pmReview.finalDescription') }}</p>
    <p class="text-sm leading-6 mb-5">{{ $t('trial.eligibility') }}</p>
    <ButtonComponent bg-color="bg-white" text-color="text-primary-1000" hover-bg-color="hover:bg-gray-100" @handle-click="$router.push({ path: localePath({ name: 'resources-schedule-demo' }), query: { intent: 'trial' } })">{{ $t('trial.cta') }}</ButtonComponent>
    </div>
  </section>
</template>

<style scoped>
.hotel-hero {
  display: grid;
  grid-template-columns: 1.05fr 1fr;
  margin: 24px 0 0;
  border-radius: 24px;
  overflow: hidden;
  background: #351916;
}
.hero-copy { padding: clamp(28px, 4vw, 56px); color: white; align-self: center; }
.hero-eyebrow { font-size: 12px; line-height: 1.8; color: #e5c6bd; margin-bottom: 24px; font-weight: 600; }
.hero-copy h1 { font-size: clamp(32px, 3.6vw, 52px); line-height: 1.12; font-weight: 600; letter-spacing: -1.6px; margin-bottom: 24px; }
.hero-copy :deep(h1 span) { color: #f4bda7; }
.hero-description { font-size: 16px; line-height: 1.9; color: #efdad3; margin-bottom: 28px; }
.hero-actions { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 240px), 1fr)); gap: 12px; }
.hero-example-link { display: flex; align-items: center; justify-content: center; gap: 12px; min-height: 44px; border: 1px solid #8a6860; padding: 10px 12px; text-align: center; border-radius: 8px; font-size: 14px; font-weight: 600; transition: background .2s; }
.hero-example-link:hover { background: #ffffff12; }
.hero-card-link { display: none; align-items: center; justify-content: center; gap: 8px; min-height: 44px; border-top: 1px solid #f0e6e1; color: #a81800; font-size: 14px; font-weight: 600; }
.hero-card-link:hover { background: #fff4ed; }
.hero-topics { display: flex; flex-wrap: wrap; gap: 12px 20px; border-top: 1px solid #ffffff26; margin-top: 32px; padding-top: 20px; font-size: 11px; color: #e5c6bd; }
.hero-media { position: relative; min-height: 550px; }
.hotel-photo { width: 100%; height: 100%; position: absolute; inset: 0; object-fit: cover; }
.hero-charts { position: absolute; bottom: 24px; left: 24px; right: 24px; background: white; border-radius: 16px; overflow: hidden; box-shadow: 0 16px 40px #22120f40; }
.hero-charts > img { padding: 8px; }
.customer-strip { display: flex; align-items: center; justify-content: space-evenly; gap: 36px; padding: 32px 12px; margin-bottom: 48px; border-bottom: 1px solid #ece5e1; }
.customer-strip > img { min-width: 0; }
.section-heading { font-size: clamp(26px, 3vw, 36px); line-height: 1.25; letter-spacing: -.7px; font-weight: 600; }
.benefit-card { padding: 28px; border: 1px solid #eee4df; border-radius: 20px; background: #faf7f5; }
.review-card { padding: 28px; border: 1px solid #e5e7eb; border-radius: 20px; }
.final-invitation { position: relative; overflow: hidden; padding: 48px; border-radius: 24px; background: #a81800; color: white; margin: 0 0 64px; }
.final-invitation::before { content: ''; position: absolute; width: 500px; height: 500px; right: -180px; top: -230px; border: 70px solid #ffffff0d; border-radius: 50%; }
@media (max-width: 1023px) {
  .hotel-hero { grid-template-columns: 1fr; }
  .hero-copy { padding: 36px; }
  .hero-copy h1 { font-size: 40px; max-width: 650px; }
  .hero-media { min-height: 420px; }
  .hotel-photo { object-position: center 55%; }
  .hero-charts { max-width: 600px; margin: auto; }
}
@media (max-width: 639px) {
  .hotel-hero { margin-top: 16px; border-radius: 18px; }
  .hero-copy { padding: 28px 24px; }
  .hero-copy h1 { font-size: 34px; letter-spacing: -1px; }
  .hero-description { font-size: 15px; }
  .hero-topics { gap: 12px; }
  .hero-media { min-height: 340px; }
  .hero-charts { left: 12px; right: 12px; bottom: 12px; }
  .customer-strip { flex-direction: column; gap: 20px; text-align: center; margin-bottom: 40px; padding: 28px 0; }
  .customer-strip > p { max-width: 280px; }
  .final-invitation { padding: 32px 24px; }
}
/* In a narrow hero the four links would stack, so only the two main ones stay there.
   "Request a demo" is in the fixed header, and the morning review link moves to the figures card. */
@media (max-width: 639px), (min-width: 1024px) and (max-width: 1279px) {
  .hero-extra-link { display: none; }
  .hero-card-link { display: flex; }
}
@media (max-width: 359px) {
  .hero-copy { padding: 28px 18px; }
  .hero-example-link { padding: 10px 6px; }
}
</style>

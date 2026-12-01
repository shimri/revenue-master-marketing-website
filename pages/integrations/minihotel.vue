<script setup>
const route = useRoute();
const config = useRuntimeConfig();
const localePath = useLocalePath();
const demoPath = computed(() => localePath({ name: 'resources-schedule-demo' }));
const title = 'Revenue management for MiniHotel';
const description = 'See booking pickup, review pricing recommendations, and keep your hotel in control of what gets approved.';
useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: config.public.urlWebsite + route.path,
  robots: 'noindex, follow',
});
</script>

<template>
  <section class="grid md:grid-cols-2 gap-10 pt-8 pb-12 md:pt-12 items-center">
    <div>
      <p class="text-sm font-semibold text-primary-1000 mb-4">Built for hotels using MiniHotel</p>
      <h1 class="text-3xl md:text-5xl leading-tight font-semibold mb-6">Revenue management for MiniHotel, with you in control</h1>
      <p class="text-lg leading-8 text-secondary mb-6">See how bookings are moving, review suggested room rates, and decide which changes make sense for your hotel.</p>
      <NuxtLink :to="demoPath" class="inline-flex min-h-11 items-center justify-center rounded-full bg-primary-1000 px-6 py-3 font-semibold text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary-1000">Request a demo</NuxtLink>
    </div>
    <figure class="w-full max-w-sm mx-auto">
      <img src="/img/dash.jpg" width="538" height="591" class="w-full h-auto rounded-2xl border border-gray-200 shadow-sm" alt="Illustration of the Revenue Master dashboard and its hotel performance metrics" />
      <figcaption class="text-sm text-secondary mt-3">Illustrative Revenue Master dashboard</figcaption>
    </figure>
  </section>

  <section aria-labelledby="minihotel-workflow" class="mb-16">
    <h2 id="minihotel-workflow" class="text-2xl md:text-4xl leading-tight font-semibold mb-6">From booking activity to a pricing decision</h2>
    <ol class="grid md:grid-cols-3 gap-4 list-none">
      <li class="card p-6">
        <h3 class="text-xl font-semibold mb-3">1. See booking pickup</h3>
        <p class="text-base leading-7 text-secondary">Spot where new bookings are coming in and which upcoming dates need attention.</p>
      </li>
      <li class="card p-6">
        <h3 class="text-xl font-semibold mb-3">2. Review price recommendations</h3>
        <p class="text-base leading-7 text-secondary">Compare suggested prices with your current rates and the booking activity behind them.</p>
      </li>
      <li class="card p-6">
        <h3 class="text-xl font-semibold mb-3">3. Decide what to approve</h3>
        <p class="text-base leading-7 text-secondary">Keep the final pricing decision with your team and agree on price floors for your hotel.</p>
      </li>
    </ol>
  </section>

  <section class="rounded-3xl bg-gray-100 p-8 mb-16" aria-labelledby="minihotel-demo">
    <h2 id="minihotel-demo" class="text-2xl font-semibold mb-3">See what this would look like for your hotel</h2>
    <p class="text-base leading-7 text-secondary mb-5">We’ll walk through the workflow and confirm which options are available for your MiniHotel setup.</p>
    <NuxtLink :to="demoPath" class="inline-flex min-h-11 items-center font-semibold text-primary-1000 underline">Request a demo</NuxtLink>
  </section>
</template>

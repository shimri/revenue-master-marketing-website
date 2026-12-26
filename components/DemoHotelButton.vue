<script setup>
import { demoHotelUrl } from '~/helpers/demo-hotel.mjs';

defineProps({
  colors: { type: String, default: 'bg-primary-1000 hover:bg-primary-900 text-white' }
});
const config = useRuntimeConfig();
</script>

<template>
  <a :href="demoHotelUrl(config.public.urlApp)" :class="['inline-flex items-center justify-center py-3 px-5 rounded-lg min-w-44 w-full sm:w-auto text-sm font-semibold', colors]">{{ $t('demoHotel.cta') }}</a>
</template>

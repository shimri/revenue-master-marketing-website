<script setup>
import dashImage from '@/assets/img/home/dash.svg';
const localePath = useLocalePath();

</script>
<template>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
      <div class="flex flex-col gap-5 p-10 md:p-20">
        <h1 class="text-size-1 font-semibold text-white">{{ $t('home.joinTheRevenueMasterCommunity') }}</h1>
        <p class="text-size-5 text-white font-medium !leading-6 lg:!leading-8">{{ $t('home.masterCommunityDesc') }}</p>
        <div class="flex flex-col lg:flex-row gap-3 sm:self-start grow items-end">
          <ButtonComponent class="border" @handle-click="$router.push(localePath({name: 'resources-schedule-demo'}))">{{ $t('home.scheduleDemo') }}</ButtonComponent>
          <!-- <ButtonComponent class="bg-white !text-black hover:bg-white">{{ $t('home.joinOurNewsletter') }}</ButtonComponent> -->
        </div>
      </div>
      <div class="hidden md:flex justify-center xl:justify-end">
        <img :src="dashImage" alt="dash">
      </div>
    </div>
</template>
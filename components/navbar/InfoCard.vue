<template>
    <div class="flex flex-col justify-between h-full space-y-4 p-8 hover:bg-gray-100 transition-colors duration-300 cursor-pointer" @click="navigateTo(routeName)">
      <div>
        <h2 class="text-size-4 font-bold text-primary-1000">{{ title.toUpperCase() }}</h2>
        <div class="border-t-2 border-primary-1000 mt-2"></div>
        <p class="text-size-7 text-secondary mt-4">{{ description }}</p>
      </div>
      <div class="flex items-center space-x-2">
        <span class="text-secondary font-bold">{{ t('learnMore') }}</span>
        <img src="@/assets/img/navbar/icon_1.svg" alt="icon">
      </div>
    </div>
  </template>
  
<script setup>
const { t } = useI18n();
const localePath = useLocalePath();
const router = useRouter();
const global = useGlobalStore();

const props = defineProps({
    title: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    routeName: {
      type: Object,
      required: true
    }
});

const navigateTo = (route) => {
    router.push(localePath(route));
    global.currentMenuItem = null;
}
</script>
  
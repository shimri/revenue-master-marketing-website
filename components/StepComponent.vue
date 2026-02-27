<template>
  <div class="flex flex-col">
    <div class="mb-6">
      <p class="text-size-6 font-semibold">{{ step }}</p>
      <h2 class="text-size-4 font-semibold">{{ title }}<span class="text-primary-1000 font-bold">*</span></h2>
    </div>
    <div class="grow">
      <slot name="form"></slot>
    </div>
    <div class="flex justify-between flex-wrap gap-5">
      <ButtonComponent v-if="!isFirstStep" class="border" bgColor="bg-white" hoverBgColor="bg-white" textColor="text-black" @handleClick="$emit('prevStep')">
        {{$t('previous')}}
      </ButtonComponent>
      <ButtonComponent @handleClick="$emit('nextStep')">
        {{ $t('next') }}
      </ButtonComponent>
    </div>
  </div>
  <div class="hidden lg:flex justify-end items-center w-full">
    <img src="@/assets/img/hotel_revenue_calc/img_1.png" alt="image" class="md:w-3/4 h-auto">
  </div>
</template>
  
<script setup>
  const props = defineProps({
    step: {
      type: String,
      required: true
    },
    title: {
      type: String,
      required: true
    },
    isFirstStep: {
      type: Boolean,
      default: false
    },
    isLastStep: {
      type: Boolean,
      default: false
    }
});
</script>  
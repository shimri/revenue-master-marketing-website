<template>
    <div class="flex gap-5 items-center">
        <img class="h-12" :src="data.avatar" alt="avatar">
        <div class="flex flex-col">
            <p class="text-size-6 font-bold">{{ data.authorName }}</p>
            <p class="text-size-7 text-secondary">{{ data.date }}</p>
        </div>
        <div class="ml-auto">
            <slot name="button"></slot>
        </div>
    </div>
</template>
<script setup>
const props = defineProps({
    data: Object
});
</script>
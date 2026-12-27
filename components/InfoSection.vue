<template>
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
        <template v-if="!customLayout">
            <div class="flex flex-col gap-5">
                <h1 class="text-size-5 font-medium text-primary-1000 text-center md:text-start">{{ sectionTitle.toUpperCase() }} </h1>
                <div class="text-size-1 font-medium text-center md:text-start" v-html="subTitle"></div>
                <hr class="border-primary-1000 border">
                <div class="flex flex-grow">
                    <p class="text-size-5 text-secondary font-medium !leading-6 lg:!leading-8 max-w-xl">{{ description }}</p>
                </div>
                <div class="flex gap-5 flex-wrap">
                    <slot name="buttons"></slot>
                </div>
            </div>
            <div class="flex justify-center">
                <slot name="image"></slot>
            </div>
        </template>
        <template v-else>
            <slot name="custom_layout"></slot>
        </template>
    </div>
</template>

<script setup>
const props = defineProps({
    sectionTitle: String,
    subTitle: String,
    description: String,
    customLayout: {
        type: Boolean,
        default: false
    }
});

</script>
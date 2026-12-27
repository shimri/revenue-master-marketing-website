<script setup>
    const props = defineProps({
        card: {
            type: Object,
            required: true
        },
        cardClass: String,
        imageClass: {
            type: String,
            default: 'h-24'
        },
        titleClass: String,
        descriptionClass: String,
        buttons: {
            type: Boolean,
            default: false
        }
    })
</script>

<template>
    <div :class="cardClass" class="flex flex-col gap-5">
        <img :class="imageClass" class="mr-auto" :src="card.icon" alt="">
        <h3 :class="titleClass" class="text-size-5 font-semibold">{{ card.title }}</h3>
        <div class="flex flex-col grow">
            <p :class="descriptionClass" class="text-sm xl:text-base text-secondary max-w-md !leading-6 lg:!leading-8">{{ card.description }}</p>
        </div>
        <slot v-if="buttons" name="buttons"></slot>
    </div>
</template>
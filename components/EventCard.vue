<template>
    <div class="bg-white rounded-xl shadow-md">
        <div class="flex flex-col">
            <img class="h-full w-full object-cover" src="@/assets/img/events/img_2.svg" alt="image">
            <div class="p-8 space-y-5">
                <span class="text-size-7 font-bold text-primary-1000">{{event.category}}</span>
                <h1 class="text-size-6 font-bold">{{event.title}}</h1>
                <p class="text-secondary text-size-7">{{event.date}}</p>
                <ButtonComponent 
                    bgColor="bg-gray-100" 
                    textColor="text-black" 
                    hoverBgColor="hover:bg-gray-100" 
                    class="border border-gray-300"
                    @handle-click="navigationToSlugPage(event)"
                >
                    {{  $t('eventCard.viewEvent') }}
                </ButtonComponent>
            </div>
        </div>
    </div>
</template>
  
<script setup>
const props = defineProps({
    event: Object,
});

const emit = defineEmits('handle-click');

const navigationToSlugPage = (event) => {
    emit('handle-click', event);
};
</script>
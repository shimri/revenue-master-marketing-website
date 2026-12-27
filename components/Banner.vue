<script setup>
const props = defineProps({
    title: {
      type: String,
      required: true
    }
});


const searchTerm = ref('');
const emit = defineEmits(['searchQuery']);

watch(searchTerm, (string) => {
    searchTerm.value = string;
    emit('searchQuery', searchTerm.value);
});

</script>

<template>
    <div class="bg-primary-1000 rounded-2xl flex justify-center items-center h-64 relative mb-20">
        <div class="flex flex-wrap justify-center gap-5">
          <img class="h-10" src="@/assets/img/blog/img_1.png" alt="img">
          <h1 class="text-size-1 text-white font-bold text-center px-4 sm:px-0">{{ title }}</h1>
        </div>
        <div class="absolute -bottom-5 left-4 right-4 max-w-[40rem] mx-auto">
          <SearchInput v-model="searchTerm"/>
        </div>
    </div>
</template>

<style scoped>

</style>

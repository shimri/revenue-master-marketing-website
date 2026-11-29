<template>
    <form class="relative w-full" role="search" @submit.prevent="onSearch">
      <input
        v-model="searchTerm"
        type="search"
        :aria-label="$t('blogPage.searchArticles')"
        @search="onSearch"
        :placeholder="$t('searchHere')"
        class="w-full pl-12 pr-4 py-3 border border-gray-300 rounded-lg shadow-sm focus:outline-primary-1000"
      />
      <button type="submit" :aria-label="$t('blogPage.searchArticles')" class="absolute left-1 top-1/2 transform -translate-y-1/2 p-3 rounded focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-1000">
      <img
        class="h-5 w-5"
        src="@/assets/img/blog/icon_1.svg"
        alt=""
        aria-hidden="true"
      />
      </button>
    </form>
</template>
  
<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    required: true
  }
});

const searchTerm = ref(props.modelValue)
const emit = defineEmits(['update:modelValue']);
    
const onSearch = () => {
  emit('update:modelValue', searchTerm.value.trim());
};

</script>
  

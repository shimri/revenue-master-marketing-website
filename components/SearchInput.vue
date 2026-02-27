<template>
    <div class="relative w-full">
      <input
        v-model="searchTerm"
        @keydown.enter="onSearch"
        :placeholder="$t('searchHere')"
        class="w-full md:min-w-[40rem] pl-10 pr-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:outline-none"
      />
      <img
        class="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 cursor-pointer"
        src="@/assets/img/blog/icon_1.svg"
        alt="icon"
        @click="onSearch"
      />
    </div>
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
  if (searchTerm.value.trim() === '') {
    return;
  }
  emit('update:modelValue', searchTerm.value);
};

</script>
  
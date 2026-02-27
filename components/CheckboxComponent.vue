<template>
  <div class="flex items-center">
    <input 
      type="radio" 
      :id="id" 
      :value="value"
      v-model="checked" 
      class="hidden"
      @click="toggleSelection"
    />
    <label 
      :for="id" 
      class="flex items-center px-5 py-3 cursor-pointer transition-colors duration-200 ease-in-out hover:bg-gray-100 rounded-md w-full"
      style="box-shadow: 0px 4px 10px rgba(0, 0, 0, 0.07);"
    >
      <div 
        class="w-5 h-5 flex justify-center items-center border border-gray-300 rounded mr-2"
        :class="{'bg-primary-1000': checked === value}"
      >
        <svg v-if="checked === value" class="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M5 13l4 4L19 7"></path>
        </svg>
      </div>
      <span class="text-secondary text-size-7 font-medium">{{ label }}</span>
    </label>
  </div>
</template>

<script setup>
const props = defineProps({
  modelValue: {
    type: String,
    default: null,
  },
  id: {
    type: String,
    required: true,
  },
  label: {
    type: String,
    required: true,
  },
  value: {
    type: String,
    required: true,
  }
});

const emit = defineEmits(['update:modelValue']);
const checked = ref(props.modelValue);

const toggleSelection = () => {
  if (checked.value === props.value) {
    checked.value = null;
  } else {
    checked.value = props.value;
  }
  emit('update:modelValue', checked.value);
};

watch(() => props.modelValue, (newValue) => {
  checked.value = newValue;
});

</script>
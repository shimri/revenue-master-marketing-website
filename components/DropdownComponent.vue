<script setup>
const { t } = useI18n();
const props = defineProps({
  options: {
    type: Array,
    required: true
  },
  isMultiple: {
    type: Boolean,
    default: false
  },
  placeholder: {
    type: String,
    default: ''
  },
  modelValue: {
    type: [Array, String, Object]
  },
  errors: {
    type: String,
    default: ''
  }
});

const emit = defineEmits(['update:modelValue']);
const isOpen = ref(false);
const selectedOptions = ref(props.modelValue);

// Toggle dropdown
const toggleDropdown = () => {
  isOpen.value = !isOpen.value;
};

// Close dropdown when clicked outside
const closeDropdown = (event) => {
  if (!event.target.closest('.dropdown-container')) {
    isOpen.value = false;
  }
};

// Add and remove event listeners
onMounted(() => {
  document.addEventListener('click', closeDropdown);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', closeDropdown);
});

// Select an option
const selectOption = (option) => {
  if (props.isMultiple) {
    if (isSelected(option)) {
      selectedOptions.value = selectedOptions.value.filter(o => o !== option);
    } else {
      selectedOptions.value.push(option);
    }
  } else {
    selectedOptions.value = option;
    isOpen.value = false;
  }
  emit('update:modelValue', selectedOptions.value);
};

// Check if an option is selected
const isSelected = (option) => {
  if (props.isMultiple) {
    return selectedOptions.value.includes(option);
  }
  return selectedOptions.value === option;
};

// Selected label
const selectedLabel = computed(() => {
  if (props.isMultiple) {
    return selectedOptions.value.length ? selectedOptions.value.join(', ') : (props.placeholder || t('dropdown.selectOptions'));
  }
  return selectedOptions.value || (props.placeholder || t('dropdown.selectAnOption'));
});

// Watch for modelValue changes
watch(() => props.modelValue, (newValue) => {
  selectedOptions.value = newValue;
});
</script>

<template>
  <div class="relative inline-block w-full">
    <div
      class="dropdown-container border border-gray-300 rounded flex justify-between items-center px-4 py-2 cursor-pointer"
      :class="{'border-primary-1000': errors}"
      @click="toggleDropdown"
    >
      <span class="text-sm truncate text-secondary">{{ selectedLabel }}</span>
      <span :class="{'rotate-180': isOpen}">&blacktriangledown;</span>
    </div>
    <div v-if="isOpen" class="absolute left-0 right-0 mt-1 bg-white border border-gray-300 rounded shadow-lg z-10">
      <ul class="overflow-auto max-h-64">
        <li
          v-for="(option, index) in options"
          :key="index"
          @click="selectOption(option)"
          class="px-4 py-2 hover:bg-gray-100 cursor-pointer flex items-center text-size-7"
        >
          <input
            v-if="isMultiple"
            type="checkbox"
            :checked="isSelected(option)"
            @change="selectOption(option)"
            class="mr-2"
          />
          {{ option }}
        </li>
      </ul>
    </div>
  </div>
</template>

<style scoped>
.rotate-180 {
  transform: rotate(180deg);
}

.dropdown-container {
  min-height: 40px; /* Set a minimum height for consistency */
  line-height: 1.5; /* Ensure consistent text height */
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.truncate {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}
</style>
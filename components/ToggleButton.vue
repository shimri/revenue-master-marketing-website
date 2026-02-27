<template>
    <div :class="['toggle-button', { 'toggle-button--active': isActive }]" @click="toggle">
      <div class="toggle-button__circle"></div>
    </div>
</template>
  
  <script setup>  
  const props = defineProps({
    modelValue: {
      type: Boolean,
      required: true
    }
  });
  
  const emit = defineEmits(['update:modelValue']);
  
  const isActive = ref(props.modelValue);
  
  const toggle = () => {
    isActive.value = !isActive.value;
    emit('update:modelValue', isActive.value);
  };
  </script>
  
  <style scoped>
  .toggle-button {
    width: 60px;
    height: 30px;
    background-color: var(--primary-color); /* Button background color */
    border-radius: 15px;
    display: flex;
    align-items: center;
    cursor: pointer;
    transition: background-color 0.3s ease;
    position: relative;
  }
  
  .toggle-button--active {
    background-color: var(--primary-color); /* Active button background color */
  }
  
  .toggle-button__circle {
    width: 24px;
    height: 24px;
    background-color: white; /* Circle color */
    border-radius: 50%;
    transition: transform 0.3s ease;
    transform: translateX(3px);
    position: absolute;
  }
  
  .toggle-button--active .toggle-button__circle {
    transform: translateX(33px);
  }
  @media (max-width: 640px){
  	.toggle-button {
      width: 40px;
      height: 20px;
    }
    .toggle-button__circle {
      width: 14px;
      height: 14px;
    }
    .toggle-button--active .toggle-button__circle {
      transform: translateX(23px);
    }
  }
</style>
  
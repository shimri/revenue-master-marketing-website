<template>
    <div class="tabs">
      <div class="tabs-header flex overflow-auto">
        <button 
          v-for="tab in tabs" 
          :key="tab.name" 
          :class="['px-4 py-2 flex items-center text-secondary min-w-32 justify-center', { 'bg-gray-100': tab.name === activeTab }]"
          @click="selectTab(tab.name)"
        >
          <img class="mr-2" src="@/assets/img/blog/icon_2.svg" alt="icon">
          <span class="text-size-6">{{ tab.label }}</span> 
        </button>
      </div>
      <div class="tabs-content p-4">
        <slot name="content" />
      </div>
    </div>
</template>
    
<script setup>
  const props = defineProps({
    tabs: {
      type: Array,
      required: true
    }
  });
  
  const emit = defineEmits(['tab-click']);
  
  const activeTab = ref(props.tabs[0].name);
  
  const selectTab = (tabName) => {
    activeTab.value = tabName;
    emit('tab-click', tabName);
  };
</script>  
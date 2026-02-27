<script setup>
  const props = defineProps({
    bgColor: {
      type: String,
      default: 'bg-primary-1000'
    },
    hoverBgColor: {
      type: String,
      default: 'hover:bg-primary-900'
    },
    textColor: {
      type: String,
      default: 'text-white'
    }
  })

  const emit = defineEmits(['handleClick'])

  function handleClick() {
    emit('handleClick')
  }

  const computedClasses = computed(() => {
    return `${props.bgColor} ${props.hoverBgColor} ${props.textColor} py-2 px-4 rounded-lg min-w-44 max w-full sm:w-auto text-size-7`
  })
</script>

<template>
  <button
    id="button-component"
    :class="computedClasses"
    @click.prevent="handleClick"
  >
    <slot></slot>
  </button>
</template>
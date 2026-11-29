<script setup>
  const props = defineProps({
    type: { type: String, default: 'button' },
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
    return `${props.bgColor} ${props.hoverBgColor} ${props.textColor} py-3 px-5 rounded-lg min-w-44 max w-full sm:w-auto text-sm font-semibold`
  })
</script>

<template>
  <button
    :type="props.type"
    :class="computedClasses"
    @click="handleClick"
  >
    <slot></slot>
  </button>
</template>
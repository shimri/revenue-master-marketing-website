<script setup>
const drag = ref(false);
const emit = defineEmits(['closePopUp']);

const closePopUp = () => {
    emit('closePopUp');
};

const handleMouseUp = (evt) => {
    if (!drag.value && evt.target.classList.contains('modal')) {
        closePopUp();
    }
    drag.value = false;
};

onMounted(() => {
    document.addEventListener('mousedown', () => drag.value = true);
    document.addEventListener('mousemove', () => drag.value = false);
    document.addEventListener('mouseup', handleMouseUp);
});

onUnmounted(() => {
    document.removeEventListener('mousedown', () => drag.value = true);
    document.removeEventListener('mousemove', () => drag.value = false);
    document.removeEventListener('mouseup', handleMouseUp);
});

</script>

<template>
    <!-- Vertically centered modal -->
    <div class="modal flex justify-center md:items-center">
        <div class="content w-full md:w-4/5 p-10">
            <div class="flex justify-end">
                <img src="@/assets/img/close.svg" class="cursor-pointer h-10" @click="closePopUp"/>
            </div>
            <div class="body">
                <slot name="body">
                <!-- Content goes here -->
                </slot>
            </div>
            <div class="footer">
                <slot name="footer">
                <!-- buttons goes here -->
                </slot>
            </div>
        </div>
    </div>
  </template>

<style scoped>
.modal {
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background-color: rgba(0, 0, 0, 0.5);
    z-index: 999;
}
.content{
    border-radius: 30px;
    background: #FFF;
    box-shadow: 0px 4px 30px 0px rgba(0, 0, 0, 0.08);
    height: auto;
    overflow: auto;
}
@media (max-width: 767px) {
    .content {
        border-radius: 0;
    }
}
</style>
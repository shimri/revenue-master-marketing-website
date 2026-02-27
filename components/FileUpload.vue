<template>
    <div>
      <template v-if="selectedFileName">
        <span class="text-size-7 text-primary-1000">{{ selectedFileName }}</span>
        <a @click="removeFile" class="text-size-8 underline cursor-pointer ml-2 font-semibold">{{ t('remove') }}</a>
      </template>
      <template v-else>
        <a @click="triggerFileInput" class="text-size-7 text-primary-1000 underline cursor-pointer">{{ placeholder }}</a>
      </template>
      <input 
        type="file" 
        ref="fileInput" 
        @change="handleFileChange" 
        accept="application/pdf" 
        class="hidden"
      />
    </div>
</template>
  
<script setup>  
const { t } = useI18n();
const props = defineProps({
  modelValue: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    required: true
  }
});
  
const emit = defineEmits(['update:modelValue']);
const fileInput = ref(null);
const selectedFileName = ref('');
  
const triggerFileInput = () => {
  fileInput.value.click();
};
  
const handleFileChange = async (event) => {
  const file = event.target.files[0];
  if (file && file.type === 'application/pdf') {
    const base64 = await convertToBase64(file);
    const mime = base64.split(';')[0].split(':')[1];
    const data = base64.split(',')[1];
    const payload = {
      mime,
      data
    };
    selectedFileName.value = file.name;
    emit('update:modelValue', payload);
  } else {
    alert(t('pleaseSelectAValidPDFFile'));
  }
};
  
const convertToBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
  });
};
  
const removeFile = () => {
  selectedFileName.value = '';
  fileInput.value.value = ''; // Reset file input
  emit('update:modelValue', '');
};
</script>
  
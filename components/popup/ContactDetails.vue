<script setup>
const { t } = useI18n();

const formData = ref({
  firstName: '',
  lastName: '',
  email: '',
  companyName: '',
});
const errors = ref({
  firstName: '',
  lastName: '',
  email: '',
  companyName: '',
});

const emit = defineEmits(['closePopUp', 'submitForm']);

const closePopUp = () => {
  emit('closePopUp');
};

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validateForm = () => {
  let isValid = true;
  if (!formData.value.firstName) {
    errors.value.firstName = t('firstNameRequired');
    isValid = false;
  } else {
    errors.value.firstName = '';
  }

  if (!formData.value.lastName) {
    errors.value.lastName = t('lastNameRequired');
    isValid = false;
  } else {
    errors.value.lastName = '';
  }

  if (!formData.value.email) {
    errors.value.email = t('emailRequired');
    isValid = false;
  } else if (!validateEmail(formData.value.email)) {
    errors.value.email = t('invalidEmail');
    isValid = false;
  } else {
    errors.value.email = '';
  }

  if (!formData.value.companyName) {
    errors.value.companyName = t('contactDetails.companyNameRequired');
    isValid = false;
  } else {
    errors.value.companyName = '';
  }

  return isValid;
};

const submitForm = () => {
  if (validateForm()) {
    emit('form-data', formData.value);
    closePopUp();
  }
};

watch(formData.value, (newValue) => {
  if (newValue.firstName) {
    errors.value.firstName = '';
  }
  if (newValue.lastName) {
    errors.value.lastName = '';
  }
  if (newValue.email) {
    if (validateEmail(newValue.email)) {
      errors.value.email = '';
    } else {
      errors.value.email = t('invalidEmail');
    }
  }
  if (newValue.companyName) {
    errors.value.companyName = '';
  }
});

</script>

<template>
    <PopupBase @closePopUp="closePopUp">
        <template #body>
            <div class="grid grid-cols-1 gap-5 my-8">
                <p class="text-size-6 text-secondary">{{$t('contactDetails.description')}}</p>
                <div class="flex flex-col space-y-3">
                    <label for="firstName" class="text-size-6">{{$t('firstName')}}<span class="text-primary-1000 font-bold"> *</span></label>
                    <input 
                        v-model="formData.firstName" 
                        type="text" 
                        id="firstName" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none"
                        :class="{'border-primary-1000': errors.firstName}" 
                        :placeholder="$t('insertFirstName')"
                    />
                    <div class="min-h-6">
                        <span v-if="errors.firstName" class="text-primary-1000 text-size-8">{{ errors.firstName }}</span>
                    </div>
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="lastName" class="text-size-6">{{$t('lastName')}}<span class="text-primary-1000 font-bold"> *</span></label>
                    <input 
                        v-model="formData.lastName" 
                        type="text" 
                        id="lastName" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none"
                        :class="{'border-primary-1000': errors.lastName}" 
                        :placeholder="$t('insertLastName')"
                    />
                    <div class="min-h-6">
                        <span v-if="errors.lastName" class="text-primary-1000 text-size-8">{{ errors.lastName }}</span>
                    </div>
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="email" class="text-size-6">{{$t('email')}}<span class="text-primary-1000 font-bold"> *</span></label>
                    <input 
                        v-model="formData.email" 
                        type="text" 
                        id="email" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none w-full"
                        :class="{'border-primary-1000': errors.email}" 
                        :placeholder="$t('insertEmail')"
                    />
                    <div class="min-h-6">
                        <span v-if="errors.email" class="text-primary-1000 text-size-8">{{ errors.email }}</span>
                    </div>
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="companyName" class="text-size-6">{{$t('contactDetails.companyName')}}<span class="text-primary-1000 font-bold"> *</span></label>
                    <input 
                        v-model="formData.companyName" 
                        type="text" 
                        id="companyName" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none w-full"
                        :class="{'border-primary-1000': errors.companyName}" 
                        :placeholder="$t('contactDetails.insertCompanyName')"
                    />
                    <div class="min-h-6">
                        <span v-if="errors.companyName" class="text-primary-1000 text-size-8">{{ errors.companyName }}</span>
                    </div>
                </div>
            </div>
        </template>
        <template #footer>
            <ButtonComponent class="!w-full" @handleClick="submitForm">{{$t('submit')}}</ButtonComponent>
        </template>
    </PopupBase>
</template>

<style scoped>
@media (min-width: 768px) {
    :deep(.content) {
        max-width: 600px;
    }
}
</style>
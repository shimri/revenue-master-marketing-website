<template>
  <PopupBase @closePopUp="closePopUp">
    <template #body>
      <div class="grid md:grid-cols-3 gap-10 mb-8">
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
          <span v-if="errors.firstName" class="text-primary-1000 text-size-8">{{ errors.firstName }}</span>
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
          <span v-if="errors.lastName" class="text-primary-1000 text-size-8">{{ errors.lastName }}</span>
        </div>
        <div class="flex flex-col space-y-3">
          <label for="phoneNumber" class="text-size-6">{{$t('phoneNumber')}}<span class="text-primary-1000 font-bold"> *</span></label>
          <input 
            v-model="formData.phoneNumber" 
            type="text" 
            id="phoneNumber" 
            class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none"
            :class="{'border-primary-1000': errors.phoneNumber}" 
            :placeholder="$t('insertPhoneNumber')"
          />
          <span v-if="errors.phoneNumber" class="text-primary-1000 text-size-8">{{ errors.phoneNumber }}</span>
        </div>
      </div>
      <div class="mb-8">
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
          <span v-if="errors.email" class="text-primary-1000 text-size-8">{{ errors.email }}</span>
        </div>
      </div>
      <div class="mb-8">
        <div class="flex items-center gap-3">
          <label for="resume" class="text-size-6">{{$t('resume')}}<span class="text-primary-1000 font-bold"> *</span></label>
          <FileUpload v-model="formData.resume" :placeholder="$t('attachResume')" />
        </div>
        <span v-if="errors.resume" class="text-primary-1000 text-size-8">{{ errors.resume }}</span>
      </div>
      <div class="grid md:grid-cols-2 gap-10 mb-8">
        <div class="flex flex-col space-y-3">
          <label for="linkedinProfileURL" class="text-size-6">{{$t('linkedinProfileURL')}}</label>
          <input 
            v-model="formData.linkedinProfileURL" 
            type="text" 
            id="linkedinProfileURL" 
            class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none" 
            :placeholder="$t('insertLinkedinProfileURL')"
          />
        </div>
        <div class="flex flex-col space-y-3">
          <label for="personalWebsite" class="text-size-6">{{$t('personalWebsite')}}</label>
          <input 
            v-model="formData.personalWebsite" 
            type="text" 
            id="personalWebsite" 
            class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none" 
            :placeholder="$t('insertPersonalWebsite')"
          />
        </div>
      </div>
      <div class="mb-8">
        <div class="flex items-center gap-3">
          <label for="coverLetter" class="text-size-6">{{$t('coverLetter')}}</label>
          <FileUpload v-model="formData.coverLetter" :placeholder="$t('attachCoverLetter')" />
        </div>
      </div>
      <div class="mb-8">
        <div class="flex items-center gap-3">
          <label for="portfolio" class="text-size-6">{{$t('portfolio')}}</label>
          <FileUpload v-model="formData.portfolio" :placeholder="$t('attachPortfolio')" />
        </div>
      </div>
      <div class="mb-8">
        <div class="flex flex-col space-y-3">
          <label for="personalNote" class="text-size-6">{{$t('personalNote')}}</label>
          <input 
            v-model="formData.personalNote" 
            type="text" 
            id="personalNote" 
            class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none w-full" 
            :placeholder="$t('insertPersonalNote')"
          />
        </div>
      </div>
    </template>
    <template #footer>
      <ButtonComponent class="!w-full" @handleClick="submitForm">{{$t('submit')}}</ButtonComponent>
    </template>
  </PopupBase>
</template>

<script setup>
const { t } = useI18n();
const emit = defineEmits(['closePopUp', 'form-data']);
const formData = ref({
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  resume: '',
  linkedinProfileURL: '',
  personalWebsite: '',
  coverLetter: '',
  portfolio: '',
  personalNote: ''
});

const errors = ref({
  firstName: '',
  lastName: '',
  phoneNumber: '',
  email: '',
  resume: ''
});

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

  if (!formData.value.phoneNumber) {
    errors.value.phoneNumber = t('phoneNumberRequired');
    isValid = false;
  } else {
    errors.value.phoneNumber = '';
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

  if (!formData.value.resume) {
    errors.value.resume = t('resumeRequired');
    isValid = false;
  } else {
    errors.value.resume = '';
  }

  return isValid;
};

const closePopUp = () => {
  emit('closePopUp');
};

const submitForm = () => {
  if (validateForm()) {
    emit('form-data', formData.value);
    closePopUp();
  }
};

// Watchers for dynamic error clearing
watch(formData.value, (newValue) => {
  if (newValue.firstName) errors.value.firstName = '';
  if (newValue.lastName) errors.value.lastName = '';
  if (newValue.phoneNumber) errors.value.phoneNumber = '';
  if (newValue.email) {
    if (validateEmail(newValue.email)) {
      errors.value.email = '';
    } else {
      errors.value.email = t('invalidEmail');
    }
  }
  if (newValue.resume) errors.value.resume = '';
}, { deep: true });
</script>
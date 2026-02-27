<script setup>
import icon1 from '@/assets/img/product/icon1.svg';
const { t } = useI18n();
import countries from '@/helpers/countries.json';
const config = useRuntimeConfig();
const route = useRoute();


useSeoMeta({
    title: t('SEO.scheduleDemoTitle'),
    ogTitle: t('SEO.scheduleDemoTitle'),
    description: t('SEO.scheduleDemoDescription'),
    ogDescription: t('SEO.scheduleDemoDescription'),
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.scheduleDemoKeywords'),
  });

const featuresList = ref([
  { icon: icon1, text: t('schedule.feature1') },
  { icon: icon1, text: t('schedule.feature2')},
  { icon: icon1, text: t('schedule.feature3')},
  { icon: icon1, text: t('schedule.feature4')},
]);


const formData = ref({
    businessEmail: '',
    country: '',
    preferredLanguage: '',
    numberOfRooms: '',
    pms: '',
    phoneNumber: ''
});

const errors = ref({
    businessEmail: '',
    country: '',
    preferredLanguage: '',
    numberOfRooms: '',
});

const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

const validateForm = () => {
    let isValid = true;
    if (!formData.value.businessEmail) {
        errors.value.businessEmail = t('businessEmailRequired');
        isValid = false;
    } else if (!validateEmail(formData.value.businessEmail)) {
        errors.value.businessEmail = t('invalidEmail');
        isValid = false;
    } else {
        errors.value.businessEmail = '';
    }

    if (!formData.value.country) {
        errors.value.country = t('countryRequired');
        isValid = false;
    } else {
        errors.value.country = '';
    }

    if (!formData.value.preferredLanguage) {
        errors.value.preferredLanguage = t('preferredLanguageRequired');
        isValid = false;
    } else {
        errors.value.preferredLanguage = '';
    }

    if (!formData.value.numberOfRooms) {
        errors.value.numberOfRooms = t('numberOfRoomsRequired');
        isValid = false;
    } else {
        errors.value.numberOfRooms = '';
    }

  return isValid;
};

const preferredLanguages = [
    {name: t('english'), value: 'en'},
    {name: t('portuguese'), value: 'pt'},
]

const submitForm = () => {
  if (validateForm()) {
    const email = formData.value.businessEmail;
    const country = formData.value.country;
    const preferredLanguage = formData.value.preferredLanguage;
    const numberOfRooms = formData.value.numberOfRooms;
    const pms = formData.value.pms;
    const phoneNumber = formData.value.phoneNumber;

    // Access the destination email from the environment variables
    const destinationEmail = config.public.mailtoEmail;

    // Build the mailto URL
    const mailtoLink = `mailto:${destinationEmail}?subject=Demo%20Request&body=Business%20Email:%20${encodeURIComponent(email)}%0ACountry:%20${encodeURIComponent(country)}%0APreferred%20Language:%20${encodeURIComponent(preferredLanguage)}%0ANumber%20of%20Rooms:%20${encodeURIComponent(numberOfRooms)}%0APMS:%20${encodeURIComponent(pms)}%0APhone%20Number:%20${encodeURIComponent(phoneNumber)}`;

    // Open the mail app with the pre-filled email content
    window.open(mailtoLink, '_blank');
  }
};

// Watchers for dynamic error clearing
watch(formData.value, (newValue) => {
    if (newValue.businessEmail) {
        if (validateEmail(newValue.businessEmail)) {
            errors.value.businessEmail = '';
        } else {
            errors.value.businessEmail = t('invalidEmail');
        }
    }
    if (newValue.country) errors.value.country = '';
    if (newValue.preferredLanguage) errors.value.preferredLanguage = '';
    if (newValue.numberOfRooms) errors.value.numberOfRooms = '';
}, { deep: true });

// Computed properties for reactive v-html content
const subTitle = computed(() => t('schedule.subTitle'));
const DiscoverHowRevenueMasterCanRevolutionizeYourBusiness = computed(() => t('schedule.DiscoverHowRevenueMasterCanRevolutionizeYourBusiness'));

</script>

<template>
    <section class="flex flex-col justify-center pt-10 xl:pt-0 mb-20 md:mb-0">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
            <div class="flex flex-col gap-5">
                <h1 class="text-size-5 font-medium text-primary-1000 text-center md:text-start">{{ $t('schedule.scheduleYourDemo').toUpperCase() }} </h1>
                <div class="text-size-1 font-medium text-center md:text-start" v-html="subTitle"></div>
                <hr class="border-primary-1000 border">
                <div class="flex flex-grow">
                    <ul class="list-none space-y-8">
                        <li v-for="feature in featuresList" :key="feature.text" class="flex items-center gap-2">
                            <img :src="icon1" alt="icon">
                            <span class="text-size-6 !leading-6" v-html="feature.text"/>
                        </li>
                    </ul>
                </div>
            </div>
            <div class="flex justify-center">
                <img src="@/assets/img/schedule/img_1.png" alt="img">
            </div>
        </div>
    </section>
    <section class="schedule-form p-5 sm:p-20 flex flex-col gap-16 mb-20">
        <img class="h-16" src="@/assets/img/schedule_demo/img_1.svg" alt="image">
        <div class="max-w-[50rem] self-center text-center">
            <h1 class="text-size-1 font-medium" v-html="DiscoverHowRevenueMasterCanRevolutionizeYourBusiness"/>
        </div>
        <form class="mx-auto">
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div class="flex flex-col space-y-3">
                    <label for="businessEmail" class="text-size-6">{{$t('schedule.businessEmail')}}<span class="text-primary-1000 font-bold">*</span></label>
                    <input 
                        v-model="formData.businessEmail" 
                        type="text" 
                        id="businessEmail" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none"
                        :class="{'border-primary-1000': errors.businessEmail}" 
                        :placeholder="$t('insertBusinessEmail')"
                    />
                    <span v-if="errors.businessEmail" class="text-primary-1000 text-size-8">{{ errors.businessEmail }}</span>
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="country" class="text-size-6">{{$t('schedule.country')}}<span class="text-primary-1000 font-bold">*</span></label>
                    <DropdownComponent
                        v-model="formData.country"
                        :options="countries.map(country => country.name)" 
                        :placeholder="$t('pleaseSelect')"
                        :errors="errors.country"
                    />
                    <span v-if="errors.country" class="text-primary-1000 text-size-8">{{ errors.country }}</span>
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="preferredLanguage" class="text-size-6">{{$t('schedule.preferredLanguage')}}<span class="text-primary-1000 font-bold">*</span></label>
                    <DropdownComponent 
                        v-model="formData.preferredLanguage"
                        :options="preferredLanguages.map(lang => lang.name)" 
                        :placeholder="$t('pleaseSelect')"
                        :errors="errors.preferredLanguage"
                    />
                    <span v-if="errors.preferredLanguage" class="text-primary-1000 text-size-8">{{ errors.preferredLanguage }}</span>
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="numberOfRooms" class="text-size-6">{{$t('schedule.numberOfRooms')}}<span class="text-primary-1000 font-bold">*</span></label>
                    <input 
                        v-model="formData.numberOfRooms" 
                        type="text" 
                        id="numberOfRooms" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none"
                        :class="{'border-primary-1000': errors.numberOfRooms}" 
                        :placeholder="$t('insertNumberOfRooms')"
                    />
                    <span v-if="errors.numberOfRooms" class="text-primary-1000 text-size-8">{{ errors.numberOfRooms }}</span>
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="pms" class="text-size-6">{{$t('schedule.pms')}}</label>
                    <input 
                        v-model="formData.pms" 
                        type="text" 
                        id="pms" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none"
                        :placeholder="$t('schedule.insertPMS')"
                    />
                </div>
                <div class="flex flex-col space-y-3">
                    <label for="phoneNumber" class="text-size-6">{{$t('schedule.phoneNumber')}}</label>
                    <input 
                        v-model="formData.phoneNumber" 
                        type="text" 
                        id="phoneNumber" 
                        class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none" 
                        :placeholder="$t('insertPhoneNumber')"
                    />
                </div>
            </div>
            <p class="text-secondary text-size-6 mt-10 max-w-[60rem]">{{ $t('schedule.agree') }}<span class="text-primary-1000 font-bold">*</span></p>
            <ButtonComponent class="!w-full mt-10" @handleClick="submitForm">{{$t('submit')}}</ButtonComponent>
        </form>
    </section>
</template>

<style scoped>
.schedule-form {
    border-radius: 30px;
    background: var(--Gray-White, #FFF);
    box-shadow: 0px 4px 30px 0px rgba(0, 0, 0, 0.08);
}
</style>
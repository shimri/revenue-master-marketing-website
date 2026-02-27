<script setup>
const { t } = useI18n();
const currentStep = ref(1);
const totalSteps = 8;
// Initialize an array to store the validation errors for each step
const validationErrors = ref(Array(totalSteps).fill([]));
// Initialize an array to store the selected options for each step
const stepData = ref(Array(totalSteps).fill(null));
const contactDetailsPopup = ref(false);
const router = useRouter();
const localePath = useLocalePath();
const config = useRuntimeConfig();
const route = useRoute();

useSeoMeta({
  title: t('hotel_calc.hotelRevenueCalculator'),
  ogTitle : t('hotel_calc.hotelRevenueCalculator'),
  description: t('hotel_calc.hotelRevenueCalculatorDescription'),
  ogDescription: t('hotel_calc.hotelRevenueCalculatorDescription'),
  ogUrl: config.public.urlWebsite + route.path,
  keywords: t('hotel_calc.hotelRevenueCalculatorKeywords'),
});

const step_1_options = [
  { label: t('hotel_calc.BrandedPartOfChain'), value: 'branded_part_of_chain' },
  { label: t('hotel_calc.cityCenter'), value: 'city_center' },
  { label: t('hotel_calc.resort'), value: 'resort' },
  { label: t('hotel_calc.extendedStay'), value: 'extended_stay' },
  { label: t('hotel_calc.hostel'), value: 'hostel' },
  { label: t('hotel_calc.boutique'), value: 'boutique' },
  { label: t('hotel_calc.bedBreakfast'), value: 'bed_breakfast' },
  { label: t('hotel_calc.servicedApartments'), value: 'serviced_apartments' },
  { label: t('hotel_calc.motel'), value: 'motel' },
];

const step_3_options = [
  { label: t('hotel_calc.2stars'), value: '2_stars' },
  { label: t('hotel_calc.3stars'), value: '3_stars' },
  { label: t('hotel_calc.4stars'), value: '4_stars' },
  { label: t('hotel_calc.5stars'), value: '5_stars' }
];

const step_4_options = [
  { label: t('hotel_calc.lessThan50Rooms'), value: 'less_than_50_rooms' },
  { label: t('hotel_calc.50To100Rooms'), value: '50_to_100_rooms' },
  { label: t('hotel_calc.101To300Rooms'), value: '101_to_300_rooms' },
  { label: t('hotel_calc.301To600Rooms'), value: '301_to_600_rooms' },
  { label: t('hotel_calc.601To900Rooms'), value: '601_to_900_rooms' },
  { label: t('hotel_calc.901To1300Rooms'), value: '901_to_1300_rooms' },
  { label: t('hotel_calc.1301To1600Rooms'), value: '1301_to_1600_rooms' },
  { label: t('hotel_calc.moreThan1600Rooms'), value: 'more_than_1600_rooms' }
];

const step_5_options = [
  { label: t('hotel_calc.lessThan10'), value: 'less_than_10' },
  { label: t('hotel_calc.10To20'), value: '10_to_20' },
  { label: t('hotel_calc.20To40'), value: '20_to_40' },
  { label: t('hotel_calc.40To60'), value: '40_to_60' },
  { label: t('hotel_calc.60To80'), value: '60_to_80' },
  { label: t('hotel_calc.80To100'), value: '80_to_100' }
];

const step_6_options = [
  { label: t('hotel_calc.apaleo'), value: 'apaleo' },
  { label: t('hotel_calc.cloudbeds'), value: 'cloudbeds' },
  { label: t('hotel_calc.hotsoft'), value: 'hotsoft' },
  { label: t('hotel_calc.opera'), value: 'opera' },
  { label: t('hotel_calc.rmsCloud'), value: 'rms_cloud' },
  { label: t('hotel_calc.clock'), value: 'clock' },
  { label: t('hotel_calc.hotelTime'), value: 'hotel_time' },
  { label: t('hotel_calc.mews'), value: 'mews' },
  { label: t('hotel_calc.protel'), value: 'protel' },
  { label: t('hotel_calc.other'), value: 'other' }
];

const step_7_options = [
  { label: t('hotel_calc.yes'), value: 'yes' },
  { label: t('hotel_calc.no'), value: 'no' }
];

const step_8_options = [
  { label: t('hotel_calc.yesWithin3Months'), value: 'yes_within_3_months' },
  { label: t('hotel_calc.yesWithin3To6Months'), value: 'yes_within_3_to_6_months' },
  { label: t('hotel_calc.yesWithin6To12Months'), value: 'yes_within_6_to_12_months' },
  { label: t('hotel_calc.no'), value: 'no' }
];

const questions = [
  t('hotel_calc.WhatTypeOfCompanyDoYouWorkFor'),
  t('hotel_calc.whereIsYourHotelLocated'),
  t('hotel_calc.whatIsTheStartRatingOfYourHotel'),
  t('hotel_calc.whatIsTheTotalNumberOfRoomsInYourHotel'),
  t('hotel_calc.howMuchOfYourHotelBusinessComesFromGroups'),
  t('hotel_calc.whatPMSAreYouUsing'),
  t('hotel_calc.areYouUsingAnRMSToday'),
  t('hotel_calc.areYouConsideringInvestingInARMS'),
];

const validateStep = () => {
  validationErrors.value[currentStep.value - 1] = [];

  if (currentStep.value === 1 && !stepData.value[0]) {
    validationErrors.value[0].push(t('pleaseSelectAnOption'));
    return false;
  }

  if (currentStep.value === 2 && !stepData.value[1]) {
    validationErrors.value[1].push(t('hotel_calc.pleaseFillInTheLocation'));
    return false;
  }

  if(currentStep.value === 3 && !stepData.value[2]) {
    validationErrors.value[2].push(t('pleaseSelectAnOption'));
    return false;
  }

  if(currentStep.value === 4 && !stepData.value[3]) {
    validationErrors.value[3].push(t('pleaseSelectAnOption'));
    return false;
  }

  if(currentStep.value === 5 && !stepData.value[4]) {
    validationErrors.value[4].push(t('pleaseSelectAnOption'));
    return false;
  }

  if(currentStep.value === 6 && !stepData.value[5]) {
    validationErrors.value[5].push(t('pleaseSelectAnOption'));
    return false;
  }

  if(currentStep.value === 7 && !stepData.value[6]) {
    validationErrors.value[6].push(t('pleaseSelectAnOption'));
    return false;
  }

  if(currentStep.value === 8 && !stepData.value[7]) {
    validationErrors.value[7].push(t('pleaseSelectAnOption'));
    return false;
  }

  // Add validation logic for other steps as needed
  return true;
};

const nextStep = () => {
  if (validateStep() && currentStep.value < totalSteps) {
    currentStep.value++;
  } else if(validateStep() && currentStep.value === totalSteps) {
    contactDetailsPopup.value = true;
  }
};

const prevStep = () => {
  if (currentStep.value > 1) {
    currentStep.value--;
  }
};

const formDataSubmitted = (formData) => {
  console.log(formData);
  console.log(stepData.value);
  // join datas
  const data = {
    ...formData,
    ...stepData.value
  };
  console.log(data);
  router.push(localePath({ name: 'index' }));
};

// Watch for changes in the stepData array and clear the validation errors when the user makes a selection
watch(stepData.value, (newVal) => {
  if(newVal[0]) validationErrors.value = [];
  if(newVal[1]) validationErrors.value = [];
  if(newVal[2]) validationErrors.value = [];
  if(newVal[3]) validationErrors.value = [];
  if(newVal[4]) validationErrors.value = [];
  if(newVal[5]) validationErrors.value = [];
  if(newVal[6]) validationErrors.value = [];
  if(newVal[7]) validationErrors.value = [];
});

</script>

<template>
  <section class="grid grid-cols-1 lg:grid-cols-2 py-10">
    <StepComponent
      :step="`${currentStep} ${$t('hotel_calc.of')} ${totalSteps}`"
      :title="questions[currentStep - 1]"
      :is-first-step="currentStep === 1"
      :is-last-step="currentStep === totalSteps"
      @nextStep="nextStep"
      @prevStep="prevStep"
    >
      <template #form>
        <template v-if="currentStep === 1">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <CheckboxComponent
              v-for="(option, index) in step_1_options"
              :key="index"
              v-model="stepData[currentStep - 1]"
              :value="option.value"
              :id="'option-' + index"
              :label="option.label"
            />
          </div>
        </template>
        <template v-else-if="currentStep === 2">
          <div class="flex flex-col space-y-3">
            <label for="hotelLocated" class="text-size-6">{{$t('hotel_calc.location')}}</label>
            <input
              v-model="stepData[currentStep - 1]"
              type="text"
              id="hotelLocated"
              class="border border-gray-300 rounded px-4 py-2 text-secondary focus:outline-none"
              :placeholder="$t('hotel_calc.insertLocation')"
            />
          </div>
        </template>
        <template v-else-if="currentStep === 3">
          <div class="grid grid-cols-1 gap-4 mt-4">
            <CheckboxComponent
              v-for="(option, index) in step_3_options"
              :key="index"
              v-model="stepData[currentStep - 1]"
              :value="option.value"
              :id="'option-' + index"
              :label="option.label"
            />
          </div>
        </template>
        <template v-else-if="currentStep === 4">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <CheckboxComponent
              v-for="(option, index) in step_4_options"
              :key="index"
              v-model="stepData[currentStep - 1]"
              :value="option.value"
              :id="'option-' + index"
              :label="option.label"
            />
          </div>
        </template>
        <template v-else-if="currentStep === 5">
          <div class="grid grid-cols-1 gap-4 mt-4">
            <CheckboxComponent
              v-for="(option, index) in step_5_options"
              :key="index"
              v-model="stepData[currentStep - 1]"
              :value="option.value"
              :id="'option-' + index"
              :label="option.label"
            />
          </div>
        </template>
        <template v-else-if="currentStep === 6">
          <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            <CheckboxComponent
              v-for="(option, index) in step_6_options"
              :key="index"
              v-model="stepData[currentStep - 1]"
              :value="option.value"
              :id="'option-' + index"
              :label="option.label"
            />
          </div>
        </template>
        <template v-else-if="currentStep === 7">
          <div class="grid grid-cols-1 gap-4 mt-4">
            <CheckboxComponent
              v-for="(option, index) in step_7_options"
              :key="index"
              v-model="stepData[currentStep - 1]"
              :value="option.value"
              :id="'option-' + index"
              :label="option.label"
            />
          </div>
        </template>
        <template v-else-if="currentStep === 8">
          <div class="grid grid-cols-1 gap-4 mt-4">
            <CheckboxComponent
              v-for="(option, index) in step_8_options"
              :key="index"
              v-model="stepData[currentStep - 1]"
              :value="option.value"
              :id="'option-' + index"
              :label="option.label"
            />
          </div>
        </template>
        <div class="min-h-16 mt-5">
          <div v-if="validationErrors[currentStep - 1] && validationErrors[currentStep - 1].length" class="text-size-7 text-primary-1000 font-medium">
            <ul>
              <li v-for="error in validationErrors[currentStep - 1]" :key="error">{{ error }}</li>
            </ul>
          </div>
        </div>
      </template>
    </StepComponent>
  </section>
  <PopupContactDetails v-if="contactDetailsPopup" @closePopUp="contactDetailsPopup = false" @form-data="formDataSubmitted"/>
</template>

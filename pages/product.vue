<script setup>
  import icon1 from '@/assets/img/product/icon1.svg';
  import icon2 from '@/assets/img/product/icon2.svg';
  import icon3 from '@/assets/img/product/icon3.svg';
  import icon4 from '@/assets/img/product/icon4.svg';
  import icon5 from '@/assets/img/product/icon5.svg';
  import icon6 from '@/assets/img/product/icon6.svg';

  const route = useRoute();
  const config = useRuntimeConfig();
  const { t } = useI18n();

  useSeoMeta({
    title: t('SEO.productTitle'),
    ogTitle: t('SEO.productTitle'),
    description: t('SEO.productDescription'),
    ogDescription: t('SEO.productDescription'),
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.productKeywords'),
  });

  // active plan bases data
  const activeBases = ref([
    {
      id: 'monthly',
      name: t('product.monthly'),
      active: false
    },
    {
      id: 'yearly',
      name: t('product.yearly'),
      active: true
    },
  ]);

  // toggle button data
  const isToggled = ref(true);

  // product plans data
  const plans = ref([
    {
      id: 'basic',
      name: t('product.BUSINESS'),
      shortDescription: t('product.B.IRateShopper'),
      price: 3,
      features: [
        t('product.BI'),
        t('product.rateShopperAPI'),
        t('product.pickup'),
        t('product.OTB')
      ],
      schemeFontColors: [
        '!text-primary-1000',
        '!text-gray-500',
        '!text-primary-1000',
        '!text-black',
        '!text-gray-500'
      ],
      borderColor: 'border border-black',
      backgroundColor: 'bg-gray-100',
      buttonStyle: '!bg-gray-100 !text-primary-1000 border border-primary-1000 !hover:bg-gray-100',
      hrColor: 'border-t border-primary-1000'
    },
    {
      id: 'smart',
      name: t('product.SMART'),
      shortDescription: t('businessSmartPricing'),
      price: 6,
      features: [
        t('product.BI'),
        t('product.rateShopperAPI'),
        t('product.pickup'),
        t('product.OTB'),
        t('product.smartPricing')
      ],
      schemeFontColors: [
        '!text-white',
        '!text-white',
        '!text-white',
        '!text-white',
        '!text-white'
      ],
      borderColor: 'border border-primary-1000',
      backgroundColor: 'bg-primary-1000',
      buttonStyle: 'text-white border border-white hover:bg-primary-1000',
      hrColor: 'border-t border-white'
    },
    {
      id: 'advanced',
      name: t('product.ADVANCED'),
      shortDescription: t('businessSmartPricing'),
      price: 8.5,
      features: [
        t('product.B.I_RateShopperAPI'),
        t('product.pickup') + '&' + t('product.OTB'),
        t('product.smartPricing'),
        t('product.marketInsights'),
        t('product.segmentation')
      ],
      schemeFontColors: [
        '!text-black',
        '!text-primary-1000',
        '!text-black',
        '!text-black',
        '!text-black',
      ],
      borderColor: 'border border-primary-1000',
      backgroundColor: 'bg-white',
      buttonStyle: 'bg-primary-1000 text-white',
      hrColor: 'border-t border-quarternary'
    },
    {
      id: 'master',
      name: t('product.MASTER'),
      shortDescription: t('product.allInclusive'),
      price: 12,
      features: [
        t('product.masterDescription')
      ],
      schemeFontColors: [
        '!text-primary-1000',
        '!text-white',
        '!text-primary-1000',
        '!text-white',
        '!text-white'
      ],
      borderColor: 'border border-quarternary',
      backgroundColor: 'bg-tertiary',
      hrColor: 'border-t border-primary-1000'
    }
  ]);

  // benefits data
  const benefits = ref([
    {
      title: t('product.benefit1.title'),
      description: t('product.benefit1.description'),
      icon: icon3
    },
    {
      title: t('product.benefit2.title'),
      description: t('product.benefit2.description'),
      icon: icon4
    },
    {
      title: t('product.benefit3.title'),
      description: t('product.benefit3.description'),
      icon: icon5
    },
    {
      title: t('product.benefit4.title'),
      description: t('product.benefit4.description'),
      icon: icon6
    }
  ]);

  // table data
  const tableData = ref([
    {
      feature: t('product.table.row1'),
      business: true,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row2'),
      business: true,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row3'),
      business: true,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row4'),
      business: true,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row5'),
      business: true,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row6'),
      business: false,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row7'),
      business: false,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row8'),
      business: false,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row9'),
      business: false,
      smart: true,
      advanced: true,
    },
    {
      feature: t('product.table.row10'),
      business: false,
      smart: false,
      advanced: true,
    },
    {
      feature: t('product.table.row11'),
      business: false,
      smart: false,
      advanced: true,
    }
  ])

  function handleClick(clickedBaseId) {
    activeBases.value.forEach((base) => {
      base.active = base.id === clickedBaseId;
    });
  }
  
</script>
<template>
  <!-- <section class="flex flex-col items-center justify-evenly mb-20 pt-10 xl:pt-0 gap-5 xl:gap-0">
    <h1 class="text-size-1 font-bold text-center">{{ $t('product.title') }}</h1>
    <p class="text-size-5 text-secondary font-medium !leading-8 max-w-xl text-center">{{ $t('product.subTitle') }}</p>
    <div class="bg-gray-100 border border-gray-200 rounded w-full sm:w-auto">
      <div class="flex gap-4 p-1">
        <template v-for="base in activeBases" :key="base.id">
          <ButtonComponent 
            class="min-w-0" 
            @handleClick="handleClick(base.id)"
            :class="base.active ? 'bg-primary-1000 hover:bg-primary-900 text-white' : 'bg-white hover:bg-gray-200 !text-black'"
          >
            {{ base.name }}
          </ButtonComponent>
        </template>
      </div>
    </div>
    <div class="flex justify-center items-center gap-5 flex-wrap">
      <p class="font-bold" :class="!isToggled ? 'text-primary-1000' : 'text-black'">{{ $t('product.montlyBasis') }}</p>
      <ToggleButton v-model="isToggled" />
      <p class="font-bold" :class="isToggled ? 'text-primary-1000' : 'text-black'">{{ $t('product.yearlyBasis') }}</p>
    </div>
    <div class="cards">
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        <div v-for="plan in plans" :key="plan.id" class="p-6 rounded-lg shadow-md flex flex-col h-full" style="min-height: 380px;" :class="[plan.borderColor, plan.backgroundColor]">
          <h1 class="text-size-5 font-bold mb-2" :class="plan.schemeFontColors[0]">{{ plan.name }}</h1>
          <p class="text-size-6 mb-4" :class="plan.schemeFontColors[1]">{{ plan.shortDescription }}</p>
          <p class="text-size-1 font-bold mb-4" :class="plan.schemeFontColors[2]">${{ plan.price }}<span class="text-size-5" :class="plan.schemeFontColors[3]">{{ $t('product.perRoom') }}</span>
          </p>
          <hr class="mb-4" :class="plan.hrColor">
          <h3 class="text-size-7 font-bold mb-2" :class="plan.schemeFontColors[3]">{{ $t('product.KeyFeatures') }}</h3>
          <div class="flex-grow">
            <ul class="list-none space-y-2 mb-6">
              <li v-for="feature in plan.features" :key="feature" class="flex items-center gap-2">
                <img v-if="plan.id !== 'master'" :src="plan.id === 'smart' ? icon2 : icon1" alt="icon">
                <span class="text-size-7 !leading-6" :class="plan.schemeFontColors[4]">{{ feature }}</span>
              </li>
            </ul>
          </div>
          <ButtonComponent class="w-full mt-auto" :class="plan.buttonStyle" @handle-click="$router.push(localePath({name: 'resources-schedule-demo'}))">
            {{ $t('product.bookADemo') }}
          </ButtonComponent>
        </div>
      </div>
    </div>
  </section> -->
  <section class="flex flex-col justify-evenly mb-20">
    <h1 class="text-size-1 font-bold text-center">{{ $t('product.title') }}</h1>
    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 md:gap-20">
      <CardComponent 
        v-for="benefit in benefits" 
        :key="benefit.title" 
        :card="benefit" 
      />
    </div>
  </section>
  <section class="flex flex-col items-center justify-center mb-20 gap-14">
    <h1 class="text-size-2 font-bold text-center">{{ $t('product.ourPlans') }}</h1>
    <div class="overflow-x-auto w-full">
      <table class="min-w-full bg-white">
        <thead class="text-primary-1000">
          <tr class="border-b-2 border-primary-1000">
          <th class="py-6 px-8 text-primary-1000 font-bold text-start text-size-6">{{ $t('product.table.col1') }}</th>
          <th class="product py-6 px-8 text-primary-1000 font-bold text-start text-size-6">{{ $t('product.table.col2') }}</th>
          <th class="product py-6 px-8 text-primary-1000 font-bold text-start text-size-6">{{ $t('product.table.col3') }}</th>
          <th class="product py-6 px-8 text-primary-1000 font-bold text-start text-size-6">{{ $t('product.table.col4') }}</th>
        </tr>
        </thead>
        <tbody>
          <tr v-for="(row, index) in tableData" :key="index" :class="{'odd-row': index % 2 !== 0}">
            <td class="text-size-7 py-8 px-8 font-bold">{{ row.feature }}</td>
            <td class="product py-8 px-8">
              <img v-if="row.business" src="@/assets/img/product/icon7.svg" alt="icon"/>
              <img v-else src="@/assets/img/product/icon8.svg" alt="icon">
            </td>
            <td class="product py-8 px-8">
              <img v-if="row.smart" src="@/assets/img/product/icon7.svg" alt="icon"/>
              <img v-else src="@/assets/img/product/icon8.svg" alt="icon">
            </td>
            <td class="product py-8 px-8">
              <img v-if="row.advanced" src="@/assets/img/product/icon7.svg" alt="icon"/>
              <img v-else src="@/assets/img/product/icon8.svg" alt="icon">
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </section>
</template>
<style scoped>
.odd-row{
  background: var(--Theme-Light, #F8F9FA);
  box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.05); 
}
.product
{
  text-align: center;
}
.product img
{
  margin: 0 auto;
}
</style>
 
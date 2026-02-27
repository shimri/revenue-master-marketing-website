<script setup>
import icon1 from '@/assets/img/solutions/icon1.svg';
import icon2 from '@/assets/img/solutions/icon2.svg';
import icon3 from '@/assets/img/solutions/icon3.svg';
import icon4 from '@/assets/img/solutions/icon4.svg';
import icon5 from '@/assets/img/solutions/icon5.svg';
import icon6 from '@/assets/img/solutions/icon6.svg';
import icon7 from '@/assets/img/solutions/icon7.svg';

const route = useRoute();
const config = useRuntimeConfig();
const { t } = useI18n();
const localePath = useLocalePath();

useSeoMeta({
    title: t('SEO.solutionsTitle'),
    ogTitle: t('SEO.solutionsTitle'),
    description: t('SEO.solutionsDescription'),
    ogDescription: t('SEO.solutionsDescription'),
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.solutionsKeywords'),
})

// features data
const features = ref([
    {
        title: t('solutions.feature_1.title'),
        description: t('solutions.feature_1.description'),
        icon: icon1
    },
    {
        title: t('solutions.feature_2.title'),
        description: t('solutions.feature_2.description'),
        icon: icon2
    },
    {
        title: t('solutions.feature_3.title'),
        description: t('solutions.feature_3.description'),
        icon: icon3
    },
    {
        title: t('solutions.feature_4.title'),
        description: t('solutions.feature_4.description'),
        icon: icon4
    }
]);

// benefits data
const benefits = ref([
    {
        title: t('solutions.benefit_1.title'),
        description: t('solutions.benefit_1.description'),
        icon: icon5
    },
    {
        title: t('solutions.benefit_2.title'),
        description: t('solutions.benefit_2.description'),
        icon: icon6
    },
    {
        title: t('solutions.benefit_3.title'),
        description: t('solutions.benefit_3.description'),
        icon: icon7
    }
]);

// Computed properties for reactive v-html content
const unlockYourRevenuePotential = computed(() => t('solutions.unlockYourRevenuePotential'));

</script>
<template>
    <section class="flex flex-col justify-center items-center pt-10 xl:pt-0 mb-20 md:mb-0">
        <InfoSection 
            :sectionTitle="$t('solutions.title')" 
            :subTitle="$t('solutions.subTitle')"
            :description="$t('solutions.description')"
        >
            <template #buttons>
                <ButtonComponent @handle-click="$router.push(localePath({name: 'resources-schedule-demo'}))">{{ $t('solutions.scheduleDemo') }}</ButtonComponent>
                <!-- <ButtonComponent 
                    class="border" 
                    bgColor="bg-gray-100" 
                    hoverBgColor="bg-gray-100" 
                    textColor="text-black"
                    @handle-click="$router.push(localePath({name: 'resources-hotel-revenue-calculator'}))"
                >
                    {{ $t('solutions.revenueCalculator') }}
            </ButtonComponent> -->
            </template>
            <template #image>
                <img src="@/assets/img/solutions/img1.svg" alt="image" />
            </template>
        </InfoSection>
    </section>
    <section class="flex flex-col items-center justify-center mb-20 gap-5">
        <h1 class="text-size-6 font-medium text-gray-300">{{ $t('home.companiesThatTrustUs').toUpperCase() }}</h1>
        <img src="/assets/img/home/partners.svg" alt="partners">
    </section>
    <section class="flex flex-col items-center justify-center mb-20 gap-5">
        <p class="text-size-6 font-medium text-center text-primary-1000">{{ $t('solutions.UNLEASHYOURREVENUEPOTENTIAL').toUpperCase() }}</p>
        <div class="text-size-1 font-medium max-w-3xl text-center" v-html="unlockYourRevenuePotential"/>
    </section>
    <section class="flex justify-center mb-20">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-32">
            <CardComponent 
                v-for="feature in features" 
                :key="feature.title" 
                :card="feature" 
                card-class="min-h-80"
            />
        </div>
    </section>
    <section class="flex justify-center mb-20">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            <CardComponent 
                v-for="benefit in benefits" 
                :key="benefit.title" 
                :card="benefit" 
                card-class="bg-primary-1000 rounded-3xl p-5 min-h-96"
                image-class="h-16"
                title-class="text-white"
                description-class="text-white" 
            />
        </div>
    </section>
</template>
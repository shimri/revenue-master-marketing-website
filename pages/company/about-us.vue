<script setup>
import icon1 from '@/assets/img/about_us/icon_1.svg';
import icon2 from '@/assets/img/about_us/icon_2.svg';
import icon3 from '@/assets/img/about_us/icon_3.svg';
import icon4 from '@/assets/img/about_us/icon_4.svg';
import icon5 from '@/assets/img/about_us/icon_5.svg';
import icon6 from '@/assets/img/about_us/icon_6.svg';
import icon7 from '@/assets/img/about_us/icon_7.svg';
import icon8 from '@/assets/img/about_us/icon_8.svg';

const route = useRoute();
const config = useRuntimeConfig();
const { t } = useI18n();

useSeoMeta({
    title: t('SEO.aboutUsTitle'),
    ogTitle: t('SEO.aboutUsTitle'),
    description: t('SEO.aboutUsDescription'),
    ogDescription: t('SEO.aboutUsDescription'),
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.aboutUsKeywords'),
});

const coreValues = ref([
    {
        title: t('aboutUs.coreValues1.title'),
        description: t('aboutUs.coreValues1.description'),
        icon: icon1,
    },
    {
        title: t('aboutUs.coreValues2.title'),
        description: t('aboutUs.coreValues2.description'),
        icon: icon2,
    },
    {
        title: t('aboutUs.coreValues3.title'),
        description: t('aboutUs.coreValues3.description'),
        icon: icon3,
    },
    {
        title: t('aboutUs.coreValues4.title'),
        description: t('aboutUs.coreValues4.description'),
        icon: icon4,
    },
    {
        title: t('aboutUs.coreValues5.title'),
        description: t('aboutUs.coreValues5.description'),
        icon: icon5,
    },
    {
        title: t('aboutUs.coreValues6.title'),
        description: t('aboutUs.coreValues6.description'),
        icon: icon6,
    },
    {
        title: t('aboutUs.coreValues7.title'),
        description: t('aboutUs.coreValues7.description'),
        icon: icon7,
    },
    {
        title: t('aboutUs.coreValues8.title'),
        description: t('aboutUs.coreValues8.description'),
        icon: icon8,
    }
])

// Computed properties for reactive v-html content
const revolutionHorizon = computed(() => t('aboutUs.revolutionHorizon'));
const whyChooseUs = computed(() => t('aboutUs.whyChooseUs'));

</script>

<template>
    <section class="flex flex-col justify-center items-center pt-10 xl:pt-0 mb-20 md:mb-0">
        <InfoSection 
            :sectionTitle="$t('aboutUs.title')" 
            :subTitle="$t('aboutUs.subTitle')"
            :description="$t('aboutUs.description')"
        >
            <template #image>
                <img src="@/assets/img/about_us/img_1.svg" alt="image" />
            </template>
        </InfoSection>
    </section>
    <section class="flex flex-col justify-center items-center bg-tertiary mb-20 p-12" style="min-height: 550px;">
        <div class="mb-16">
            <h1 class="text-size-6 font-medium text-center text-primary-1000 mb-10">{{$t('aboutUs.brandPrimise').toUpperCase()}}</h1>
            <div class="text-size-1 font-medium text-center text-white" v-html="revolutionHorizon" />
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10">
            <p class="text-size-6 font-medium text-white max-w-xl">{{ $t('aboutUs.keyDescription1') }}</p>
            <p class="text-size-6 font-medium text-white max-w-xl">{{ $t('aboutUs.keyDescription2') }}</p>
        </div>
    </section>
    <section class="flex flex-col justify-center items-center mb-20">
        <h1 class="text-size-6 font-medium text-center text-primary-1000 mb-10">{{ $t('aboutUs.coreValues') }}</h1>
        <div class="text-size-1 font-medium text-center" v-html="whyChooseUs" />
    </section>
    <section class="flex justify-center mb-20">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-32">
        <CardComponent 
            v-for="coreValue in coreValues" 
            :key="coreValue.title" 
            :card="coreValue" 
        />
        </div>
    </section>
</template>

<style scoped></style>
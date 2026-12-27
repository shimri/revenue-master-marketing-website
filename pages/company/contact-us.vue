<script setup>
import icon1 from '@/assets/img/contact_us/icon_1.svg';
import icon2 from '@/assets/img/contact_us/icon_2.svg';
import icon3 from '@/assets/img/contact_us/icon_3.svg';
import icon4 from '@/assets/img/contact_us/icon_4.svg';

import linkedinIcon from '@/assets/img/socials/linkedin.svg';
import twitterIcon from '@/assets/img/socials/twitter.svg';
import instagramIcon from '@/assets/img/socials/instagram.svg';
import facebookIcon from '@/assets/img/socials/facebook.svg';
import youtubeIcon from '@/assets/img/socials/youtube.svg';
import tiktokIcon from '@/assets/img/socials/tiktok.svg';

const route = useRoute();
const config = useRuntimeConfig();
const { t } = useI18n();

// Set up meta tags for SEO
useSeoMeta({
    title: t('SEO.contactUsTitle'),
    ogTitle: t('SEO.contactUsTitle'),
    description: t('SEO.contactUsDescription'),
    ogDescription: t('SEO.contactUsDescription'),
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.contactUsKeywords'),
});

// Contact us data
const contactUs = ref([
    {
        title: t('contactUs.contactUs1.title'),
        description: t('contactUs.contactUs1.description'),
        icon: icon1,
        buttonLabel: t('contactUs.contactUs1.buttonLabel'),
        href: "mailto:" + config.public.mailtoEmail
    },
    {
        title: t('contactUs.contactUs2.title'),
        description: t('contactUs.contactUs2.description'),
        icon: icon2,
        buttonLabel: t('contactUs.contactUs2.buttonLabel'),
        href: "mailto:" + config.public.mailtoEmail
    },
    {
        title: t('contactUs.contactUs3.title'),
        description: t('contactUs.contactUs3.description'),
        icon: icon3,
        buttonLabel: t('contactUs.contactUs3.buttonLabel'),
        href: "mailto:" + config.public.mailtoEmail
    },
    {
        title: t('contactUs.contactUs4.title'),
        description: t('contactUs.contactUs4.description'),
        icon: icon4,
        buttonLabel: t('contactUs.contactUs4.buttonLabel'),
        href: config.public.addressUrl
    },
]);

// Computed properties for reactive v-html content
const followUs = computed(() => t('contactUs.followUs'));
const interestedCareerRevenueMaster = computed(() => t('contactUs.interestedCareerRevenueMaster'));

// Map to link social media names to imported icons
const socialIcons = {
    linkedin: linkedinIcon,
    twitter: twitterIcon,
    instagram: instagramIcon,
    facebook: facebookIcon,
    youtube: youtubeIcon,
    tiktok: tiktokIcon,
};

// Social links using environment variables
const socialLinks = ref([
  { name: 'LinkedIn', href: config.public.linkedinUrl },
  { name: 'Twitter', href: config.public.twitterUrl },
  { name: 'Instagram', href: config.public.instagramUrl },
  { name: 'Facebook', href: config.public.facebookUrl },
  { name: 'YouTube', href: config.public.youtubeUrl },
  { name: 'TikTok', href: config.public.tiktokUrl },
]);

// Only include defined social links
const filteredSocialLinks = computed(() => socialLinks.value.filter(link => link.href));
</script>

<template>
    <section class="flex flex-col items-center justify-evenly mb-20 xl:mb-0 pt-10 xl:pt-0 gap-5 xl:gap-0">
        <h1 class="text-size-1 text-center font-bold">
            {{ $t('contactUs.connectRevenueMaster') }}
        </h1>
        <p class="text-size-5 text-secondary font-medium !leading-6 lg:!leading-8 max-w-xl text-center">
            {{ $t('contactUs.description') }}
        </p>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            <CardComponent
                v-for="(contact, index) in contactUs"
                :key="index"
                :card="contact"
                class="card p-8"
                :buttons="true"
            >
                <template #buttons>
                    <div class="flex justify-center">
                        <a
                            :href="contact.href"
                            target="_blank"
                            rel="noopener noreferrer"
                            class="bg-white hover:bg-primary text-primary-1000 py-3 lg:py-2 px-4 rounded-lg min-w-44 w-full sm:w-auto text-sm leading-[18px] font-semibold lg:font-normal lg:leading-5 border border-primary-1000 text-center"
                        >{{ contact.buttonLabel }}</a>
                    </div>
                </template>
            </CardComponent>
        </div>
    </section>
    <section class="flex flex-col items-center justify-center mb-20 gap-5">
        <h1 class="text-size-6 font-medium text-center text-primary-1000"> {{ $t('contactUs.connectWithUs') }}</h1>
        <h1 class="text-size-1 font-medium mb-12" v-html="followUs"/>

        <!-- Social Links Section -->
        <div class="flex space-x-4">
            <a 
                v-for="(social, index) in filteredSocialLinks" 
                :key="index" 
                :href="social.href" 
                target="_blank" 
                rel="noopener noreferrer"
                class="social-icon"
            >
                <img :src="socialIcons[social.name.toLowerCase()]" :alt="social.name" class="w-20 h-20 mx-5" />
            </a>
        </div>
    </section>
    <section class="bg-primary-1000 mb-20 rounded-3xl">
       <PromoBanner/>
    </section>
</template>

<style scoped>
    .social-icon img {
        transition: transform 0.2s;
    }
    .social-icon:hover img {
        transform: scale(1.1);
    }
</style>

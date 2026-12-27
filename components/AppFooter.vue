<script setup>
import { ref, computed, onMounted } from 'vue'; 
import { useI18n } from 'vue-i18n';
import { useRuntimeConfig } from '#app'; // For accessing environment variables
import axios from 'axios';

const { t } = useI18n();
const { open: openCookieNotice } = useCookieNotice();
const config = useRuntimeConfig(); 
const currentYear = new Date().getFullYear();
const email = ref('');
const staticPages = ref([]); // To store fetched static pages

// Footer items with conditionally loaded social links
const footerItems = computed(() => {
    const socialLinks = [];

    // Check environment variables and add social links accordingly
    if (config.public.linkedinUrl) {
        socialLinks.push({ title: 'LinkedIn', href: config.public.linkedinUrl });
    }
    if (config.public.twitterUrl) {
        socialLinks.push({ title: 'Twitter', href: config.public.twitterUrl });
    }
    if (config.public.instagramUrl) {
        socialLinks.push({ title: 'Instagram', href: config.public.instagramUrl });
    }
    if (config.public.facebookUrl) {
        socialLinks.push({ title: 'Facebook', href: config.public.facebookUrl });
    }
    if (config.public.youtubeUrl) {
        socialLinks.push({ title: 'YouTube', href: config.public.youtubeUrl });
    }

    return [
        { id: 0, primaryItem: t('company'), 
            subItems: [
                { title: t('aboutUsTitle'), routeName: { name: 'company-about-us' } },
                { title: t('contactUsPage'), routeName: { name: 'company-contact-us' } },
            ]
        },
        { id: 1, primaryItem: t('resources'),
            subItems: [
                { title: t('blog'), routeName: { name: 'resources-blog' } },
                { title: t('demo'), routeName: { name: 'resources-schedule-demo' } },
            ]
        },
        { id: 2, primaryItem: t('followUs'), subItems: socialLinks }
    ];
});

// Fetch static pages from Contentful
const fetchStaticPages = async () => {
    try {
        const { locale } = useI18n(); // Dynamically get the current locale
        const spaceId = config.public.contentfulSpaceId;
        const accessToken = config.public.contentfulAccessToken;

        // Normalize the locale to match Contentful-supported locales
        const normalizeLocale = (userLocale) => {
            return userLocale.startsWith('en') ? 'en' : userLocale.startsWith('pt') ? 'en' : 'en'; // Fallback to 'en'
        };

        // Get the normalized locale
        const currentLocale = normalizeLocale(locale.value);

        // Use the current locale dynamically in the API call
        const url = `https://cdn.contentful.com/spaces/${spaceId}/entries?access_token=${accessToken}&content_type=staticPage&order=-sys.createdAt&locale=${currentLocale}`;

        const response = await axios.get(url);
        const items = response.data.items.map(item => ({
            title: item.fields.title,
            id: item.sys.id, // Fetch the ID instead of slug
        }));

        staticPages.value = items; // Store the fetched static pages
    } catch (error) {
        console.error('Error fetching static pages:', error);
    }
};

// Fetch the static pages when the component is mounted
onMounted(fetchStaticPages);

// Generate static items for the footer
const staticItems = computed(() => {
    return staticPages.value.map(page => ({
        title: page.title,
        routeName: { name: 'static-page-id', params: { id: page.id } } // Use ID for navigation
    }));
});

const redirectToMailChimp = () => {
    const mailchimpUrl = config.public.urlMailchimp;
    const fullUrl = `${mailchimpUrl}?EMAIL=${encodeURIComponent(email.value)}`;
    window.open(fullUrl, '_blank');
};
</script>

<template>
    <footer class="bg-tertiary">
        <div class="container mx-auto py-8 px-4 min-[360px]:px-6 md:px-4">
            <div class="flex flex-wrap justify-between gap-8 md:gap-0">
                <!-- Footer content remains the same -->
                <div class="flex flex-col items-center sm:items-start w-full md:w-1/2 gap-8">
                    <div>
                        <img class="h-6 w-auto" src="/assets/img/white.svg" alt="Logo"/>
                        <p class="text-gray-300 text-xs sm:text-sm md:text-base md:mt-8">{{ $t('unleashYourRevenuePotencial') }}</p>
                    </div>
                </div>
                <div class="w-full md:w-1/2 text-center sm:text-start">
                    <!-- Newsletter form remains unchanged -->
                    <div class="w-full">
                        <h4 class="text-white text-start font-bold mb-3">{{$t('subscribeToOurNewsletter')}}</h4>
                        <form class="relative flex items-center" @submit.prevent="redirectToMailChimp">
                            <input 
                                type="email" 
                                v-model="email"
                                placeholder="Insert your Email" 
                                class="w-full p-2 rounded focus:outline-none pr-28 sm:pr-48"
                                required
                            >
                            <button type="submit" class="bg-primary-1000 hover:bg-primary-900 text-white px-5 rounded-md sm:rounded-lg sm:min-w-44 text-size-7 absolute right-1 sm:right-2 h-8 sm:h-7">
                                {{ $t('submit') }}
                            </button>
                        </form>
                    </div> 
                    <div class="flex flex-wrap justify-between mt-8">
                        <template v-for="(item, index) in footerItems" :key="item.primaryItem">
                            <div :class="['w-full sm:w-auto', index !== footerItems.length - 1 ? 'mb-8' : 'mb-0']">
                                <ul class="flex flex-col gap-6">
                                    <h4 class="text-white font-bold">{{ item.primaryItem }}</h4>
                                    <li v-for="subItem in item.subItems" :key="subItem.title" class="text-sm md:text-base">
                                        <template v-if="item.id !== 2">
                                            <NuxtLink :to="localePath(subItem.routeName)" class="text-gray-300">{{ subItem.title }}</NuxtLink>
                                        </template>
                                        <template v-else>
                                            <a :href="subItem.href" target="_blank" class="text-gray-300">{{ subItem.title }}</a>
                                        </template>
                                    </li>
                                </ul>
                            </div>
                        </template>
                    </div>
                </div>
            </div>
            <div class="flex flex-wrap justify-center lg:justify-between mt-8 border-t border-primary-1000 pt-4 gap-5">
                <ul class="flex justify-center space-x-4 flex-wrap">
                    <li v-for="item in staticItems" :key="item.title">
                        <NuxtLink :to="`/static/${item.routeName.params.id}`" class="text-xs sm:text-sm md:text-base text-white font-bold">
                            {{ item.title }}
                        </NuxtLink>
                    </li>
                    <li>
                        <button type="button" class="text-xs sm:text-sm md:text-base text-white font-bold" @click="openCookieNotice">
                            {{ $t('cookieNotice.settings') }}
                        </button>
                    </li>
                </ul>
                <p class="text-gray-300 text-xs sm:text-sm md:text-base self-center">{{$t('allRightsReserved', { year: currentYear })}}</p>
            </div>
        </div>
    </footer>
</template>

<style scoped>
    .active-item {
        color: var(--primary-color);
        font-weight: bold;
    }
</style>

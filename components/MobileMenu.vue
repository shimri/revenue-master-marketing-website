<script setup>
const { t } = useI18n();
const global = useGlobalStore();
const localePath = useLocalePath();
const config = useRuntimeConfig();
const { locales } = useI18n();
const switchLocalePath = useSwitchLocalePath();
const router = useRouter();
const currentYear = new Date().getFullYear();

const availableLocales = computed(() => locales.value);

const menuItems = [
    { title: t('solutionsName'), routeName: {name: 'solutions'} },
    { title: t('productName'), routeName: {name: 'product'} },
    { title: t('company'), 
        subItems: [
            { title: t('aboutUsTitle'), routeName: {name: 'company-about-us'} },
            { title: t('contactUsPage'), routeName: {name: 'company-contact-us'} },
        ] 
    },
    { title: t('resources'), 
        subItems: [
            { title: t('blog'), routeName: {name: 'resources-blog'} },
            { title: t('scheduleADemo'), routeName: {name: 'resources-schedule-demo'} }
        ] 
    }
];
const activeItem = ref(null);

function isSubMenuOpen(item) {
    activeItem.value = item;
}

function handleNavigation(routeName) {
    activeItem.value = null;
    router.push(localePath(routeName));
    global.toggleMobileMenu();
}

const toggleBodyOverflow = (isPopupActive) => {
    if (isPopupActive) {
        document.body.classList.add('overflow-hidden');
    } else {
        document.body.classList.remove('overflow-hidden');
    }
};

watch(() => global.isMobileMenuOpen, (newVal) => {
    toggleBodyOverflow(newVal);
    if (!newVal) activeItem.value = null;
});

const changeLocale = (locale) => {
    global.locale = locale; // Update the locale in the global store
    window.location.href = switchLocalePath(locale); // Redirect to the new locale
};

</script>

<template>
    <div id="menu" :inert="!global.isMobileMenuOpen" :aria-hidden="!global.isMobileMenuOpen" @keydown.esc="global.isMobileMenuOpen = false" class="bg-primary-1000 w-full flex flex-col justify-between fixed top-0 bottom-0 z-20" :class="{'active': global.isMobileMenuOpen}">
        <div class="h-20">
            <div class="flex flex-wrap items-center justify-between mx-auto py-4 px-4 min-[360px]:px-6 md:px-4 h-full">
                <NuxtLink :to="localePath({name: 'index'})" class="flex items-center cursor-pointer" @click.prevent="handleNavigation({name: 'index'})">
                    <img class="block h-8 w-auto" src="/assets/img/logo_white.svg" alt="Revenue Master">
                </NuxtLink>
                <button aria-label="Close menu" v-if="!activeItem" @click="global.toggleMobileMenu" type="button" class="inline-flex items-center justify-center p-2 w-10 h-10 rounded-md text-white border-white border-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                        <path fill-rule="evenodd" d="M5.47 5.47a.75.75 0 0 1 1.06 0L12 10.94l5.47-5.47a.75.75 0 1 1 1.06 1.06L13.06 12l5.47 5.47a.75.75 0 1 1-1.06 1.06L12 13.06l-5.47 5.47a.75.75 0 0 1-1.06-1.06L10.94 12 5.47 6.53a.75.75 0 0 1 0-1.06Z" clip-rule="evenodd" />
                    </svg>
                </button>
                <button aria-label="Back to main menu" v-else @click="activeItem = null" type="button" class="inline-flex items-center justify-center p-2 w-10 h-10 rounded-md text-white border-white border-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="size-6">
                        <path fill-rule="evenodd" d="M7.72 12.53a.75.75 0 0 1 0-1.06l7.5-7.5a.75.75 0 1 1 1.06 1.06L9.31 12l6.97 6.97a.75.75 0 1 1-1.06 1.06l-7.5-7.5Z" clip-rule="evenodd" />
                    </svg>
                </button>
            </div>
        </div>
        <!-- Content -->
        <div id="options" class="flex flex-col items-center text-white gap-10">
            <template v-if="!activeItem" v-for="item in menuItems" :key="item.title">
                <NuxtLink :to="localePath(item.routeName)" v-if="item.routeName" class="text-xl font-bold cursor-pointer" @click.prevent="handleNavigation(item.routeName)">
                    {{ item.title }}
                </NuxtLink>
                <button v-else type="button" class="flex relative items-center justify-center w-40 cursor-pointer" @click="isSubMenuOpen(item)">
                    <h2 class="text-xl font-bold cursor-pointer">
                        {{ item.title }}
                    </h2>
                    <svg class="absolute w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg" style="right: -0.5rem;">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"></path>
                    </svg>
                </button>
            </template>
            <template v-else>
                <NuxtLink :to="localePath(subItem.routeName)" v-for="subItem in activeItem.subItems" class="text-xl font-bold cursor-pointer" @click.prevent="handleNavigation(subItem.routeName)" :key="subItem.title">
                    {{ subItem.title }}
                </NuxtLink>
            </template>
        </div>
        <div class="flex flex-col items-center gap-4 px-4 min-[360px]:px-6 py-6">
            <DemoHotelButton colors="bg-white hover:bg-gray-100 text-primary-1000" />
            <ButtonComponent bg-color="bg-white" text-color="text-primary-1000" hover-bg-color="hover:bg-gray-100" @handle-click="handleNavigation({ name: 'resources-schedule-demo' })">{{ t('home.scheduleDemo') }}</ButtonComponent>
            <a :href="config.public.urlApp" class="text-white underline">{{ t('login') }}</a>
        </div>
        <!-- Footer -->
        <footer class="flex flex-col text-center p-4 text-quarternary text-xs">
            <!-- <div v-for="locale in availableLocales" :key="locale.code">
                <button @click="changeLocale(locale.code)" class="text-xl text-white">
                    {{ locale.code === 'en' ? t('english') : t('portuguese') }}
                </button>
            </div> -->
            <span class="mt-2">{{ t('allRightsReserved', { year: currentYear }) }}</span>
        </footer>
    </div>
</template>

<style scoped>
#menu {
    transform: translateX(-100%);
    transition: 500ms;
}
#menu.active {
    transform: translateX(0);
}
</style>

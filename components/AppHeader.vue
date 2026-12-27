<script setup>
import { ref, computed, onMounted, onUnmounted } from 'vue';

const global = useGlobalStore();
const { t, locale, availableLocales } = useI18n(); // Get the current locale and available locales
const localePath = useLocalePath();
const switchLocalePath = useSwitchLocalePath();
const route = useRoute();
const config = useRuntimeConfig(); // Access runtime config to get environment variables

const getParentRouteName = computed(() => route.path.replace(/^\/(en|pt)(?=\/|$)/, '').split('/')[1]);
const isScrolled = ref(false); // To track the scroll state
const isLanguageDropdownOpen = ref(false);

const handleScroll = () => {
  isScrolled.value = window.scrollY > 0;
};

onMounted(() => {
  window.addEventListener('scroll', handleScroll);
});

onUnmounted(() => {
  window.removeEventListener('scroll', handleScroll);
});

const headerItems = computed(() => [
  { id: 'solutions', title: t('solutionsName'), routeName: { name: 'solutions' } },
  { id: 'product', title: t('productName'), routeName: { name: 'product' } },
  {
    id: 'company', title: t('company'), 
    subItems: [
      { title: t('aboutUsTitle'), routeName: {name: 'company-about-us'}, description: t('aboutUsDescription') },
      { title: t('contactUsPage'), routeName: {name: 'company-contact-us'}, description: t('contactUsDescription') }
    ]
  },
  {
    id: 'resources', title: t('resources'), 
    subItems: [
      { title: t('blog'), routeName: {name: 'resources-blog'}, description: t('blogDescription') },
      { title: t('scheduleDemo'), routeName: {name: 'resources-schedule-demo'}, description: t('scheduleDemoDescription') },
    ]
  }
]);

const toggleDropdown = (id) => {
  global.currentMenuItem = id;
  document.addEventListener('mousemove', handleDropdown);
};

const closeDropdown = () => {
  global.currentMenuItem = null;
};

const handleDropdown = (event) => {
  if(event.target.classList.contains('modal-sub-item')) {
    closeDropdown();
    document.removeEventListener('mousemove', handleDropdown);
  }
};

onUnmounted(() => {
  document.removeEventListener('mousemove', handleDropdown);
});

// Language Dropdown Logic
const toggleLanguageDropdown = () => {
  isLanguageDropdownOpen.value = !isLanguageDropdownOpen.value;
};

const changeLocale = (locale) => {
  // Update the locale and close the dropdown
  global.locale = locale; // Assuming you're managing locale in your global store
  window.location.href = switchLocalePath(locale);
  isLanguageDropdownOpen.value = false; // Close the dropdown after selecting a language
};
</script>

<template>
  <nav :class="['h-20 fixed w-full z-10 top-0 start-0 transition-all bg-white', isScrolled ? 'shadow-lg' : '']" @mouseleave="closeDropdown" @keydown.esc="closeDropdown">
    <div class="container flex flex-wrap items-center justify-between mx-auto py-4 px-4 min-[360px]:px-6 md:px-4 h-full">
      <div class="flex flex-1 items-center justify-start">
        <div class="flex items-center">
          <NuxtLink :to="localePath({name: 'index'})" exact>
            <img class="block h-4 min-[360px]:h-5 sm:h-8 w-auto" src="/assets/img/logo.svg" alt="Revenue Master">
          </NuxtLink>
        </div>
        <div class="hidden sm:ml-6 lg:flex space-x-8">
          <template v-for="item in headerItems" :key="item.id">
            <div @mouseover="toggleDropdown(item.id)">
              <NuxtLink 
                v-if="!item.subItems" 
                class="text-tertiary" 
                :to="localePath(item.routeName)" 
                :exact-active-class="item.id !== 'company' && item.id !== 'resources' ? 'active-item' : ''"
              >
                {{ item.title }}
              </NuxtLink>
              <div v-else class="inline-block text-tertiary cursor-pointer">
                <button type="button" :aria-expanded="item.id === global.currentMenuItem" :aria-controls="`submenu-${item.id}`" :class="{'active-item': item.id === getParentRouteName }" class="focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary-1000" @click="toggleDropdown(item.id)">{{ item.title }}</button>
                <Transition name="slide-fade">
                  <div :id="`submenu-${item.id}`" class="modal-sub-item" v-show="item.id === global.currentMenuItem">
                    <div class="p-20">
                      <div class="container">
                        <div class="grid grid-cols-3 gap-5">
                          <NavbarInfoCard 
                            v-for="subItem in item.subItems" 
                            :key="subItem.title"
                            :title="subItem.title"
                            :description="subItem.description"
                            :routeName="subItem.routeName"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </Transition>
              </div>
            </div>
          </template>
          
          <!-- Language Dropdown -->
          <!--<div class="relative inline-block text-left">
            <button 
              @click="toggleLanguageDropdown" 
              type="button" 
              class="inline-flex justify-between items-center w-full rounded-md bg-transparent text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none"
            >
              <img src="@/assets/img/navbar/language.svg" alt="Language" class="mr-2 w-5 h-5" />
              <span>
                {{ locale === 'en' ? 'Eng' : 'Por' }}
              </span>
              <svg class="-mr-1 ml-2 h-5 w-5 text-black" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 20 20" aria-hidden="true">
                <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M7 10l5 5 5-5H7z"/>
              </svg>
            </button>
            <div class="dropdown-menu" v-show="isLanguageDropdownOpen" style="position: absolute; z-index: 20;">
              <div class="bg-white rounded-md shadow-lg z-10">
                <div class="py-1" role="none">
                  <template v-for="locale in availableLocales" :key="locale">
                    <NuxtLink 
                      :to="switchLocalePath(locale)" 
                      class="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                      @click="changeLocale(locale)"
                    >
                      {{ locale === 'en' ? $t("english") : (locale === 'pt' ? $t("portuguese") : locale) }}
                    </NuxtLink>
                  </template>
                </div>
              </div>
            </div>
          </div>-->
        </div>
      </div>
      <div class="hidden lg:flex items-center justify-end">
        <div class="hidden sm:flex items-center space-x-8">
          <a class="text-tertiary" :href="config.public.urlApp" target="_blank">{{ t('login') }}</a>
          <ButtonComponent @handle-click="$router.push(localePath({name: 'resources-schedule-demo'}))">
            {{ t('scheduleADemo') }}
          </ButtonComponent>
        </div>
      </div>
      <NuxtLink :to="localePath({ name: 'resources-schedule-demo' })" class="lg:hidden rounded-lg bg-primary-1000 text-white px-3 py-2 text-xs font-semibold mr-2">{{ t('home.scheduleDemo') }}</NuxtLink>
      <button aria-label="Open menu" aria-controls="menu" :aria-expanded="global.isMobileMenuOpen" @click="global.toggleMobileMenu" type="button" class="inline-flex lg:hidden items-center justify-center p-2 w-10 h-10 rounded-md text-gray-500 border-gray-300 border-2">
        <svg class="w-5 h-5" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 17 14">
          <path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M1 1h15M1 7h15M1 13h15"/>
        </svg>
      </button>
    </div>
  </nav>
  <MobileMenu />
</template>

<style scoped>
.active-item {
  color: var(--primary-color);
}
.slide-fade-enter-active {
  transition: opacity 0.3s ease;
}
.slide-fade-enter-from, .slide-fade-leave-to {
  opacity: 0;
}
.modal-sub-item {
  position: absolute;
  top: 100%;
  left: 0;
  z-index: 20;
}

.modal-sub-item>div {
  background-color: white;
}
#background + nav .modal-sub-item>div {
  background-color: #f5f5f5;
}
</style>

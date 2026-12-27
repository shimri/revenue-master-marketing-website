<script setup>
const eventDetail = ref(null);
const router = useRouter();
const {t} = useI18n();
const config = useRuntimeConfig();
const route = useRoute();
const localePath = useLocalePath();

// Initial placeholder meta tags
useSeoMeta({
    title: null,
    ogTitle: null,
    description: null,
    ogDescription: null,
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.blogDetailKeywords'),
});

const updateSeoMeta = () => {
    useSeoMeta({
        title: eventDetail.value && eventDetail.value.title ? eventDetail.value.title : null,
        ogTitle: eventDetail.value && eventDetail.value.title ? eventDetail.value.title : null,
        description: eventDetail.value && eventDetail.value.description ? eventDetail.value.description : null,
        ogDescription: eventDetail.value && eventDetail.value.description ? eventDetail.value.description : null,
        ogUrl: config.public.urlWebsite + route.path,
        keywords: t('SEO.blogDetailKeywords'),
    });
};

onMounted(() => {
    eventDetail.value = JSON.parse(localStorage.getItem('event'));
    if (eventDetail.value === null) {
        router.push(localePath({ name: 'resources-events' }));
    } else {
        updateSeoMeta();
    }
});

onUnmounted(() => {
    localStorage.removeItem('event');
});

watch(eventDetail, (newValue) => {
    if (newValue) {
        updateSeoMeta();
    }
});

// Computed properties for reactive v-html content
const reserveYourSpotToday = computed(() => t('eventDetail.reserveYourSpotToday'));

</script>

<template>
    <section class="flex flex-col items-center justify-start md:justify-center mb-10 lg:mb-0 gap-5 pt-10 sm:pt-0">
        <div v-if="eventDetail" class="grid grid-cols-1 md:grid-cols-2">
            <div class="flex flex-col gap-5 pb-8 md:pb-0">
                <h1 class="text-size-1 font-bold">{{ eventDetail.title }}</h1>
                <p class="text-size-6 font-medium text-secondary">{{ eventDetail.description }}</p>
                <hr class="border-primary-1000 border">
                <p class="text-size-6 font-bold text-primary-1000">{{ eventDetail.date }}</p>
                <p class="text-size-6 font-medium text-primary-1000">{{ eventDetail.hour }}</p>
            </div>
            <div class="flex justify-center">
                <img class="h-3/4" src="@/assets/img/events/img_1.png" alt="img">
            </div>
        </div>
    </section>
    <template v-if="eventDetail">
        <section class="mb-10 lg:mb-20 lg:min-h-[47rem]">
            <div class="bg-primary-1000 relative lg:min-h-[35rem]">
                <div class="flex flex-col gap-5 p-5 lg:p-20">
                    <h1 class="text-white text-size-1 font-semibold">{{ $t('eventDetail.theDetails') }}</h1>
                    <p class="text-size-6 font-medium text-white max-w-[40rem]">{{ eventDetail.details }}</p>
                </div>
                <div class="hidden lg:block cover absolute bottom-[-12rem] p-20 left-20 right-20">
                    <div class="flex flex-col items-center gap-10">
                        <h3 class="text-size-4 font-semibold">{{ $t('eventDetail.weWillCover') }}</h3>
                        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
                            <div v-for="eventTopic in eventDetail.eventTopics" :key="eventTopic.title" class="flex flex-col items-center justify-between gap-5">
                                <img :src="eventTopic.icon" alt="icon">
                                <p class="text-size-6 font-medium text-center">{{ eventTopic.title }}</p>
                            </div>
                        </div>
                        <div class="text-center bg-primary-1000 px-3 py-2 rounded-lg">
                            <a class="text-white text-size-7" href="https://revenuedev.pt/sign-up" target="_blank">{{ $t('eventDetail.signUp') }}</a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
        <section class="lg:hidden flex flex-col items-center gap-10 mb-10 lg:mb-20">
            <h3 class="text-size-4 font-semibold">{{ $t('eventDetail.weWillCover') }}</h3>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
                <div v-for="eventTopic in eventDetail.eventTopics" :key="eventTopic.title" class="flex flex-col items-center justify-between gap-5">
                    <img :src="eventTopic.icon" alt="icon">
                    <p class="text-size-6 font-medium text-center">{{ eventTopic.title }}</p>
                </div>
            </div>
            <div class="text-center bg-primary-1000 px-3 py-2 rounded-lg w-full">
                <a class="text-white text-size-7" href="https://revenuedev.pt/sign-up" target="_blank">{{ $t('eventDetail.signUp') }}</a>
            </div>
        </section>
        <section class="mb-10 lg:mb-20">
            <h1 class="text-size-1 font-bold text-primary-1000 text-center sm:text-start">{{ $t('eventDetail.speakers') }}</h1>
            <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 mt-10">
                <div v-for="speaker in eventDetail.speakers" :key="speaker.name" class="flex flex-col items-center sm:items-start">
                    <div class="speaker-card">
                        <img :src="speaker.image" alt="speaker">
                        <div class="flex flex-col items-center gap-2 mt-4 md:mt-8">
                            <p class="text-size-6 font-bold">{{ speaker.name }}</p>
                            <p class="text-size-6 font-semibold text-secondary">{{ speaker.title }}</p>
                            <p class="text-size-7 font-semibold text-primary-1000">{{ speaker.company }}</p>
                        </div>

                    </div>
                </div>
            </div>
        </section>
        <section class="mb-10 lg:mb-20">
            <InfoSection :customLayout="true">
                <template #custom_layout>
                    <div class="order-2 md:order-none flex flex-col items-center justify-center">
                        <img src="@/assets/img/contact_us/img_2.svg" alt="image">
                        <div class="md:hidden bg-primary-1000 px-3 py-2 rounded-lg mt-10 w-full text-center">
                            <a class="text-white text-size-7" href="https://revenuedev.pt/sign-up" target="_blank">{{ $t('eventDetail.signIn') }}</a>
                        </div>
                    </div>
                    <div class="order-1 md:order-none flex flex-col justify-center gap-5">
                        <div class="text-size-1 font-medium text-center md:text-start" v-html="reserveYourSpotToday"></div>
                        <hr class="border-primary-1000 border">
                        <p class="text-size-5 font-medium text-secondary text-center md:text-start !leading-6 lg:!leading-8 max-w-xl">{{ $t('eventDetail.secureYourSpotThroughTheRevenue MasterWebsite') }}</p>
                        <div class="hidden md:block bg-primary-1000 px-3 py-2 rounded-lg self-start">
                            <a class="text-white text-size-7" href="https://revenuedev.pt/sign-up" target="_blank">{{ $t('eventDetail.signIn') }}</a>
                        </div>
                    </div>
                </template>
            </InfoSection>
    </section>
    </template>
</template>

<style scoped>
.cover{
    border-radius: 35px;
    background: var(--Gray-White, #FFF);
    box-shadow: 0px 4px 20px 0px rgba(0, 0, 0, 0.05);
}
</style>
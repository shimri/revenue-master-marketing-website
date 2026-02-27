<script setup>
const route = useRoute();
const router = useRouter();
const { t } = useI18n();
const localePath = useLocalePath();
const config = useRuntimeConfig();

useSeoMeta({
    title: t('SEO.careerTitle'),
    ogTitle: t('SEO.careerTitle'),
    description: t('SEO.careerDescription'),
    ogDescription: t('SEO.careerDescription'),
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.careerKeywords'),
});

const openPositions = ref([
    {
        type: t('career.openPosition_1.type'),
        title: t('career.openPosition_1.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_1.slug')
    },
    {
        type: t('career.openPosition_2.type'),
        title: t('career.openPosition_2.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_2.slug')
    },
    {
        type: t('career.openPosition_3.type'),
        title: t('career.openPosition_3.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_3.slug')
    },
    {
        type: t('career.openPosition_4.type'),
        title: t('career.openPosition_4.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_4.slug')
    },
    {
        type: t('career.openPosition_5.type'),
        title: t('career.openPosition_5.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_5.slug')
    },
    {
        type: t('career.openPosition_6.type'),
        title: t('career.openPosition_6.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_6.slug')
    },
    {
        type: t('career.openPosition_7.type'),
        title: t('career.openPosition_7.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_7.slug')
    },
    {
        type: t('career.openPosition_8.type'),
        title: t('career.openPosition_8.title'),
        description: t('career.openPosition_1.description'),
        location: t('career.openPosition_1.location'),
        area: {
            type: t('career.openPosition_1.type'),
            description: t('career.openPosition_1.area.description'),
        },
        responsibilities: [
            t('career.openPosition_1.responsibilities_1'),
            t('career.openPosition_1.responsibilities_2'),
            t('career.openPosition_1.responsibilities_3'),
            t('career.openPosition_1.responsibilities_4'),
            t('career.openPosition_1.responsibilities_5')
        ],
        requirements: [
            t('career.openPosition_1.requirements_1'),
            t('career.openPosition_1.requirements_2'),
            t('career.openPosition_1.requirements_3'),
            t('career.openPosition_1.requirements_4'),
            t('career.openPosition_1.requirements_5')
        ],
        benefits: [
            t('career.openPosition_1.benefits_1'),
            t('career.openPosition_1.benefits_2'),
            t('career.openPosition_1.benefits_3'),
            t('career.openPosition_1.benefits_4'),
            t('career.openPosition_1.benefits_5')
        ],
        slug: t('career.openPosition_8.slug')
    },
]);

const locationDropdown = ref(null);
const departmentDropdown = ref(null);

function navigationToSlugPage(data) {
    router.push(localePath({ name: 'company-career-slug', params: { slug: data.slug } }));
    localStorage.setItem('openPosition', JSON.stringify(data));
}

</script>

<template>
    <section class="flex flex-col justify-center items-center pt-10 xl:pt-0 mb-20 md:mb-0">
        <InfoSection 
            :sectionTitle="$t('career.title')" 
            :subTitle="$t('career.subTitle')"
            :description="$t('career.description')"
        >
            <template #image>
                <img src="@/assets/img/career/img_1.svg" alt="image" />
            </template>
        </InfoSection>
    </section>
    <section class="flex flex-col mb-20 gap-10">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <h1 class="text-size-2 font-bold text-center md:text-start">{{ $t('career.openPositions') }}</h1>
            <div class="flex flex-col md:flex-row gap-5 md:ml-auto">
                <DropdownComponent 
                    class="min-w-[150px] md:max-w-[150px]"
                    v-model="locationDropdown"
                    :options="['All', 'Engineering', 'Design', 'Marketing', 'Sales']" 
                    :placeholder="$t('career.locations')" 
                />
                <DropdownComponent 
                    class="min-w-[150px] md:max-w-[150px]"
                    v-model="departmentDropdown"
                    :options="['All', 'Engineering', 'Design', 'Marketing', 'Sales']" 
                    :placeholder="$t('career.departments')"
                />
            </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div 
                v-for="(openPosition,index) in openPositions" 
                :key="index" 
                class="card flex flex-col gap-10 p-8 hover:bg-gray-100 transition-colors duration-300 cursor-pointer"
                @click="navigationToSlugPage(openPosition)"
            >
                <h3 class="text-size-6 text-primary-1000 font-bold">{{openPosition.type}}</h3>
                <h1 class="text-size-3 font-semibold">{{ openPosition.title }}</h1>
                <div class="flex items-center gap-2">
                    <img class="h-5" src="@/assets/img/career/icon_1.svg" alt="icon">
                    <p class="text-size-6 text-secondary">{{ openPosition.location }}</p>
                </div>
            </div>
        </div>
        <!-- <div class="flex justify-center">
            <ButtonComponent>{{ $t('career.viewAllPositions') }}</ButtonComponent>
        </div> -->
    </section>
    <section class="bg-primary-1000 mb-20 rounded-3xl">
       <PromoBanner/>
    </section>
</template>

<style scoped>

</style>
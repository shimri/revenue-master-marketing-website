<script setup>
const router = useRouter();
const localePath = useLocalePath();
const positionDetail = ref(null);
const config = useRuntimeConfig();
const route = useRoute();
const { t } = useI18n();
const popUp = ref(false);

// Initial placeholder meta tags
useSeoMeta({
    title: null,
    ogTitle: null,
    description: null,
    ogDescription: null,
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.careerDetailKeywords'),
});

const updateSeoMeta = () => {
    useSeoMeta({
        title: positionDetail.value && positionDetail.value.title ? positionDetail.value.title : null,
        ogTitle: positionDetail.value && positionDetail.value.title ? positionDetail.value.title : null,
        description: positionDetail.value && positionDetail.value.description ? positionDetail.value.description : null,
        ogDescription: positionDetail.value && positionDetail.value.description ? positionDetail.value.description : null,
        ogUrl: config.public.urlWebsite + route.path,
        keywords: t('SEO.careerDetailKeywords'),
    });
};

const formDataSubmitted = (formData) => {
    console.log(formData);
};

const toggleBodyOverflow = (isPopupActive) => {
  if (isPopupActive) {
    document.body.classList.add('overflow-hidden');
  } else {
    document.body.classList.remove('overflow-hidden');
  }
};

onMounted(() => {
    positionDetail.value = JSON.parse(localStorage.getItem('openPosition'));
    if(positionDetail.value === null) {
        router.push(localePath({name: 'company-career'}));
    } else {
        updateSeoMeta();
    }
});

onUnmounted(() => {
    localStorage.removeItem('openPosition');
});

watch(positionDetail, (newValue) => {
    if (newValue) {
        updateSeoMeta();
    }
});

watch(popUp, (newVal) => {
  toggleBodyOverflow(newVal);
});

</script>
<template>
    <section v-if="positionDetail" class="py-10">
        <div class="hidden lg:flex justify-between flex-wrap gap-5">
            <ButtonComponent 
                class="border"
                bgColor="bg-white" 
                hoverBgColor="bg-white" 
                textColor="text-black"
                @handleClick="() => $router.push(localePath({name: 'company-career'}))"
            >
                {{ $t('career.slug.allPositions') }}
            </ButtonComponent>
            <ButtonComponent @handle-click="popUp = true">
                {{ $t('career.slug.applyForThisPosition') }}
            </ButtonComponent>
        </div>
        <div class="flex flex-col lg:p-20 gap-16">
            <div class="flex flex-col gap-5">
                <h1 class="text-size-2 font-semibold">{{ positionDetail.title }}</h1>
                <div class="flex items-center gap-2">
                    <img class="h-5" src="@/assets/img/career/icon_1.svg" alt="icon">
                    <p class="text-size-6 text-secondary">{{ positionDetail.location }}</p>
                </div>
                <p class="text-size-5 text-secondary font-medium mt-5 !leading-6 lg:!leading-8">{{ positionDetail.description }}</p>
            </div>
            <div class="flex flex-col gap-5">
                <h1 class="text-size-3 font-semibold text-primary-1000">{{ 'Area: ' + positionDetail.area.type }}</h1>
                <p class="text-size-5 text-secondary font-medium mt-5 !leading-6 lg:!leading-8">{{ positionDetail.area.description }}</p>
            </div>
            <div class="flex flex-col gap-5">
                <h1 class="text-size-3 font-semibold text-primary-1000">{{ $t('career.detailPage.responsibilities') }}</h1>
                <ul class="list-disc list-inside space-y-10 mt-5">
                    <li class="text-size-5 text-secondary font-bold" v-for="(responsibility,index) in positionDetail.responsibilities" :key="index">
                        {{ responsibility }}
                    </li>
                </ul>
            </div>
            <div class="flex flex-col gap-5">
                <h1 class="text-size-3 font-semibold text-primary-1000">{{ $t('career.detailPage.requirements') }}</h1>
                <ul class="list-disc list-inside space-y-10 mt-5">
                    <li class="text-size-5 text-secondary font-bold" v-for="(requirement,index) in positionDetail.requirements" :key="index">
                        {{ requirement }}
                    </li>
                </ul>
            </div>
            <div class="flex flex-col gap-5">
                <h1 class="text-size-3 font-semibold text-primary-1000">{{ $t('career.detailPage.benefits') }}</h1>
                <ul class="list-disc list-inside space-y-10 mt-5">
                    <li class="text-size-5 text-secondary font-bold" v-for="(benefit,index) in positionDetail.benefits" :key="index">
                        {{ benefit }}
                    </li>
                </ul>
            </div>
            <div class="lg:hidden flex flex-wrap justify-between gap-5">
                <ButtonComponent 
                    class="border"
                    bgColor="bg-white" 
                    hoverBgColor="bg-white" 
                    textColor="text-black"
                    @handleClick="() => $router.push(localePath({name: 'company-career'}))"
                >
                    {{ $t('career.slug.allPositions') }}
                </ButtonComponent>
                <ButtonComponent @handle-click="popUp = true">
                    {{ $t('career.slug.applyForThisPosition') }}
                </ButtonComponent>
            </div>
        </div>
    </section>
    <PopupApplyPosition v-if="popUp" @closePopUp="popUp = false" @form-data="formDataSubmitted"/>
</template>
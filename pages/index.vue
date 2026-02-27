<script setup>
import { onMounted, ref, reactive } from 'vue';
import axios from 'axios';
import { useI18n } from 'vue-i18n';
import icon1 from '@/assets/img/home/icon1.svg';
import icon2 from '@/assets/img/home/icon2.svg';
import icon3 from '@/assets/img/home/icon3.svg';
import icon4 from '@/assets/img/home/icon4.svg';
import icon5 from '@/assets/img/home/icon5.svg';
import icon6 from '@/assets/img/home/icon6.svg';
import icon7 from '@/assets/img/home/icon7.svg';
import icon8 from '@/assets/img/home/icon8.svg';
import icon9 from '@/assets/img/home/icon9.svg';
import icon10 from '@/assets/img/home/icon10.svg';
import icon11 from '@/assets/img/home/icon11.svg';

const { t } = useI18n();
const swiperContainers = reactive([]);
const config = useRuntimeConfig();
const route = useRoute();
const router = useRouter();
const localePath = useLocalePath();

useSeoMeta({
  title: '',
  ogTitle: 'Revenue Master',
  description: t('SEO.defaultDescription'),
  ogDescription: t('SEO.defaultDescription'),
  ogUrl: config.public.urlWebsite + route.path,
});

// key features data
const keyFeatures = ref([
  {
    title: t('home.keyFeature1.title'),
    description: t('home.keyFeature1.description'),
    icon: icon1
  },
  {
    title: t('home.keyFeature2.title'),
    description: t('home.keyFeature2.description'),
    icon: icon2
  },
  {
    title: t('home.keyFeature3.title'),
    description: t('home.keyFeature3.description'),
    icon: icon3
  },
  {
    title: t('home.keyFeature4.title'),
    description: t('home.keyFeature4.description'),
    icon: icon4
  }
]);

// solutions data
const solutions = ref([
  {
    title: t('home.solution1.title'),
    description: t('home.solution1.description'),
    icon: icon5
  },
  {
    title: t('home.solution2.title'),
    description: t('home.solution2.description'),
    icon: icon6
  },
  {
    title: t('home.solution3.title'),
    description: t('home.solution3.description'),
    icon: icon7
  },
  {
    title: t('home.solution4.title'),
    description: t('home.solution4.description'),
    icon: icon8
  },
  {
    title: t('home.solution5.title'),
    description: t('home.solution5.description'),
    icon: icon9
  },
  {
    title: t('home.solution6.title'),
    description: t('home.solution6.description'),
    icon: icon10
  },
  {
    title: t('home.solution7.title'),
    description: t('home.solution7.description'),
    icon: icon11
  }
]);

// swiper breakpoints
const soluitonsBreakpoints = ref({
  768: {
    slidesPerView: 2,
    spaceBetween: 10
  },
  1280: {
    slidesPerView: 3,
    spaceBetween: 15
  }
});

// Testimonials (Localized data from Contentful)
const testimonials = ref([]);

const fetchTestimonials = async () => {
  try {
    const spaceId = config.public.contentfulSpaceId;
    const accessToken = config.public.contentfulAccessToken;

    // Define the normalizeLocale function
    const normalizeLocale = (userLocale) => {
      return userLocale.startsWith('en') ? 'en' : userLocale.startsWith('pt') ? 'en' : 'en'; // Fallback to 'en'
    };

    const currentLocale = normalizeLocale(useI18n().locale.value); // Get current locale

    const url = `https://cdn.contentful.com/spaces/${spaceId}/entries?access_token=${accessToken}&content_type=testimonial&locale=${currentLocale}&include=2`;

    const response = await axios.get(url);
    
    const assets = response.data.includes?.Asset?.reduce((acc, asset) => {
      acc[asset.sys.id] = `https:${asset.fields.file.url}`;
      return acc;
    }, {}) || {};

    testimonials.value = response.data.items.map(item => ({
      authorName: item.fields.authorName || '',
      authorRole: item.fields.authorRole || '',
      text: item.fields.text || '',
      stars: item.fields.stars || 0,
      authorImage: assets[item.fields.authorImage?.sys.id] || null,  // Map image using asset ID
    }));
  } catch (error) {
    console.error('Error fetching testimonials:', error);
  }
};

// swiper breakpoints for reviews/testimonials
const reviewsBreakpoints = ref({
  768: {
    slidesPerView: 2
  },
  1024: {
    slidesPerView: 2,
    grid: {
      rows: 2,
      fill: 'row',
    }
  },
  1280: {
    slidesPerView: 3,
    grid: {
      rows: 2,
      fill: 'row',
    }
  }
});

// blog data from Contentful
const blogPosts = ref([]);

const fetchBlogPosts = async () => {
  try {
    const spaceId = config.public.contentfulSpaceId;   // Accessing environment variable
    const accessToken = config.public.contentfulAccessToken; // Accessing environment variable
    const { locale } = useI18n(); // Get the current locale

    // Normalize locale (fallback to 'en' if unsupported)
    const normalizeLocale = (userLocale) => {
      return userLocale.startsWith('en') ? 'en' : userLocale.startsWith('pt') ? 'en' : 'en'; // Fallback to 'en'
    };
    const currentLocale = normalizeLocale(locale.value);

    // URL with normalized locale included
    const url = `https://cdn.contentful.com/spaces/${spaceId}/entries?access_token=${accessToken}&content_type=blogPost&order=-sys.createdAt&limit=5&locale=${currentLocale}`;
    
    const response = await axios.get(url);
    
    const assets = response.data.includes?.Asset?.reduce((acc, asset) => {
      acc[asset.sys.id] = `https:${asset.fields.file.url}`;
      return acc;
    }, {}) || {};

    const posts = response.data.items.map((item) => ({
      id: item.sys.id,
      title: item.fields.title || '', // Fallback if title is missing
      excerpt: item.fields.excerpt || '', // Fallback if excerpt is missing
      description: item.fields.description?.content[0]?.content[0]?.value || '', // Fallback if description is missing
      image: assets[item.fields.image?.sys.id] || null,  // Map the image id to the actual URL
      date: item.fields.postDate ? new Date(item.fields.postDate).toLocaleDateString() : '', // Fallback for date
      authorName: item.fields.authorName || '', // Fallback for author name
      avatar: assets[item.fields.authorImage?.sys.id] || null,  // Map author image id to actual URL
    }));

    blogPosts.value = posts;
  } catch (error) {
    console.error('Error fetching blog posts:', error);
  }
};

onMounted(() => {
  fetchBlogPosts();
  fetchTestimonials(); // Fetch testimonials on component mount
  swiperContainers.forEach(swiper => {
    if (swiper && swiper.shadowRoot) {
      applyStylesToShadowRoot(swiper.shadowRoot);
    }
  });
});

const blogPostsBreakpoints = ref({
  640: {
    slidesPerView: 2,
    spaceBetween: 10
  },
  1280: {
    slidesPerView: 3,
    spaceBetween: 15
  },
  1536: {
    slidesPerView: 4,
    spaceBetween: 20
  }
});

const applyStylesToShadowRoot = (shadowRoot) => {
  const style = document.createElement('style');
  style.textContent = `
    .swiper-pagination-bullet-active {
      background-color: var(--primary-color)!important;
      width: 30px!important;
      border-radius: 30px!important;
    }
    .swiper-pagination {
      bottom: 0!important;
    }
  `;
  shadowRoot.appendChild(style);
};

function navigationToIdPage(post) {
  // router.push({ name: 'resources-blog-id', params: { id: post.id } });
  const localizedPath = localePath(`/resources/blog/${post.id}`);
  router.push(localizedPath);
}

// Computed properties for reactive v-html content
const introHtml = computed(() => t('home.intro'));
const keyTitleHtml = computed(() => t('home.keyTitle'));
const solutionsDescriptionHtml = computed(() => t('home.solutions.description'));
const reviewsSubTitleHtml = computed(() => t('home.reviews.subTitle'));

</script>

<template>
  <section class="flex flex-col items-center justify-center mb-20 md:mb-0 gap-5 pt-10 sm:pt-0">
    <div class="text-size-1 font-medium max-w-3xl text-center" v-html="introHtml"/>
    <p class="text-size-5 text-secondary font-medium !leading-8 max-w-xl text-center">{{ $t('home.subIntro') }}</p>
    <ButtonComponent @handle-click="$router.push(localePath({name: 'resources-schedule-demo'}))">{{  $t('home.scheduleDemo') }}</ButtonComponent>
    <div class="mt-10">
      <img class="block sm:hidden" src="/assets/img/home/charts_vertical.svg" alt="Vertical Charts">
      <img class="hidden sm:block" src="/assets/img/home/charts.svg" alt="Charts">
    </div>
  </section>
  <section class="flex flex-col items-center justify-center mb-20 gap-5">
    <p class="text-size-6 font-medium text-gray-300">{{ $t('home.companiesThatTrustUs').toUpperCase() }}</p>
    <img src="/assets/img/home/partners.svg" alt="partners">
  </section>
  <section class="flex flex-col items-center justify-center mb-20 gap-5">
    <p class="text-size-6 font-medium text-center text-primary-1000">{{ $t('home.keyFeatures').toUpperCase() }}</p>
    <div class="text-size-1 font-medium max-w-3xl text-center" v-html="keyTitleHtml"/>
    <p class="text-size-5 text-secondary font-medium !leading-8 max-w-3xl text-center">{{ $t('home.keyDescription') }}</p>
  </section>
  <section class="flex justify-center mb-20">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-32">
      <CardComponent 
        v-for="keyFeature in keyFeatures" 
        :key="keyFeature.title" 
        :card="keyFeature" 
      />
    </div>
  </section>
  <section class="flex flex-col items-center justify-center mb-20 gap-5">
    <h1 class="text-size-6 font-medium text-center text-primary-1000">{{ $t('home.solutions.title').toUpperCase() }}</h1>
    <div class="text-size-1 font-medium max-w-3xl text-center" v-html="solutionsDescriptionHtml"/>
    <p class="text-size-5 text-secondary font-medium !leading-8 max-w-xl text-center">{{ $t('home.keyDescription') }}</p>
    <ButtonComponent @handle-click="$router.push(localePath({name: 'solutions'}))">{{  $t('home.solutions.explore') }}</ButtonComponent>
  </section>
  <section class="mb-20"> 
    <swiper-container 
      class="swiper"
      :ref="el => swiperContainers[0] = el"
      slides-per-view="1" 
      :breakpoints="soluitonsBreakpoints" 
      :mousewheel-force-to-axis="true"
      :pagination="{
        clickable: true,
      }"
    >
      <swiper-slide class="swiper-slide" v-for="solution in solutions" :key="solution.title">
        <CardComponent
          :card="solution"
          class="card p-8 h-full"
        />
      </swiper-slide>
    </swiper-container>
  </section>
  <section class="mb-20">
    <InfoSection 
      :sectionTitle="$t('home.aboutUs.title').toUpperCase()" 
      :subTitle="$t('home.aboutUs.subTitle')"
      :description="$t('home.aboutUs.description')"
    >
      <template #buttons>
        <ButtonComponent class="mb-10" @handle-click="$router.push(localePath({name: 'company-about-us'}))">{{  $t('home.aboutUs.knowMore') }}</ButtonComponent>
      </template>
      <template #image>
        <img src="@/assets/img/home/about_us.svg" alt="image" />
      </template>
    </InfoSection>
  </section>
  <section id="testimonials" class="flex flex-col items-center justify-center mb-20 gap-5">
    <h1 class="text-size-6 font-medium text-center text-primary-1000">{{ $t('home.reviews.title').toUpperCase() }}</h1>
    <div class="text-size-1 font-medium max-w-3xl text-center" v-html="reviewsSubTitleHtml"/>
    <swiper-container
      class="swiper"
      :ref="el => swiperContainers[1] = el"
      slides-per-view="1"
      :breakpoints="reviewsBreakpoints"
      :mousewheel-force-to-axis="true"
      :pagination="{
        clickable: true,
      }"
    >
      <swiper-slide class="swiper-slide" v-for="testimonial in testimonials" :key="testimonial.authorName">
        <div class="card p-8 flex flex-col justify-between h-full">
          <div class="flex flex-col justify-between grow">
            <img class="h-6 max-w-32 mb-4" src="@/assets/img/home/review_stars.svg" alt="review_stars">
            <!-- <img class="h-6 max-w-32 mb-4" :src="`/assets/img/home/review_stars_${testimonial.stars}.svg`" alt="review_stars"> -->
            <p class="text-size-6 mb-4 font-semibold !leading-8">{{ testimonial.text }}</p>
            <hr class="my-4 border-gray-300">
          </div>
            <div class="flex gap-4">
              <img class="h-20" :src="testimonial.authorImage" alt="avatar">
              <div class="flex flex-col justify-center">
                <h1 class="text-size-6 font-bold">{{ testimonial.authorName }}</h1>
                <p class="text-size-8 text-secondary">{{ testimonial.authorRole }}</p>
              </div>
            </div>
        </div>
      </swiper-slide>
    </swiper-container>
  </section>
  <section class="bg-primary-1000 mb-20 rounded-3xl">
    <PromoBanner/>
  </section>
  <section class="flex flex-col mb-20 gap-5">
    <div class="flex justify-between">
      <h1 class="text-size-2 font-semibold">{{ $t('home.blog.title') }}</h1>
      <ButtonComponent @handle-click="$router.push(localePath({name: 'resources-blog'}))" bgColor="bg-gray-100" textColor="text-black" hoverBgColor="hover:bg-gray-100" class="hidden md:block border border-gray-300">{{  $t('home.blog.readAllBlogPosts') }}</ButtonComponent>
    </div>
    <swiper-container 
      class="swiper"
      :ref="el => swiperContainers[3] = el"
      slides-per-view="1" 
      :breakpoints="blogPostsBreakpoints"
      :mousewheel-force-to-axis="true"
      :pagination="{
        clickable: true,
      }"
    >
      <swiper-slide class="swiper-slide" v-for="post in blogPosts" :key="post.title">
        <PostCard  class="cursor-pointer" :post="post" @click="navigationToIdPage"/>
      </swiper-slide>
    </swiper-container>
    <div class="button md:hidden">
      <ButtonComponent @handle-click="$router.push(localePath({name: 'resources-blog'}))" bgColor="bg-gray-100" textColor="text-black" hoverBgColor="hover:bg-gray-100" class="border border-gray-300">{{  $t('home.blog.readAllBlogPosts') }}</ButtonComponent>
    </div>
  </section>
</template>

<style scoped>
  .swiper {
    width: 100%;
    max-width: 100%;
  }
  .swiper-slide{
    height: auto!important;
    padding: 1.5rem;
  }
</style>
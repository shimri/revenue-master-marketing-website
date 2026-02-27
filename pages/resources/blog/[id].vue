<script setup>
import { ref, onMounted } from 'vue';
import { useRouter, useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import axios from 'axios';
import { documentToHtmlString } from '@contentful/rich-text-html-renderer'

const router = useRouter();
const route = useRoute();
const blogDetail = ref(null);
const latestPosts = ref([]); // For "Latest Blog Posts" section
const config = useRuntimeConfig();
const localePath = useLocalePath();
const { t, locale } = useI18n(); // Ensure 't' and 'locale' are imported

const swiper = ref(null);

// SEO Meta Tag Setup
const updateSeoMeta = () => {
  useSeoMeta({
    title: blogDetail.value?.title || null,
    ogTitle: blogDetail.value?.title || null,
    description: blogDetail.value?.description || null,
    ogDescription: blogDetail.value?.description || null,
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.blogDetailKeywords'), // Use 't' for translating keywords
  });
};

// Navigation function
function navigationToIdPage(post) {
  const localizedPath = localePath(`/resources/blog/${post.id}`);
  router.push(localizedPath);
}

// Fetch blog post by ID
const fetchBlogPost = async (id) => {
  try {
    const spaceId = config.public.contentfulSpaceId;
    const accessToken = config.public.contentfulAccessToken;

    // Normalize locale to match Contentful-supported locales
    const normalizeLocale = (userLocale) => {
      return userLocale.startsWith('en') ? 'en' : userLocale.startsWith('pt') ? 'en' : 'en';
    };

    const currentLocale = normalizeLocale(locale.value); // Use locale from the top-level

    // API call to fetch the blog post with the current locale
    const url = `https://cdn.contentful.com/spaces/${spaceId}/entries/${id}?access_token=${accessToken}&locale=${currentLocale}`;

    const response = await axios.get(url);
    const item = response.data;

    // Helper function to fetch an asset by its ID
    const fetchAsset = async (assetId) => {
      const assetUrl = `https://cdn.contentful.com/spaces/${spaceId}/assets/${assetId}?access_token=${accessToken}`;
      const assetResponse = await axios.get(assetUrl);
      return assetResponse.data.fields?.file?.url ? `https:${assetResponse.data.fields.file.url}` : null;
    };

    // Fetch post image if it exists
    let postImageUrl = null;
    if (item.fields.image?.sys.id) {
      postImageUrl = await fetchAsset(item.fields.image.sys.id);
    }

    // Fetch author image if it exists
    let authorAvatarUrl = null;
    if (item.fields.authorImage?.sys.id) {
      authorAvatarUrl = await fetchAsset(item.fields.authorImage.sys.id);
    }

    // Set the blog detail
    blogDetail.value = {
      id: item.sys.id,
      title: item.fields.title || '',
      excerpt: item.fields.excerpt || '',
      description: item.fields.description ? documentToHtmlString(item.fields.description) : '',
      tag: item.fields.tag || '',
      image: postImageUrl,
      date: item.fields.postDate ? new Date(item.fields.postDate).toLocaleDateString() : '',
      authorName: item.fields.authorName || '',
      avatar: authorAvatarUrl,
    };

    // Update SEO meta data
    updateSeoMeta(); // Call SEO update here
  } catch (error) {
    console.error('Error fetching blog post:', error);
    router.push(localePath({ name: 'resources-blog' })); // Redirect to blog page on error
  }
};

// Fetch latest blog posts for the "Latest Blog Posts" section (excluding current post)
const fetchLatestBlogPosts = async (currentPostId) => {
  try {
    const spaceId = config.public.contentfulSpaceId;
    const accessToken = config.public.contentfulAccessToken;

    const normalizeLocale = (userLocale) => {
      return userLocale.startsWith('en') ? 'en' : userLocale.startsWith('pt') ? 'en' : 'en';
    };

    const currentLocale = normalizeLocale(locale.value); // Pass locale from the top-level

    const url = `https://cdn.contentful.com/spaces/${spaceId}/entries?access_token=${accessToken}&content_type=blogPost&order=-sys.createdAt&limit=4&include=2&locale=${currentLocale}`;

    const response = await axios.get(url);
    const items = response.data.items;
    const assets = response.data.includes?.Asset || [];

    // Helper function to get asset URL by ID
    const getAssetUrl = (assetId) => {
      const asset = assets.find((asset) => asset.sys.id === assetId);
      return asset ? `https:${asset.fields.file.url}` : null;
    };

    latestPosts.value = items
      .filter(item => item.sys.id !== currentPostId) // Exclude the current post
      .map(item => {
        const postImageId = item.fields.image?.sys.id;
        const authorImageId = item.fields.authorImage?.sys.id;

        return {
          id: item.sys.id,
          title: item.fields.title || '', // Fallback if title is missing
          excerpt: item.fields.excerpt || '', // Fallback if excerpt is missing
          description: item.fields.description?.content[0]?.content[0]?.value || '',
          tag: item.fields.tag || '',
          image: postImageId ? getAssetUrl(postImageId) : null,
          date: item.fields.postDate ? new Date(item.fields.postDate).toLocaleDateString() : 'No Date',
          slug: item.fields.slug || '',
          authorName: item.fields.authorName || '',
          avatar: authorImageId ? getAssetUrl(authorImageId) : null,
        };
      });
  } catch (error) {
    console.error('Error fetching latest blog posts:', error);
  }
};

onMounted(() => {
  const postId = route.params.id; // Get the blog post ID from the route params
  if (postId) {
    fetchBlogPost(postId).then(() => {
      fetchLatestBlogPosts(postId); // Exclude current post by passing its ID
    });
  }
});
</script>

<template>
  <section class="py-10">
    <template v-if="blogDetail">
      <div class="hidden lg:flex">
        <ButtonComponent 
          class="border"
          bgColor="bg-white" 
          hoverBgColor="bg-white" 
          textColor="text-black"
          @handleClick="() => $router.push(localePath({name: 'resources-blog'}))"
        >
          {{ $t('blogPage.slug.allPosts') }}
        </ButtonComponent>
      </div>
      <div class="flex flex-col lg:px-20 lg:pt-20 gap-5">
        <p class="text-size-5 text-primary-1000 font-bold">{{ blogDetail.tag }}</p>
        <h1 class="text-size-2 font-bold">{{ blogDetail.title }}</h1>
        <AuthorCard :data="blogDetail" />
        <div id="blog-detail" v-if="blogDetail.description" v-html="blogDetail.description"></div>
        <p v-else class="text-size-5 text-secondary">{{ blogDetail.excerpt }}</p>
        <img :src="blogDetail.image" alt="Blog Image" />

        <!-- Latest Blog Posts Section -->
        <div class="flex flex-col gap-5 mt-10">
          <div class="flex justify-between">
            <h1 class="text-size-2 font-semibold">{{ $t('home.blog.title') }}</h1>
            <ButtonComponent 
              @handleClick="$router.push(localePath({name: 'resources-blog'}))"
              bgColor="bg-gray-100"
              textColor="text-black"
              hoverBgColor="hover:bg-gray-100"
              class="hidden md:block border border-gray-300"
            >
              {{ $t('home.blog.readAllBlogPosts') }}
            </ButtonComponent>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <PostCard v-for="(post, index) in latestPosts" class="cursor-pointer" :key="index" :post="post" @click="navigationToIdPage(post)"/>
          </div>
        </div>
      </div>
    </template>
  </section>
</template>

<style scoped>
.swiper {
  width: 100%;
  max-width: 100%;
}
.swiper-slide {
  height: auto !important;
  padding: 1rem;
}

/* Big Heading Styles */
>>>#blog-detail p
{
  margin-bottom: 1rem;
}

>>>#blog-detail h1 {
    font-size: 2.5rem; /* Adjust size as needed */
    font-weight: bold; /* Or '700' for more control */
    margin-bottom: 1rem; /* Space below the heading */
}

>>>#blog-detail h2 {
    font-size: 2rem; /* Adjust size as needed */
    font-weight: bold; /* Or '600' for less emphasis */
    margin-bottom: 0.75rem; /* Space below the heading */
}

>>>#blog-detail h3 {
    font-size: 1.75rem; /* Adjust size as needed */
    font-weight: bold; /* Or '500' for less emphasis */
    margin-bottom: 0.5rem; /* Space below the heading */
}

/* Optional: Responsive Styles */
@media (max-width: 768px) {
    >>>#blog-detail h1 {
        font-size: 2rem; /* Adjust size for smaller screens */
    }
    
    >>>#blog-detail h2 {
        font-size: 1.75rem; /* Adjust size for smaller screens */
    }

    >>>#blog-detail h3 {
        font-size: 1.5rem; /* Adjust size for smaller screens */
    }
}

</style>

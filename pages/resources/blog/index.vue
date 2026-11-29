<template>
  <section class="py-10">
    <Banner @searchQuery="handleSearch" :title="$t('blogPage.discoverMoreOurBlogHub')" />
    
    <!-- Tabs -->
    <Tabs v-if="!isSearching" class="mb-20" :tabs="tabs" @tab-click="setActiveTab">
      <template #content>
        <swiper-container 
          ref="swiper"
          class="swiper"
          slides-per-view="1" 
          :pagination="{ clickable: true }"
          v-if="!isSearching"
        >
          <swiper-slide v-for="post in swiperPosts" :key="post.id">
            <div class="grid grid-cols-1 md:grid-cols-2">
              <div class="flex justify-center items-center">
                <img class="h-3/4" :src="post.image" alt="Blog Image" />
              </div>
              <div class="flex flex-col justify-center gap-5 pb-8 md:pb-0">
                <p class="text-size-6 font-bold text-primary-1000 break-words">{{ post.tags.join(' · ') }}</p>
                <h2 class="text-size-3 font-bold">{{ post.title }}</h2>
                <p class="text-size-6 text-secondary">{{ post.excerpt }}</p>
                <AuthorCard :data="post" />
                <ButtonComponent 
                  bgColor="bg-gray-100" 
                  textColor="text-black" 
                  class="border border-gray-300"
                  @handle-click="navigationToIdPage(post)"
                >
                  {{ $t('home.blog.readMore') }}
                </ButtonComponent>
              </div>
            </div>
          </swiper-slide>
        </swiper-container>
      </template>
    </Tabs>

    <!-- Recent Posts Section -->
    <section v-if="!isSearching && recentPosts.length > 0" class="flex flex-col gap-5">
      <div class="flex justify-between">
        <h2 class="text-size-2 font-semibold">{{ $t('blogPage.recentPosts') }}</h2>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10">
        <PostCard class="cursor-pointer" 
          v-for="(post, index) in recentPosts" 
          :key="index" 
          :post="post"
          @click="navigationToIdPage(post)" 
          :authorName="post.authorName" 
          :image="post.image"            
        />
      </div>
    </section>

    <!-- Search Results Section -->
    <section v-if="isSearching" class="flex flex-col gap-5">
      <div class="flex justify-between">
        <h2 class="text-size-2 font-semibold">{{ $t('blogPage.searchResults') }}</h2>
      </div>

      <!-- No Results Placeholder -->
      <div v-if="searchResults.length === 0" class="text-center py-10 text-secondary">
        {{ $t('blogPage.noSearchResults') }}
      </div>

      <!-- Display Search Results -->
      <div v-else class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 mt-10">
        <PostCard class="cursor-pointer" v-for="(post, index) in searchResults" :key="index" :post="post" @click="navigationToIdPage(post)" />
      </div>
    </section>
  </section>
</template>

<script setup>
import { ref, computed, onMounted, nextTick, watch } from 'vue';
import axios from 'axios';
import { useI18n } from 'vue-i18n';
import { useRouter } from 'vue-router';
import { normalizeTags, newestPosts } from '~/helpers/blog-posts.mjs';

const { t } = useI18n();
const router = useRouter();
const posts = ref([]);
const config = useRuntimeConfig();
const tabs = ref([{ name: 'all', label: t('blogPage.all') }]); // Default "All" tab
const activeTab = ref('all');
const isSearching = ref(false);
const searchQuery = ref('');
const searchResults = ref([]);
const swiper = ref(null);
const localePath = useLocalePath();

// Fetch all blog posts from Contentful
const fetchPosts = async () => {
  try {
    const spaceId = config.public.contentfulSpaceId;   // Accessing environment variable
    const accessToken = config.public.contentfulAccessToken; // Accessing environment variable
    const { locale } = useI18n(); // Get the current locale

    // Normalize the locale to supported values ('en' or 'pt')
    const normalizeLocale = (userLocale) => {
      return userLocale.startsWith('en') ? 'en' : userLocale.startsWith('pt') ? 'en' : 'en'; // Fallback to 'en'
    };

    const currentLocale = normalizeLocale(locale.value); // Get the normalized locale

    // URL with the normalized locale included
    const url = `https://cdn.contentful.com/spaces/${spaceId}/entries?access_token=${accessToken}&content_type=blogPost&order=-sys.createdAt&include=2&locale=${currentLocale}`;

    const response = await axios.get(url);
    const items = response.data.items;
    const assets = response.data.includes?.Asset || [];

    // Helper function to find asset URL by ID
    const getAssetUrl = (assetId) => {
      const asset = assets.find((asset) => asset.sys.id === assetId);
      return asset ? `https:${asset.fields.file.url}` : null;
    };

    const postsData = newestPosts(items.map(item => {
      const postImageId = item.fields.image?.sys.id;
      const authorImageId = item.fields.authorImage?.sys.id;

      return {
        id: item.sys.id,
        title: item.fields.title || '', // Fallback if title is missing
        excerpt: item.fields.excerpt || '', // Fallback if excerpt is missing
        description: item.fields.description?.content[0]?.content[0]?.value || '',
        tags: normalizeTags(item.fields.tag),
        image: postImageId ? getAssetUrl(postImageId) : null,  // Map post image using helper
        date: new Date(item.fields.postDate).toLocaleDateString(),
        postDate: item.fields.postDate,
        authorName: item.fields.authorName || '',
        avatar: authorImageId ? getAssetUrl(authorImageId) : null,  // Map author image using helper
      };
    }));

    // Set posts data
    posts.value = postsData;

    // Extract unique tags for tabs
    const uniqueTags = [...new Set(postsData.flatMap(post => post.tags))];
    tabs.value = [{ name: 'all', label: t('blogPage.all') }, ...uniqueTags.map(tag => ({ name: tag, label: tag }))];
  } catch (error) {
    console.error('Error fetching posts:', error);
  }
};

// Fetch posts on page load
onMounted(fetchPosts);

// Watch activeTab and update Swiper when posts change
watch([activeTab, posts], async () => {
  await nextTick();
  if (swiper.value && swiper.value.swiper) {
    swiper.value.swiper.update(); // Trigger swiper update when posts change
  }
});

// Filter posts based on active tab
const filteredPosts = computed(() => {
  if (activeTab.value === 'all') {
    return posts.value;
  }
  return posts.value.filter(post => post.tags.includes(activeTab.value));
});

// Latest posts for the swiper based on the active tab
const swiperPosts = computed(() => {
  if (activeTab.value === 'all') {
    // Show the latest post from each tag for "All" tab
    const latestPostsByTag = new Map();
    posts.value.forEach(post => {
      post.tags.forEach(tag => {
        if (!latestPostsByTag.has(tag)) latestPostsByTag.set(tag, post);
      });
    });
    return [...new Map([...latestPostsByTag.values()].map(post => [post.id, post])).values()];
  }
  return filteredPosts.value.slice(0, 1); // Show only the latest post for selected tab
});

// Keep the latest posts visible even when they are also featured in the carousel.
const recentPosts = computed(() => filteredPosts.value);

// Handle search functionality
const handleSearch = (searchTerm) => {
  searchQuery.value = searchTerm.trim().toLowerCase();
  isSearching.value = Boolean(searchQuery.value);
  searchResults.value = posts.value.filter(post => 
    post.title.toLowerCase().includes(searchQuery.value) || 
    post.excerpt.toLowerCase().includes(searchQuery.value) || 
    post.description.toLowerCase().includes(searchQuery.value)
  );
};

// Set active tab when a tab is clicked
const setActiveTab = (tabName) => {
  activeTab.value = tabName;
  isSearching.value = false; // Reset search when changing tabs
};

// Navigation function
function navigationToIdPage(post) {
  // router.push({ name: 'resources-blog-id', params: { id: post.id } });
  const localizedPath = localePath(`/resources/blog/${post.id}`);
  router.push(localizedPath);
}
</script>

import axios from 'axios';

interface id {
  sys: {
    id: string;
  };
}
const accessToken = process.env.CONTENTFUL_ACCESS_TOKEN;
const spaceId = process.env.CONTENTFUL_SPACE_ID;

const getPostRoutes = async (): Promise<string[]> => {
  const contentType = 'blogPost';
  const response = await axios.get(
    `https://cdn.contentful.com/spaces/${spaceId}/entries?access_token=${accessToken}&content_type=${contentType}&order=-sys.createdAt&include=2`
  );


  return response.data.items.flatMap((blog: id) => [
    `/resources/blog/${blog.sys.id}`,
    `/pt/resources/blog/${blog.sys.id}`
  ]);
};

const getStaticRoutes = async (): Promise<string[]> => {
  const contentType = 'staticPage';
  const response = await axios.get(
    `https://cdn.contentful.com/spaces/${spaceId}/entries?access_token=${accessToken}&content_type=${contentType}&order=-sys.createdAt&locale=en`
  );

  return response.data.items.flatMap((page: id) => [
    `/static/${page.sys.id}`,
    `/pt/static/${page.sys.id}`
  ]);
}

const getRoutes = async (): Promise<string[]> => {
  const [posts, staticPages] = await Promise.all([getPostRoutes(), getStaticRoutes()]);
  return [...posts, ...staticPages];
};

export default defineNuxtConfig({
  // this should be set to true for static websites
  ssr: true,

  hooks: {
    // Prerender dynamic routes (IMPORTANT FOR GENERATE ALL DYNAMIC ROUTES)
    async 'nitro:config'(nitroConfig) {
      if (nitroConfig && nitroConfig.prerender && Array.isArray(nitroConfig.prerender.routes)) {
        const routes = await getRoutes();
        nitroConfig.prerender.routes.push(...routes, '/integrations/cloudbeds', '/integrations/minihotel');
      }
    }
  },

  devtools: { enabled: false },
  css: ['~/assets/css/main.css'],

  app: {
    head: {
      htmlAttrs: { lang: 'en' },
      charset: 'utf-8',
      viewport: 'width=device-width, initial-scale=1',
      link: [
        { rel: 'icon', href: '/favicon.ico' },
        { rel: "preconnect", href: "https://fonts.googleapis.com"},
        { rel: "preconnect", href: "https://fonts.gstatic.com"},
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Montserrat:ital,wght@0,100..900;1,100..900&display=swap" }
      ]
    },
    layoutTransition: { name: 'layout', mode: 'out-in' }
  },

  runtimeConfig: {
    resendApiKey: '',
    resendFromEmail: '',
    // Keys within public are also exposed client-side
    public: {
      urlWebsite: process.env.URL_WEBSITE,
      urlApp: process.env.URL_APP,
      urlMailchimp: process.env.URL_MAILCHIMP,
      contentfulSpaceId: process.env.CONTENTFUL_SPACE_ID,
      contentfulAccessToken: process.env.CONTENTFUL_ACCESS_TOKEN,
      mailtoEmail: process.env.MAILTO_EMAIL,
      addressUrl: process.env.ADDRESS_URL,
      facebookUrl: process.env.FACEBOOK_URL,
      instagramUrl: process.env.INSTAGRAM_URL,
      twitterUrl: process.env.TWITTER_URL,
      linkedinUrl: process.env.LINKEDIN_URL,
      youtubeUrl: process.env.YOUTUBE_URL,
      tiktokUrl: process.env.TIKTOK_URL
    }
  },

  postcss: {
    plugins: {
      tailwindcss: {},
      autoprefixer: {},
    },
  },

  modules: ['@pinia/nuxt', "@nuxtjs/i18n"],

  pinia: {
    storesDirs: ['./stores/**'],
  },

  i18n: {
    detectBrowserLanguage: false,
    locales: [
      {
        code: 'en',
        iso: 'en-US',
        dir: 'ltr'
      },
      {
        code: 'pt',
        iso: 'pt-PT',
        dir: 'ltr'
      }
    ],
    defaultLocale: 'en',
    strategy: 'prefix_except_default',
    vueI18n: './i18n.config.ts' // if you are using custom path, default
  },

  compatibilityDate: '2024-11-06'
})

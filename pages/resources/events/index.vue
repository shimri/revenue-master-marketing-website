<script setup>
import icon_1 from '@/assets/img/events/icon_1.svg';
import icon_2 from '@/assets/img/events/icon_2.svg';
import icon_3 from '@/assets/img/events/icon_3.svg';
import icon_4 from '@/assets/img/events/icon_4.svg';
import image_3 from '@/assets/img/events/img_3.svg';

const searchQuery = ref('');
const { t } = useI18n();
const route = useRoute();
const config = useRuntimeConfig();
const router = useRouter();
const localePath = useLocalePath();

useSeoMeta({
    title: t('SEO.eventsTitle'),
    ogTitle: t('SEO.eventsTitle'),
    description: t('SEO.eventsDescription'),
    ogDescription: t('SEO.eventsDescription'),
    ogUrl: config.public.urlWebsite + route.path,
    keywords: t('SEO.eventsKeywords'),
});

const handleSearch = (searchTerm) => {
    searchQuery.value = searchTerm;
    console.log('Search for:', searchTerm);
};

const swiperContainers = reactive([]);

const events = ref([
    {
        title: t('events.eventTitle_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    },
    {
        title: t('events.eventTitle_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    }
]);

const upComingEvents = ref([
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.upComingEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    },
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.upComingEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    },
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.upComingEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    },
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.upComingEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    }
]);

const pastEvents = ref([
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.pastEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    },
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.pastEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    },
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.pastEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    },
    {
        title: t('events.upComingEventTitle_1'),
        category: t('events.pastEventCategory_1'),
        date: 'November 20-22, 2023',
        description: t('events.eventDescription_1'),
        hour: '12 pm EST . 10an PDT . 5pm GMT',
        details: t('events.eventDetails_1'),
        eventTopics: [
            {
                icon: icon_1,
                title: t('events.eventTopic_1')
            },
            {
                icon: icon_2,
                title: t('events.eventTopic_2')
            },
            {
                icon: icon_3,
                title: t('events.eventTopic_3')
            },
            {
                icon: icon_4,
                title: t('events.eventTopic_4')
            }
        ],
        speakers: [
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
            {
                name: 'Sarah Johnson',
                title: 'Director of Finance',
                company: 'Revenue Master',
                image: image_3
            },
        ]
    }
]);

const breakpoints = {
    768: {
        slidesPerView: 2
    },
    1024: {
        slidesPerView: 3
    }
};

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

onMounted(() => {
    swiperContainers.forEach(swiper => {
      if (swiper && swiper.shadowRoot) {
        applyStylesToShadowRoot(swiper.shadowRoot);
      }
    });
});

const navigationToSlugPage = (object) => {
    router.push(localePath({ name: 'resources-events-slug', params: { slug: object.title } }));
    localStorage.setItem('event', JSON.stringify(object));
};

</script>

<template>
    <section class="py-10">
        <Banner @searchQuery="handleSearch" :title="$t('events.exploreOurUpcomingAndPastEvents')"/>
        <div class="mb-20">
            <swiper-container 
                :ref="el => swiperContainers[0] = el"
                class="swiper"
                slides-per-view="1" 
                :mousewheel-force-to-axis="true"
                :pagination="{
                    clickable: true,
                }"
              >
                <swiper-slide class="swiper-slide" v-for="event in events" :key="event.title">
                    <div class="grid grid-cols-1 md:grid-cols-2">
                        <div class="flex justify-center items-center">
                            <img class="h-3/4" src="@/assets/img/events/img_1.png" alt="img">
                        </div>
                        <div class="flex flex-col justify-center gap-5 pb-8 md:pb-0">
                            <h2 class="text-size-2 font-bold">{{ event.title }}</h2>
                            <h2 class="text-size-4 font-bold text-primary-1000">{{ event.date }}</h2>
                            <p class="text-size-6 font-medium text-secondary">{{ event.description }}</p>
                            <div class="text-start">
                                <ButtonComponent 
                                    bgColor="bg-gray-100" 
                                    textColor="text-black" 
                                    hoverBgColor="hover:bg-gray-100" 
                                    class="border border-gray-300"
                                    @handle-click="navigationToSlugPage(event)"
                                >
                                    {{  $t('home.blog.readMore') }}
                                </ButtonComponent>
                            </div>
                        </div>
                    </div>
                </swiper-slide>
            </swiper-container>
        </div>
        <section class="flex flex-col gap-5 mb-20">
            <div class="flex justify-between">
                <h1 class="text-size-2 font-semibold">{{ $t('events.upcomingEvents') }}</h1>
                <!-- <ButtonComponent 
                    bgColor="bg-gray-100" 
                    textColor="text-black" 
                    hoverBgColor="hover:bg-gray-100" 
                    class="hidden md:block border border-gray-300"
                >
                {{  $t('events.seeAll') }}
                </ButtonComponent> -->
            </div>
            <div class="mt-5 sm:mt-10">
                <swiper-container 
                    :ref="el => swiperContainers[1] = el"
                    class="swiper"
                    slides-per-view="1"
                    :breakpoints="breakpoints"
                    space-between="20"
                    :mousewheel-force-to-axis="true"
                    :pagination="{
                        clickable: true,
                    }"
                >
                    <swiper-slide class="swiper-slide px-5 pb-10" v-for="upComingEvent in upComingEvents" :key="upComingEvent.title">
                        <EventCard :event="upComingEvent" @handle-click="navigationToSlugPage(upComingEvent)"/>
                    </swiper-slide>
                </swiper-container>
            </div>
        </section>
        <section class="flex flex-col gap-5 mb-20">
            <div class="flex justify-between">
                <h1 class="text-size-2 font-semibold">{{ $t('events.pastEvents') }}</h1>
                <!-- <ButtonComponent 
                    bgColor="bg-gray-100" 
                    textColor="text-black" 
                    hoverBgColor="hover:bg-gray-100" 
                    class="hidden md:block border border-gray-300"
                >
                {{  $t('events.seeAll') }}
                </ButtonComponent> -->
            </div>
            <div class="mt-5 sm:mt-10">
                <swiper-container 
                    :ref="el => swiperContainers[2] = el"
                    class="swiper"
                    slides-per-view="1"
                    :breakpoints="breakpoints"
                    space-between="20"
                    :mousewheel-force-to-axis="true"
                    :pagination="{
                        clickable: true,
                    }"
                >
                    <swiper-slide class="swiper-slide px-5 pb-10" v-for="postEvent in pastEvents" :key="postEvent.title">
                        <EventCard :event="postEvent" @handle-click="navigationToSlugPage(postEvent)"/>
                    </swiper-slide>
                </swiper-container>
            </div>
        </section>
    </section>
</template>
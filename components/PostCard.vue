<template>
    <div class="card flex flex-col h-full">
      <img loading="lazy" :src="post.image" alt="img">
      <div class="flex flex-col justify-between flex-grow p-8 gap-4">
        <div class="flex flex-col gap-4 flex-grow">
          <h1 class="text-size-5 font-bold">{{ post.title }}</h1>
          <p class="text-sm xl:text-base text-secondary max-w-md !leading-6 lg:!leading-8">{{ post.excerpt }}</p>
        </div>
        <div class="flex flex-col gap-4">
          <div class="flex items-center gap-4">
            <img class="h-10" :src="post.avatar" alt="avatar">
            <div class="flex flex-col justify-center">
              <h1 class="text-size-6 font-bold">{{ post.authorName }}</h1>
              <p class="text-size-8 text-secondary">{{ post.date }}</p>
            </div>
          </div>
          <!-- <div class="button">
            <ButtonComponent @handleClick="$emit('handle-click')" bgColor="bg-gray-100" textColor="text-black" hoverBgColor="hover:bg-gray-100" class="border border-gray-300">{{ $t('home.blog.readMore') }}</ButtonComponent>
          </div> -->
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  const props = defineProps({
    post: Object
  })
  
  
  </script>
  
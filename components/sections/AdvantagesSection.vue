<script setup lang="ts">
import { advantages } from '~/data/advantages'
import { photos } from '~/data/photos'
</script>

<template>
  <!-- Фото уходит за правый край экрана: в следующем блоке оно слева, и страница «дышит» зигзагом -->
  <section
    id="advantages"
    class="py-16 md:py-32 lg:grid lg:grid-cols-[7fr_5fr] lg:items-stretch lg:gap-12"
    aria-labelledby="advantages-title"
  >
    <div class="px-5 md:px-10 lg:pl-[max(2.5rem,calc((100vw-85rem)/2+2.5rem))] lg:pr-0">
      <h2 id="advantages-title" v-wipe class="section-title">Почему сюда возвращаются</h2>

      <ul class="mt-12 grid gap-x-12 sm:grid-cols-2 lg:mt-16">
        <li v-for="(item, i) in advantages" :key="item.title" v-reveal="(i % 2) * 70" class="border-t border-ink/15 py-5 md:py-7 lg:pb-12">
          <h3 class="title-d">{{ item.title }}</h3>
          <p class="mt-2 max-w-[34ch] md:mt-3 leading-relaxed text-ink-soft">{{ item.text }}</p>
        </li>
      </ul>
    </div>

    <div v-photo class="cut-left ml-5 mt-12 overflow-hidden [--cut:3rem] md:ml-10 lg:relative lg:ml-0 lg:mt-0 lg:[--cut:7rem]">
      <NuxtImg
        :src="photos.coachBoard.src"
        :alt="photos.coachBoard.alt"
        sizes="xs:110vw sm:100vw lg:50vw hd:45vw"
        format="webp"
        quality="82"
        loading="eager"
        fetchpriority="low"
        class="block aspect-[5/4] w-full object-cover object-[50%_35%] lg:absolute lg:inset-0 lg:aspect-auto lg:h-full"
      />
    </div>
  </section>
</template>

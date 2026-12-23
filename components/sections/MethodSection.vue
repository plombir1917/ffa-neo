<script setup lang="ts">
import { photos } from '~/data/photos';

const principles = [
  {
    title: 'Играем через пас',
    text: 'Не выносим мяч подальше, а ищем открытого партнёра.',
  },
  {
    title: 'Сначала думать, потом бить',
    text: 'Обвести, отдать или подождать: выбирает ребёнок, а не тренер.',
  },
  {
    title: 'Режим важнее таланта',
    text: 'Разминка, регулярность и разбор ошибок.',
  },
];
</script>

<template>
  <section
    id="about"
    class="on-dark bg-neo-950 lg:grid lg:grid-cols-[53fr_47fr]"
    aria-labelledby="about-title"
  >
    <!-- Фото от края экрана; на десктопе занимает всю высоту блока -->
    <div class="lg:relative">
      <!-- шторка снаружи: фиолетовая грань вдоль среза (видна на десктопе) открывается вместе с фото -->
      <div v-photo class="overflow-hidden lg:absolute lg:inset-0">
        <div class="lg:h-full">
          <div class="lg:cut-right lg:h-full lg:bg-neo-500 lg:[--cut:17dvh]">
            <div class="overflow-hidden lg:cut-right lg:h-full lg:w-[calc(100%-1.75rem)]">
              <NuxtImg
                :src="photos.coachTalk.src"
                :alt="photos.coachTalk.alt"
                sizes="xs:110vw sm:100vw lg:60vw hd:55vw"
                format="webp"
                quality="82"
                loading="eager"
                fetchpriority="low"
                class="block aspect-[4/5] w-full object-cover object-[50%_30%] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:[@media(min-aspect-ratio:11/5)]:object-[50%_12%]"
              />
            </div>
          </div>
        </div>
      </div>
    </div>

    <div class="px-5 py-16 md:px-10 md:py-24 lg:py-32 lg:pl-8 xl:pl-10 lg:pr-[max(2.5rem,calc((100vw-85rem)/2+2.5rem))]">
      <h2 id="about-title" v-wipe class="section-title lg:text-[clamp(1.5rem,3.3vw,3.25rem)]">
        <!-- строки разбиты вручную, чтобы «школа» и «поле» не висели отдельно -->
        <span class="block">Барселонская</span> <span class="block">школа на</span> <span class="block">липецком поле</span>
      </h2>

      <ul class="mt-12 lg:mt-20">
        <li
          v-for="item in principles"
          :key="item.title"
          v-reveal
          class="border-t border-white/15 py-5 md:py-8 lg:py-10"
        >
          <h3 class="title-d text-neo-200">{{ item.title }}</h3>
          <p class="mt-2 max-w-[52ch] md:mt-3 text-[1.0625rem] leading-relaxed text-white/75">
            {{ item.text }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

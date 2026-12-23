<script setup lang="ts">
import { photos } from '~/data/photos';

const principles = [
  {
    title: 'Играем через пас',
    text: 'Не выносим мяч подальше, а ищем открытого партнёра. Так учат в Испании, и в детском возрасте это работает лучше всего.',
  },
  {
    title: 'Сначала думать, потом бить',
    text: 'На тренировке постоянно возникают ситуации, где надо выбрать: обвести, отдать или подождать. Выбирает ребёнок, а не тренер за него.',
  },
  {
    title: 'Режим важнее таланта',
    text: 'Разминка, регулярность, разбор ошибок. Скучная часть, без которой техника не закрепляется.',
  },
];
</script>

<template>
  <section
    id="about"
    class="on-dark bg-neo-950 lg:grid lg:grid-cols-[53fr_47fr]"
    aria-labelledby="about-title"
  >
    <!-- Фото от края экрана; на десктопе стоит на месте, пока рядом идёт текст -->
    <div class="lg:relative">
      <!-- фиолетовая грань вдоль среза, видна только на десктопе -->
      <div class="lg:cut-right lg:sticky lg:top-0 lg:h-dvh lg:bg-neo-500 lg:[--cut:17dvh]">
      <div v-photo class="overflow-hidden lg:cut-right lg:h-full lg:w-[calc(100%-1.75rem)]">
        <NuxtImg
          :src="photos.coachTalk.src"
          :alt="photos.coachTalk.alt"
          sizes="xs:110vw sm:100vw lg:60vw hd:55vw"
          format="webp"
          quality="82"
          loading="eager"
          class="block aspect-[4/5] w-full object-cover object-[50%_30%] sm:aspect-[4/3] lg:aspect-auto lg:h-full lg:[@media(min-aspect-ratio:11/5)]:object-[50%_12%]"
        />
      </div>
      </div>
    </div>

    <div class="px-5 py-16 md:px-10 md:py-24 lg:py-32 lg:pl-8 xl:pl-10 lg:pr-[max(2.5rem,calc((100vw-85rem)/2+2.5rem))]">
      <h2 id="about-title" v-wipe class="section-title max-md:text-[min(7vw,2.5rem)] lg:text-[clamp(1.5rem,3.3vw,3.25rem)]">
        Барселонская школа, приспособленная под наш менталитет
      </h2>
      <p v-reveal="60" class="section-sub mt-7">
        Мы не копируем чужую программу дословно. От испанской школы взяли принципы игры, всё
        остальное собрали под то, как живут и тренируются дети в Липецке.
      </p>

      <ul class="mt-12 lg:mt-20">
        <li
          v-for="item in principles"
          :key="item.title"
          v-reveal
          class="border-t border-white/15 py-8 lg:py-10"
        >
          <h3 class="title-d text-neo-200">{{ item.title }}</h3>
          <p class="mt-3 max-w-[52ch] text-[1.0625rem] leading-relaxed text-white/75">
            {{ item.text }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>

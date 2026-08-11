<script setup lang="ts">
import type { Photo } from '~/data/photos'

/**
 * Слот под фотографию.
 *
 * Если фото передано — показывает его, обрезая по заданным пропорциям.
 * Если нет — рисует фирменную плашку с подсказкой, какой кадр сюда нужен,
 * поэтому недостающие снимки видно сразу и вёрстка при их появлении не поедет.
 */
withDefaults(
  defineProps<{
    /** объект из `data/photos.ts`: путь и описание сразу вместе */
    photo?: Photo
    /** что за кадр нужен, если фото ещё нет */
    hint?: string
    /** CSS aspect-ratio, например '4/5' */
    ratio?: string
    sizes?: string
    /** для картинки первого экрана: грузим сразу и с высоким приоритетом */
    priority?: boolean
  }>(),
  { ratio: '4/5', sizes: '100vw md:50vw' },
)
</script>

<template>
  <figure class="relative overflow-hidden bg-neo-800" :style="{ aspectRatio: ratio }">
    <!--
      Все кадры грузятся сразу, а не по мере подхода к экрану: заставка держится,
      пока они не догрузятся, поэтому дальше страница листается без дозагрузок.
      Ленивая загрузка здесь сломала бы саму идею — картинка ниже экрана
      не начала бы качаться, и ждать её было бы нечего.
    -->
    <NuxtImg
      v-if="photo"
      :src="photo.src"
      :alt="photo.alt"
      :sizes="sizes"
      loading="eager"
      :fetchpriority="priority ? 'high' : undefined"
      :preload="priority"
      format="webp"
      quality="80"
      class="h-full w-full object-cover"
    />

    <template v-else>
      <PitchPattern class="text-white" :opacity="0.16" />
      <span class="absolute inset-3 border border-white/12" aria-hidden="true" />
      <figcaption
        class="absolute bottom-5 left-5 right-5 text-[10px] font-bold uppercase leading-tight tracking-[0.18em] text-white/40"
      >
        {{ hint || 'фото академии' }}
      </figcaption>
    </template>
  </figure>
</template>

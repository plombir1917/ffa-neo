<script setup lang="ts">
import { marqueeWords as words } from '~/data/site'

/**
 * Длительность цикла считается из содержимого, а не задана числом.
 *
 * Анимация всегда прокручивает ленту ровно на половину её ширины, поэтому при
 * фиксированных 42 секундах каждое новое слово ускоряло бы строку — с двумя десятками
 * слов она бы просто мелькала. Коэффициенты подобраны по исходному виду строки:
 * примерно полсекунды на знак плюс постоянная добавка на отступы и значок мяча.
 */
const durationSec = computed(() => {
  const chars = words.reduce((sum, word) => sum + word.length, 0)
  return Math.round(chars * 0.45 + words.length * 2.64)
})
</script>

<template>
  <div class="overflow-hidden bg-neo-600 py-4 md:py-5" aria-hidden="true">
    <div
      class="flex w-max animate-marquee"
      :style="{ animationDuration: `${durationSec}s` }"
    >
      <!-- две одинаковые ленты подряд, чтобы цикл был бесшовным -->
      <div v-for="copy in 2" :key="copy" class="flex shrink-0 items-center">
        <!--
          Отступ по краям — половина промежутка до мяча: иначе между словом и
          мячом получается один зазор, а между мячом и следующим словом — два
          сложенных, и лента идёт рвано.

          Мяч лежит в проекте (`public/images/ball.svg`, CC0 с Викисклада),
          а не тянется из интернета: лента — часть первого экрана.
        -->
        <span
          v-for="(word, i) in words"
          :key="`${copy}-${i}`"
          class="flex items-center gap-7 whitespace-nowrap px-3.5 text-lg font-extrabold uppercase tracking-[-0.01em] text-white md:text-xl"
        >
          {{ word }}
          <img
            src="/images/ball.svg"
            alt=""
            width="20"
            height="20"
            class="h-5 w-5 shrink-0 opacity-90"
          >
        </span>
      </div>
    </div>
  </div>
</template>

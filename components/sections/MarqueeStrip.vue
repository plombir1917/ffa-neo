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
        <span
          v-for="(word, i) in words"
          :key="`${copy}-${i}`"
          class="flex items-center gap-7 whitespace-nowrap px-7 text-lg font-extrabold uppercase tracking-[-0.01em] text-white md:text-xl"
        >
          {{ word }}
          <svg class="h-4 w-4 shrink-0 text-white/45" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="9.5" stroke="currentColor" stroke-width="1.6" />
            <path
              d="M12 6.5 15.5 9l-1.3 4h-4.4L8.5 9 12 6.5ZM12 2.5v4M4.5 8.5 8.5 9M19.5 8.5 15.5 9M9.8 13l-2.3 3.4M14.2 13l2.3 3.4"
              stroke="currentColor"
              stroke-width="1.4"
              stroke-linejoin="round"
            />
          </svg>
        </span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { site } from '~/data/site'

const words = [site.slogan, site.name, site.tagline, 'Липецк', 'С 3 лет']
</script>

<template>
  <div class="border-y border-white/10 bg-neo-600 py-4 md:py-5" aria-hidden="true">
    <div class="flex w-max animate-marquee">
      <!-- две одинаковые ленты подряд — чтобы цикл был бесшовным -->
      <div v-for="copy in 2" :key="copy" class="flex shrink-0 items-center">
        <span
          v-for="(word, i) in words"
          :key="`${copy}-${i}`"
          class="flex items-center gap-8 whitespace-nowrap px-8 font-display text-lg font-bold uppercase tracking-[0.06em] text-white md:text-2xl"
        >
          {{ word }}
          <svg class="h-4 w-4 shrink-0 text-white/45 md:h-5 md:w-5" viewBox="0 0 24 24" fill="none">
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

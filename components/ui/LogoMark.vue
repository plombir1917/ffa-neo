<script setup lang="ts">
/**
 * Знак академии: щит с полем внутри — упрощённая векторная версия логотипа.
 * Инлайновый SVG, чтобы был чётким на любом DPR и красился темой.
 */
withDefaults(
  defineProps<{
    /** `full` — знак + название, `mark` — только щит */
    variant?: 'full' | 'mark'
    /** на тёмном фоне текст белый, на светлом — чернильный */
    theme?: 'light' | 'dark'
  }>(),
  { variant: 'full', theme: 'dark' },
)
</script>

<template>
  <span class="inline-flex items-center gap-2.5">
    <svg
      class="h-9 w-auto shrink-0 md:h-10"
      viewBox="0 0 64 76"
      fill="none"
      role="img"
      aria-label="Логотип футбольной академии НЕО"
    >
      <path
        d="M8 2h48a6 6 0 0 1 6 6v36c0 14-14 24-30 30C16 68 2 58 2 44V8a6 6 0 0 1 6-6Z"
        fill="url(#neo-shield)"
        stroke="currentColor"
        stroke-opacity="0.35"
        stroke-width="2"
      />
      <!-- поле с разметкой, как внутри оригинального щита -->
      <rect x="19" y="19" width="26" height="38" rx="4" stroke="#fff" stroke-width="1.6" />
      <path d="M19 38h26" stroke="#fff" stroke-width="1.6" />
      <circle cx="32" cy="38" r="5" stroke="#fff" stroke-width="1.6" />
      <path d="M26 19v5h12v-5M26 57v-5h12v5" stroke="#fff" stroke-width="1.6" />
      <!-- траектории паса -->
      <path
        d="M25 31c4 3 9 2 12-2"
        stroke="#fff"
        stroke-opacity="0.65"
        stroke-width="1.4"
        stroke-dasharray="2 2.5"
        stroke-linecap="round"
      />
      <path
        d="M39 45c-4 3-9 2-12-2"
        stroke="#fff"
        stroke-opacity="0.65"
        stroke-width="1.4"
        stroke-dasharray="2 2.5"
        stroke-linecap="round"
      />
      <defs>
        <linearGradient id="neo-shield" x1="4" y1="2" x2="58" y2="74" gradientUnits="userSpaceOnUse">
          <stop stop-color="#6422C8" />
          <stop offset="1" stop-color="#2C0F56" />
        </linearGradient>
      </defs>
    </svg>

    <span v-if="variant === 'full'" class="flex flex-col leading-none">
      <span
        class="font-display text-xl font-bold tracking-tight md:text-2xl"
        :class="theme === 'dark' ? 'text-white' : 'text-ink'"
      >НЕО</span>
      <span
        class="mt-1 text-[9px] font-semibold uppercase tracking-[0.16em] md:text-[10px]"
        :class="theme === 'dark' ? 'text-white/55' : 'text-ink-muted'"
      >Академия будущего</span>
    </span>
  </span>
</template>

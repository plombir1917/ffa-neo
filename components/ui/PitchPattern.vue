<script setup lang="ts">
/**
 * Фоновый мотив: разметка поля и пунктирные траектории паса — как внутри логотипа-щита.
 * Декоративный, от скринридеров скрыт. Цвет наследуется от родителя через currentColor.
 */
withDefaults(defineProps<{ opacity?: number }>(), { opacity: 0.1 })
</script>

<template>
  <svg
    class="pointer-events-none absolute inset-0 h-full w-full"
    :style="{ opacity }"
    viewBox="0 0 400 300"
    preserveAspectRatio="xMidYMid slice"
    fill="none"
    aria-hidden="true"
  >
    <g stroke="currentColor" stroke-width="1">
      <rect x="20" y="20" width="360" height="260" rx="4" />
      <path d="M200 20v260" />
      <circle cx="200" cy="150" r="46" />
      <path d="M20 90h56v120H20M380 90h-56v120h56" />
      <path d="M20 40h20v-20M380 40h-20v-20M20 260h20v20M380 260h-20v20" />
    </g>

    <!-- траектории паса и перемещений -->
    <g stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 7" stroke-linecap="round">
      <path d="M96 210c40 18 92 4 120-34" />
      <path d="M304 96c-40-18-92-4-120 34" />
      <path d="M150 60c50 6 84 40 96 84" />
    </g>

    <g fill="currentColor">
      <circle cx="96" cy="210" r="3" />
      <circle cx="304" cy="96" r="3" />
      <circle cx="150" cy="60" r="3" />
    </g>
  </svg>
</template>

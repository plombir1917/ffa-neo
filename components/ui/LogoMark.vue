<script setup lang="ts">
/**
 * Логотип академии.
 *
 * Используется настоящий знак: `public/images/logo-mark.png` — это `logo.jpg`,
 * обрезанный по щиту и с вырезанным фоном, чтобы он ложился на любую подложку.
 * На странице — лёгкая копия `logo-mark.webp`, она весит 1/30 от PNG.
 * Исходник остался нетронутым, он идёт в favicon и OG-картинку.
 */
withDefaults(
  defineProps<{
    /** `full` — знак и название рядом, `mark` — только щит */
    variant?: 'full' | 'mark';
    /** на тёмной подложке текст белый, на светлой — чернильный */
    theme?: 'light' | 'dark';
  }>(),
  { variant: 'full', theme: 'dark' },
);
</script>

<template>
  <span class="inline-flex items-center">
    <img
      src="/images/logo-mark.webp"
      alt="Футбольная академия будущего «НЕО»"
      width="182"
      height="240"
      class="h-20 w-auto shrink-0 md:h-20"
      decoding="async"
    />
  </span>
</template>

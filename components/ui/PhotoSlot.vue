<script setup lang="ts">
/**
 * Слот под фотографию.
 *
 * Пока реальных снимков нет — рисует фирменную заглушку с подсказкой, какое фото сюда нужно.
 * Как только фотография появится: положить файл в `public/images/` и указать путь в `src`
 * (обычно через данные в `data/`). Пропорции заданы заранее, поэтому вёрстка не поедет.
 */
withDefaults(
  defineProps<{
    src?: string
    alt?: string
    /** подсказка для заглушки: что за кадр здесь должен быть */
    hint?: string
    /** CSS aspect-ratio, например '4/5' */
    ratio?: string
    sizes?: string
    /** для LCP-картинки в первом экране */
    priority?: boolean
  }>(),
  { ratio: '4/5', sizes: '100vw md:50vw', alt: '' },
)
</script>

<template>
  <figure
    class="relative overflow-hidden rounded-[1.75rem] bg-neo-900"
    :style="{ aspectRatio: ratio }"
  >
    <NuxtImg
      v-if="src"
      :src="src"
      :alt="alt"
      :sizes="sizes"
      :loading="priority ? 'eager' : 'lazy'"
      :fetchpriority="priority ? 'high' : undefined"
      :preload="priority"
      class="h-full w-full object-cover"
    />

    <template v-else>
      <div
        class="absolute inset-0 bg-[linear-gradient(140deg,var(--color-neo-500)_0%,var(--color-neo-800)_55%,var(--color-neo-950)_100%)]"
      />
      <PitchPattern class="text-white" :opacity="0.14" />
      <figcaption
        class="absolute inset-x-0 bottom-0 flex items-end gap-2 p-4 text-[11px] font-semibold uppercase leading-tight tracking-[0.12em] text-white/60"
      >
        <svg class="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="18" height="14" rx="3" stroke="currentColor" stroke-width="1.6" />
          <circle cx="9" cy="10" r="1.8" stroke="currentColor" stroke-width="1.6" />
          <path d="m4 17 5-4.5 4.5 4 3-2.5L21 18" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
        </svg>
        <span>{{ hint || 'фото академии' }}</span>
      </figcaption>
    </template>
  </figure>
</template>

<script setup lang="ts">
/** Единая шапка секции: надзаголовок, заголовок и подзаголовок в общем ритме. */
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle?: string
    /** id для aria-labelledby родительской секции */
    titleId?: string
    align?: 'left' | 'center'
  }>(),
  { align: 'left' },
)
</script>

<template>
  <div
    v-reveal
    class="flex flex-col gap-4"
    :class="align === 'center' ? 'items-center text-center' : 'items-start'"
  >
    <span v-if="eyebrow" class="eyebrow">
      <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
      {{ eyebrow }}
    </span>

    <h2 :id="titleId" class="section-title">
      <slot name="title">{{ title }}</slot>
    </h2>

    <p v-if="subtitle || $slots.subtitle" class="section-sub" :class="align === 'center' && 'mx-auto'">
      <slot name="subtitle">{{ subtitle }}</slot>
    </p>
  </div>
</template>

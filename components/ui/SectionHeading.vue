<script setup lang="ts">
/** Шапка секции. Надзаголовок и подзаголовок необязательны — не в каждой секции они нужны. */
withDefaults(
  defineProps<{
    eyebrow?: string
    title: string
    subtitle?: string
    titleId?: string
    align?: 'left' | 'center'
  }>(),
  { align: 'left' },
)
</script>

<template>
  <div
    v-reveal
    class="flex flex-col"
    :class="align === 'center' ? 'items-center text-center' : 'items-start'"
  >
    <span v-if="eyebrow" class="eyebrow mb-5">{{ eyebrow }}</span>

    <h2 :id="titleId" class="section-title max-w-[16ch]">
      <slot name="title">{{ title }}</slot>
    </h2>

    <p v-if="subtitle" class="section-sub mt-5" :class="align === 'center' && 'mx-auto'">
      {{ subtitle }}
    </p>
  </div>
</template>

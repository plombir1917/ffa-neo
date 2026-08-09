<script setup lang="ts">
/** Кнопка-ссылка или кнопка-действие с фирменными вариантами оформления. */
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'light' | 'ghost' | 'outline'
    size?: 'md' | 'lg'
    /** внешняя ссылка или якорь — тогда рендерим <a> */
    href?: string
    /** внутренний маршрут — тогда рендерим <NuxtLink> */
    to?: string
    type?: 'button' | 'submit'
    disabled?: boolean
    /** показать стрелку, уезжающую вправо при наведении */
    arrow?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button', arrow: false },
)

const tag = computed(() => (props.to ? resolveComponent('NuxtLink') : props.href ? 'a' : 'button'))

const classes = computed(() => [
  'btn group',
  `btn-${props.variant}`,
  props.size === 'lg' && 'btn-lg',
])
</script>

<template>
  <component
    :is="tag"
    :class="classes"
    :to="to"
    :href="href"
    :type="to || href ? undefined : type"
    :disabled="to || href ? undefined : disabled"
  >
    <slot />
    <svg
      v-if="arrow"
      class="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M5 12h14M13 6l6 6-6 6"
        stroke="currentColor"
        stroke-width="2"
        stroke-linecap="round"
        stroke-linejoin="round"
      />
    </svg>
  </component>
</template>

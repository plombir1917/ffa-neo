<script setup lang="ts">
/** Кнопка-ссылка или кнопка-действие с фирменными вариантами оформления. */
const props = withDefaults(
  defineProps<{
    variant?: 'primary' | 'light' | 'ghost' | 'outline'
    size?: 'md' | 'lg'
    href?: string
    to?: string
    type?: 'button' | 'submit'
    disabled?: boolean
  }>(),
  { variant: 'primary', size: 'md', type: 'button' },
)

const tag = computed(() => (props.to ? resolveComponent('NuxtLink') : props.href ? 'a' : 'button'))
</script>

<template>
  <component
    :is="tag"
    class="btn"
    :class="[`btn-${variant}`, size === 'lg' && 'btn-lg']"
    :to="to"
    :href="href"
    :type="to || href ? undefined : type"
    :disabled="to || href ? undefined : disabled"
  >
    <slot />
  </component>
</template>

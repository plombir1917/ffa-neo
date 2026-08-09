<script setup lang="ts">
/** Аккордеон вопрос-ответ. Управляется с клавиатуры, раскрывается через grid-rows. */
const props = defineProps<{ question: string; answer: string; open?: boolean; index: number }>()
const emit = defineEmits<{ toggle: [] }>()

const panelId = computed(() => `faq-panel-${props.index}`)
const buttonId = computed(() => `faq-button-${props.index}`)
</script>

<template>
  <div class="border-b border-ink/15">
    <h3>
      <button
        :id="buttonId"
        type="button"
        class="flex w-full items-baseline justify-between gap-6 py-5 text-left"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="emit('toggle')"
      >
        <span class="text-lg font-bold transition-colors" :class="open ? 'text-neo-600' : 'text-ink'">
          {{ question }}
        </span>
        <span
          class="shrink-0 text-xl font-bold leading-none"
          :class="open ? 'text-neo-600' : 'text-ink-muted'"
          aria-hidden="true"
        >{{ open ? '–' : '+' }}</span>
      </button>
    </h3>

    <div
      :id="panelId"
      role="region"
      :aria-labelledby="buttonId"
      class="grid transition-all duration-400 ease-[var(--ease-quint)]"
      :class="open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
    >
      <div class="overflow-hidden">
        <p class="max-w-[68ch] pb-5 pr-8 text-[0.9375rem] leading-relaxed text-ink-soft">
          {{ answer }}
        </p>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
/** Аккордеон вопрос-ответ. Управляется с клавиатуры, анимирует раскрытие через grid-rows. */
const props = defineProps<{ question: string; answer: string; open?: boolean; index: number }>()
const emit = defineEmits<{ toggle: [] }>()

const panelId = computed(() => `faq-panel-${props.index}`)
const buttonId = computed(() => `faq-button-${props.index}`)
</script>

<template>
  <div
    class="border-b border-ink/10 transition-colors"
    :class="open && 'border-neo-500/30'"
  >
    <h3>
      <button
        :id="buttonId"
        type="button"
        class="flex w-full items-center justify-between gap-6 py-6 text-left"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="emit('toggle')"
      >
        <span
          class="font-display text-base font-semibold transition-colors md:text-lg"
          :class="open ? 'text-neo-600' : 'text-ink'"
        >{{ question }}</span>

        <span
          class="grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300"
          :class="open ? 'rotate-45 border-neo-500 bg-neo-600 text-white' : 'border-ink/15 text-ink-soft'"
          aria-hidden="true"
        >
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none">
            <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="2" stroke-linecap="round" />
          </svg>
        </span>
      </button>
    </h3>

    <div
      :id="panelId"
      role="region"
      :aria-labelledby="buttonId"
      class="grid transition-all duration-500 ease-[var(--ease-quint)]"
      :class="open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
    >
      <div class="overflow-hidden">
        <p class="max-w-[65ch] pb-6 pr-12 text-ink-soft">{{ answer }}</p>
      </div>
    </div>
  </div>
</template>

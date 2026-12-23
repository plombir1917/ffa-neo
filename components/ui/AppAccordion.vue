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
        class="flex w-full items-center justify-between gap-6 py-6 text-left"
        :aria-expanded="open"
        :aria-controls="panelId"
        @click="emit('toggle')"
      >
        <span class="text-lg font-bold leading-snug transition-colors md:text-xl" :class="open ? 'text-neo-600' : 'text-ink'">
          {{ question }}
        </span>
        <!-- плюс поворачивается в минус -->
        <span class="relative size-5 shrink-0" :class="open ? 'text-neo-600' : 'text-ink-muted'" aria-hidden="true">
          <span class="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current" />
          <span
            class="absolute left-0 top-1/2 h-0.5 w-full -translate-y-1/2 bg-current transition-transform duration-500 ease-[var(--ease-quint)]"
            :class="!open && 'rotate-90'"
          />
        </span>
      </button>
    </h3>

    <div
      :id="panelId"
      role="region"
      :aria-labelledby="buttonId"
      class="grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-quint)]"
      :class="open ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'"
    >
      <div class="overflow-hidden">
        <p class="max-w-[68ch] pb-7 pr-8 text-[1.0625rem] leading-relaxed text-ink-soft">
          {{ answer }}
        </p>
      </div>
    </div>
  </div>
</template>

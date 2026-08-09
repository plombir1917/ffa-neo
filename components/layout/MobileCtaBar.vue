<script setup lang="ts">
import { site } from '~/data/site'

const { y } = useWindowScroll()
/** Показываем, только когда первый экран с кнопками уже прокручен */
const visible = computed(() => y.value > 700)
</script>

<template>
  <Transition
    enter-active-class="transition-transform duration-400 ease-[var(--ease-quint)]"
    leave-active-class="transition-transform duration-300 ease-[var(--ease-quint)]"
    enter-from-class="translate-y-full"
    leave-to-class="translate-y-full"
  >
    <div
      v-show="visible"
      class="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-neo-950/92 p-3 backdrop-blur-xl lg:hidden"
    >
      <div class="flex gap-2.5">
        <BaseButton :href="site.phone.href" variant="ghost" class="flex-1">
          <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          Позвонить
        </BaseButton>
        <BaseButton href="#zapis" variant="primary" class="flex-[1.4]">
          Записаться
        </BaseButton>
      </div>
    </div>
  </Transition>
</template>

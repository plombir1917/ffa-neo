<script setup lang="ts">
import { nav, site } from '~/data/site'

const { y } = useWindowScroll()
const scrolled = computed(() => y.value > 24)

const menuOpen = ref(false)
const route = useRoute()

/** На внутренних страницах шапка всегда «плотная» — под ней нет тёмного героя. */
const solid = computed(() => scrolled.value || route.path !== '/')

function close() {
  menuOpen.value = false
}

onKeyStroke('Escape', () => {
  if (menuOpen.value) close()
})

// Меню открыто на весь экран — фон под ним скроллиться не должен
watch(menuOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : ''
})

onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = ''
})

/** Якорные ссылки работают и с внутренних страниц */
const link = (href: string) => (route.path === '/' ? href : `/${href}`)
</script>

<template>
  <header
    class="on-dark fixed inset-x-0 top-0 z-50 transition-all duration-500 ease-[var(--ease-quint)]"
    :class="solid ? 'bg-neo-950/85 backdrop-blur-xl shadow-[0_1px_0_0_rgba(255,255,255,0.08)]' : 'bg-transparent'"
  >
    <div class="container-neo flex h-[4.5rem] items-center justify-between gap-6 md:h-20">
      <NuxtLink to="/" class="shrink-0" aria-label="На главную" @click="close">
        <LogoMark />
      </NuxtLink>

      <nav class="hidden items-center gap-8 lg:flex" aria-label="Основная навигация">
        <a
          v-for="item in nav"
          :key="item.href"
          :href="link(item.href)"
          class="relative text-sm font-semibold text-white/70 transition-colors hover:text-white"
        >
          {{ item.label }}
        </a>
      </nav>

      <div class="hidden items-center gap-4 lg:flex">
        <a
          :href="site.phone.href"
          class="text-sm font-bold text-white transition-opacity hover:opacity-80"
        >{{ site.phone.display }}</a>
        <BaseButton href="#zapis" variant="primary">Записаться</BaseButton>
      </div>

      <!-- Мобильная шапка -->
      <div class="flex items-center gap-2 lg:hidden">
        <a
          :href="site.phone.href"
          class="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
          aria-label="Позвонить в академию"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <path
              d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"
              stroke="currentColor"
              stroke-width="1.6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </a>

        <button
          type="button"
          class="grid h-11 w-11 place-items-center rounded-full border border-white/20 text-white"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="menuOpen = !menuOpen"
        >
          <span class="relative block h-4 w-5">
            <span
              class="absolute left-0 h-0.5 w-5 bg-current transition-all duration-300"
              :class="menuOpen ? 'top-1/2 rotate-45' : 'top-0.5'"
            />
            <span
              class="absolute left-0 top-1/2 h-0.5 w-5 -translate-y-1/2 bg-current transition-opacity duration-200"
              :class="menuOpen && 'opacity-0'"
            />
            <span
              class="absolute left-0 h-0.5 w-5 bg-current transition-all duration-300"
              :class="menuOpen ? 'top-1/2 -rotate-45' : 'bottom-0.5'"
            />
          </span>
        </button>
      </div>
    </div>

    <!-- Полноэкранное меню -->
    <Transition
      enter-active-class="transition-all duration-300 ease-[var(--ease-quint)]"
      leave-active-class="transition-all duration-200"
      enter-from-class="opacity-0 -translate-y-2"
      leave-to-class="opacity-0"
    >
      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="surface-dark absolute inset-x-0 top-full border-t border-white/10 lg:hidden"
      >
        <nav class="container-neo flex flex-col py-4" aria-label="Мобильная навигация">
          <a
            v-for="item in nav"
            :key="item.href"
            :href="link(item.href)"
            class="border-b border-white/8 py-4 font-display text-lg font-semibold text-white"
            @click="close"
          >{{ item.label }}</a>

          <BaseButton href="#zapis" variant="primary" size="lg" class="mt-6 mb-2" arrow @click="close">
            Записаться на занятие
          </BaseButton>
        </nav>
      </div>
    </Transition>
  </header>
</template>

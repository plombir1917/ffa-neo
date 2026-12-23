<script setup lang="ts">
import { nav, site } from '~/data/site';

const scrolled = useScrolledPast(24);
const menuOpen = ref(false);
const route = useRoute();

/** На внутренних страницах шапка всегда плотная: под ней нет тёмного героя */
const solid = computed(
  () => scrolled.value || menuOpen.value || route.path !== '/',
);

/**
 * Анимацию фона включаем через два кадра после монтирования: иначе при перезагрузке
 * страницы в прокрученном состоянии шапка заметно «проявлялась» из прозрачной.
 */
const animate = ref(false);
onMounted(() => {
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      animate.value = true;
    }),
  );
});

function close() {
  menuOpen.value = false;
}

onKeyStroke('Escape', () => {
  if (menuOpen.value) close();
});

// Меню открыто на весь экран, фон под ним скроллиться не должен
watch(menuOpen, (open) => {
  if (import.meta.client) document.body.style.overflow = open ? 'hidden' : '';
});

onBeforeUnmount(() => {
  if (import.meta.client) document.body.style.overflow = '';
});

/** Якорные ссылки работают и с внутренних страниц */
const link = (href: string) => (route.path === '/' ? href : `/${href}`);
</script>

<template>
  <header
    class="on-dark fixed inset-x-0 top-0 z-50"
    :class="[
      animate && 'transition-[background-color,border-color] duration-500',
      solid
        ? 'border-b border-white/10 bg-neo-950'
        : 'border-b border-transparent bg-transparent',
    ]"
  >
    <div
      class="container-neo flex h-[4.5rem] items-center justify-between gap-6 md:h-[4.75rem]"
    >
      <!--
        flex обязателен: внутри ссылки знак — строчный элемент, под ним появляется
        место под выносные элементы шрифта, ссылка становится выше картинки, и та
        уезжает вверх от центра шапки. flex убирает строку целиком.
      -->
      <a
        :href="link('#top')"
        class="flex items-center"
        aria-label="На главную"
        @click="close"
      >
        <LogoMark />
      </a>

      <nav
        class="hidden items-center gap-7 lg:flex"
        aria-label="Основная навигация"
      >
        <a
          v-for="item in nav"
          :key="item.href"
          :href="link(item.href)"
          class="text-sm font-semibold text-white/70 transition-colors hover:text-white"
          >{{ item.label }}</a
        >
      </nav>

      <div class="hidden items-center gap-5 lg:flex">
        <a
          :href="site.phone.href"
          class="text-base font-bold text-white transition-colors hover:text-neo-200"
          >{{ site.phone.display }}</a
        >
        <BaseButton href="#zapis" variant="primary">Записаться</BaseButton>
      </div>

      <!-- Мобильная шапка -->
      <div class="flex items-center gap-2 lg:hidden">
        <a
          :href="site.phone.href"
          class="grid h-11 w-11 place-items-center rounded-btn border border-white/25 text-white"
          aria-label="Позвонить в академию"
        >
          <svg
            class="h-5 w-5"
            viewBox="0 0 24 24"
            fill="none"
            aria-hidden="true"
          >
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
          class="grid h-11 w-11 place-items-center rounded-btn border border-white/25 text-white"
          :aria-expanded="menuOpen"
          aria-controls="mobile-menu"
          :aria-label="menuOpen ? 'Закрыть меню' : 'Открыть меню'"
          @click="menuOpen = !menuOpen"
        >
          <span class="relative block h-3.5 w-5">
            <span
              class="absolute left-0 h-px w-5 bg-current transition-all duration-300"
              :class="menuOpen ? 'top-1/2 rotate-45' : 'top-0'"
            />
            <span
              class="absolute left-0 top-1/2 h-px w-5 bg-current transition-opacity duration-200"
              :class="menuOpen && 'opacity-0'"
            />
            <span
              class="absolute left-0 h-px w-5 bg-current transition-all duration-300"
              :class="menuOpen ? 'top-1/2 -rotate-45' : 'bottom-0'"
            />
          </span>
        </button>
      </div>
    </div>

    <!-- Меню на мобильных -->
    <Transition name="menu">
      <div
        v-if="menuOpen"
        id="mobile-menu"
        class="absolute inset-x-0 top-full h-[calc(100dvh-4.5rem)] overflow-y-auto bg-neo-950 lg:hidden"
      >
        <nav
          class="container-neo flex flex-col py-2"
          aria-label="Мобильная навигация"
        >
          <a
            v-for="(item, i) in nav"
            :key="item.href"
            :href="link(item.href)"
            :style="{ '--step': i }"
            class="menu-item border-b border-white/12 py-4 font-display text-2xl leading-tight tracking-[-0.01em] text-white"
            @click="close"
            >{{ item.label }}</a
          >

          <BaseButton
            href="#zapis"
            variant="primary"
            size="lg"
            class="menu-item my-5"
            :style="{ '--step': nav.length }"
            @click="close"
          >
            Записаться на тренировку
          </BaseButton>
        </nav>
      </div>
    </Transition>
  </header>
</template>

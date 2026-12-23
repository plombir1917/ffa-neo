<script setup lang="ts">
/**
 * Полноэкранная заставка при заходе на сайт — повторяет рекламный лейаут академии:
 * крупное «НЕО» на глубоком фиолетовом свечении, тэглайн снизу и полоса между ними
 * (см. docs/brand/loader-reference.png).
 *
 * Полоса показывает настоящую загрузку: доля картинок страницы, которые уже скачаны,
 * плюс шрифты. Дошла до конца — заставка сразу уходит.
 *
 * Живёт в app.vue, а не в layout, поэтому не размонтируется при переходах между
 * / и /privacy внутри SPA и не всплывает повторно, пока не будет настоящей
 * перезагрузки страницы.
 */
/** Полоса не едет быстрее: даже из кеша заставка видна около секунды, а не мелькает. */
const FULL_SWEEP_MS = 1_100;

/** Столько от открытия страницы ждём нижние секции; дальше они догружаются уже без заставки. */
const PAGE_WAIT_MS = 4_000;

/** Предел ожидания первого экрана и шрифтов на совсем плохой связи. */
const HERO_WAIT_MS = 10_000;

/** Доля полосы, которую она проходит в CSS, пока грузится сам скрипт. */
const SCRIPT_SHARE = 0.15;

// Фон зашит прямо в разметку: он виден с первого кадра и не подгружается поверх заставки.
// Импорт только на сервере, чтобы те же 24 КБ не попали ещё и в скрипт: в браузере
// берём адрес из готовой разметки, иначе Vue при запуске сотрёт картинку.
const background = import.meta.server
  ? (await import('~/assets/images/loader-bg.webp?inline')).default
  : document.querySelector<HTMLImageElement>('.site-loader img')?.src;

// Vue не разрешает <style> прямо в шаблоне компонента (даже внутри <noscript>) —
// это «тег с побочным эффектом». Кладём фолбэк в <head> через useHead: без JS
// заставку некому скрыть, а так сайт всё равно останется доступен.
useHead({
  noscript: [
    { innerHTML: '<style>.site-loader{display:none!important}</style>' },
  ],
});

const visible = ref(true);
const bar = ref<HTMLElement | null>(null);
let frame = 0;

/** Картинка скачана (или сломалась: одна битая не повод держать заставку). */
const loaded = (img: HTMLImageElement) =>
  img.complete
    ? Promise.resolve()
    : new Promise<void>((resolve) => {
        img.addEventListener('load', () => resolve(), { once: true });
        img.addEventListener('error', () => resolve(), { once: true });
      });

onMounted(() => {
  const track = bar.value;
  if (!track) return;

  // Тело не должно скроллиться под заставкой — иначе после её исчезновения
  // страница окажется не в том месте, если за эти секунды случайно свайпнули.
  document.body.style.overflow = 'hidden';

  // Ленивые картинки браузер не начнёт качать, пока до них не долистают:
  // ждать их нельзя, заставка провисела бы до самого предела.
  const images = Array.from(document.images).filter((img) => img.loading !== 'lazy');
  const hero = document.querySelector<HTMLImageElement>('.hero-settle');

  const total = images.length + 1;
  let done = 0;
  let heroReady = false;

  for (const img of images) loaded(img).then(() => done++);
  // Шрифты и первый экран обязательны: без них страница под заставкой ещё не готова.
  Promise.allSettled([
    document.fonts?.ready.then(() => done++),
    hero && loaded(hero).then(() => hero.decode()),
  ]).then(() => (heroReady = true));

  // Подхватываем полосу там, куда её довела CSS-анимация.
  let shown = Number(getComputedStyle(track).getPropertyValue('--progress')) || 0;
  let last = performance.now();
  track.style.animation = 'none';

  const step = (now: number) => {
    const timeUp = now > HERO_WAIT_MS || (heroReady && now > PAGE_WAIT_MS);
    const ready = timeUp || (heroReady && done >= total);
    const goal = ready
      ? 1
      : Math.min(0.95, SCRIPT_SHARE + (1 - SCRIPT_SHARE) * (done / total));

    shown = Math.max(shown, Math.min(goal, shown + (now - last) / FULL_SWEEP_MS));
    last = now;
    track.style.setProperty('--progress', String(shown));

    if (shown < 1) {
      frame = requestAnimationFrame(step);
      return;
    }
    // По этому классу первый экран начинает своё движение (.hero-settle).
    document.documentElement.classList.add('loader-done');
    visible.value = false;
    document.body.style.overflow = '';
  };
  frame = requestAnimationFrame(step);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  document.body.style.overflow = '';
});
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    leave-active-class="transition-opacity duration-500"
    leave-to-class="opacity-0"
  >
    <div
      v-if="visible"
      class="site-loader on-dark fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#05000f] px-6"
      role="status"
    >
      <span class="sr-only">Загружаем сайт «НЕО»</span>

      <!--
        Картинка горизонтальная (2:1) — на портретных экранах object-cover пришлось бы
        растянуть её по высоте и обрезать почти всю ширину, оставив нечитаемый обрывок
        поля. На мобильных вписываем целиком (object-contain), пустые поля сверху/снизу
        сливаются с фоном контейнера, который уже почти того же тёмного оттенка.
      -->
      <img
        :src="background"
        alt=""
        decoding="sync"
        class="absolute inset-0 h-full w-full object-contain sm:object-cover"
        aria-hidden="true"
      >

      <!--
        Тёмная плашка поверх фото: без неё яркие неоновые линии поля спорят с текстом
        за внимание и местами перебивают контраст. Равномерный слой держит фон читаемым
        при любой обрезке object-cover, второй радиальный — дополнительно гасит именно
        зону под текстом, где неонового поля может оказаться больше всего.
      -->
      <div class="pointer-events-none absolute inset-0 bg-[#05000f]/60" aria-hidden="true" />
      <div
        class="pointer-events-none absolute inset-0 bg-[radial-gradient(48%_46%_at_50%_44%,rgba(5,0,15,0.6),transparent_75%)]"
        aria-hidden="true"
      />

      <div class="relative flex flex-col items-center text-center">
        <span
          class="text-7xl font-extrabold uppercase leading-none text-white sm:text-8xl md:text-9xl"
          style="
            text-shadow:
              0 0.06em 0 rgba(0, 0, 0, 0.55),
              0 0.16em 0.22em rgba(0, 0, 0, 0.5),
              0 0 0.9em rgba(168, 130, 255, 0.45);
          "
          >НЕО</span
        >

        <!-- полоса-ползунок на месте декоративного разделителя референса: ведёт её --progress от 0 до 1 -->
        <span
          ref="bar"
          class="loader-track relative mt-3 h-[3px] w-56 overflow-visible rounded-full bg-white/15 sm:w-72 md:w-80"
          aria-hidden="true"
        >
          <span
            class="loader-bar block h-full rounded-full bg-gradient-to-r from-neo-400 via-neo-200 to-neo-300"
          />
          <span
            class="loader-spark pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"
            style="
              box-shadow:
                0 0 12px 4px rgba(200, 170, 255, 0.85),
                0 0 24px 8px rgba(124, 58, 237, 0.5);
            "
          />
        </span>

        <span
          class="mt-6 max-w-[90vw] text-base font-bold uppercase tracking-[0.24em] text-white sm:text-xl md:text-2xl"
          style="
            text-shadow:
              0 0.08em 0 rgba(0, 0, 0, 0.45),
              0 0 0.6em rgba(120, 58, 237, 0.35);
          "
          >Футбольная академия будущего</span
        >
      </div>
    </div>
  </Transition>
</template>

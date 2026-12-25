<script setup lang="ts">
/**
 * Полноэкранная заставка при заходе на сайт — повторяет рекламный лейаут академии:
 * крупное «НЕО» на глубоком фиолетовом свечении, тэглайн снизу и полоса между ними
 * (см. docs/brand/loader-reference.png).
 *
 * Полоса показывает настоящую загрузку: шрифты и картинки шапки и первого экрана.
 * Остальные фото страницы ленивые, чтобы не отбирать канал у первого экрана; как только
 * заставка уходит, качаем их все сразу, и при прокрутке они уже на месте.
 *
 * Живёт в app.vue, а не в layout, поэтому не размонтируется при переходах между
 * / и /privacy внутри SPA и не всплывает повторно, пока не будет настоящей
 * перезагрузки страницы.
 */
/** Упругость полосы: она догоняет загрузку плавно, без рывков. Меньше — мягче и дольше. */
const SPRING = 5;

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
    { innerHTML: '<style>.site-loader{display:none!important}.hero-line>span,.hero-in{animation:none!important}</style>' },
  ],
});

const visible = ref(true);
/** Заставка ушла: по этому признаку выходит вопрос про cookie (CookieNotice). */
const loaderDone = useState('loader-done', () => false);
const bar = ref<HTMLElement | null>(null);
let frame = 0;

const block = (event: Event) => event.preventDefault();
function unblock() {
  window.removeEventListener('wheel', block);
  window.removeEventListener('touchmove', block);
}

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

  // Страница не должна уехать под заставкой от случайного свайпа. Именно события, а не
  // overflow: hidden — с ним полоса прокрутки пропадала, и страница потом дёргалась вбок.
  window.addEventListener('wheel', block, { passive: false });
  window.addEventListener('touchmove', block, { passive: false });

  const images = Array.from(document.querySelectorAll<HTMLImageElement>('header img, #top img'));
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
  let speed = 0;
  let last = performance.now();
  track.style.animation = 'none';

  const step = (now: number) => {
    const ready = now > HERO_WAIT_MS || (heroReady && done >= total);
    // Цель чуть дальше конца: полоса приходит к нему на ходу, а не ползёт последние проценты.
    const goal = ready
      ? 1.08
      : Math.min(0.95, SCRIPT_SHARE + (1 - SCRIPT_SHARE) * (done / total));

    const dt = Math.min((now - last) / 1000, 0.05);
    last = now;
    speed += (SPRING * SPRING * (goal - shown) - 2 * SPRING * speed) * dt;
    shown = Math.min(1, shown + Math.max(speed, 0) * dt);
    track.style.setProperty('--progress', String(shown));

    if (shown < 1) {
      frame = requestAnimationFrame(step);
      return;
    }
    // По этому классу первый экран начинает своё движение (.hero-settle).
    document.documentElement.classList.add('loader-done');
    visible.value = false;
    loaderDone.value = true;
    unblock();
    for (const img of document.querySelectorAll<HTMLImageElement>('main img[loading="lazy"]')) img.loading = 'eager';
  };
  frame = requestAnimationFrame(step);
});

onBeforeUnmount(() => {
  cancelAnimationFrame(frame);
  unblock();
});
</script>

<template>
  <!-- Уход: сначала гаснет надпись, потом заставка уезжает вверх косой шторкой (main.css) -->
  <Transition name="curtain" :duration="1300">
    <div
      v-if="visible"
      class="site-loader on-dark fixed inset-0 z-[100] flex items-center justify-center bg-[#05000f] px-6"
      role="status"
    >
      <span class="sr-only">Загружаем сайт «НЕО»</span>

      <!--
        Картинка горизонтальная (2:1). На телефоне поворачиваем поле вертикально: вписанное
        поперёк, оно становилось узкой полосой, и линии проходили прямо по надписи.
      -->
      <div class="absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          :src="background"
          alt=""
          decoding="sync"
          class="absolute left-1/2 top-1/2 h-auto w-[max(96dvh,215vw)] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 sm:left-0 sm:top-0 sm:h-full sm:w-full sm:translate-none sm:rotate-0 sm:object-cover"
        >
      </div>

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

      <div class="loader-text font-[Loader,Manrope,sans-serif] relative flex flex-col items-center text-center">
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
          class="mt-6 max-w-[90vw] text-sm font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em] text-white sm:text-xl md:text-2xl"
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

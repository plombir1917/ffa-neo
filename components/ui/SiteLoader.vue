<script setup lang="ts">
/**
 * Полноэкранная заставка на первых секундах захода на сайт — повторяет
 * рекламный лейаут академии: крупное «НЕО» с эффектом объёмных букв на глубоком
 * фиолетовом свечении, тэглайн снизу и полоса-разделитель между ними, которая
 * здесь становится настоящим индикатором загрузки (см. docs/brand/loader-reference.png).
 *
 * Живёт в app.vue, а не в layout, поэтому не размонтируется при переходах между
 * / и /privacy внутри SPA и не всплывает повторно, пока не будет настоящей
 * перезагрузки страницы.
 */
/** Минимум, сколько заставка висит в любом случае — под неё сверстана анимация полосы. */
const DURATION_MS = 3_000;

/**
 * Предел ожидания картинок и шрифтов. На медленном канале лучше показать страницу
 * с недогруженным низом, чем держать человека перед заставкой бесконечно.
 */
const MAX_WAIT_MS = 12_000;

// Vue не разрешает <style> прямо в шаблоне компонента (даже внутри <noscript>) —
// это «тег с побочным эффектом». Кладём фолбэк в <head> через useHead: без JS
// заставку некому скрыть, а так сайт всё равно останется доступен.
useHead({
  noscript: [
    { innerHTML: '<style>.site-loader{display:none!important}</style>' },
  ],
});

const visible = ref(true);
let cancelled = false;

/** Пауза, которую можно не ждать при размонтировании. */
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Ждёт, пока браузер докачает и раскодирует все картинки страницы.
 *
 * Считаем по `document.images`: разметка приходит с сервера целиком, поэтому
 * к моменту гидрации в DOM уже есть все `<img>` — и первого экрана, и нижних секций.
 * Ошибки намеренно проглатываем: одна битая картинка не повод держать заставку.
 */
async function waitForImages() {
  const images = Array.from(document.images);

  await Promise.all(
    images.map(
      (img) =>
        img.complete
        || new Promise<void>((resolve) => {
          img.addEventListener('load', () => resolve(), { once: true });
          img.addEventListener('error', () => resolve(), { once: true });
        }),
    ),
  );

  // Декодирование — отдельный этап: без него первый показ картинки при прокрутке
  // всё равно стоил бы кадра, только уже после снятия заставки.
  await Promise.allSettled(images.map((img) => img.decode?.()));
}

onMounted(async () => {
  // Тело не должно скроллиться под заставкой — иначе после её исчезновения
  // страница окажется не в том месте, если за эти секунды случайно свайпнули.
  document.body.style.overflow = 'hidden';

  // performance.now() уже отсчитывает время от начала навигации, поэтому
  // учитывает время на загрузку и гидрацию: на медленном канале заставка
  // не закроется раньше, чем реально пройдут DURATION_MS с открытия страницы.
  const minimum = delay(Math.max(DURATION_MS - performance.now(), 0));

  // Шрифты ждём вместе с картинками: подмена шрифта на середине страницы
  // выглядит как рывок вёрстки ровно там, куда человек только что долистал.
  const assets = Promise.all([waitForImages(), document.fonts?.ready]);

  await Promise.all([
    minimum,
    Promise.race([assets, delay(Math.max(MAX_WAIT_MS - performance.now(), 0))]),
  ]);

  if (cancelled) return;
  visible.value = false;
  document.body.style.overflow = '';
});

onBeforeUnmount(() => {
  cancelled = true;
  document.body.style.overflow = '';
});
</script>

<template>
  <Transition
    enter-active-class="transition-opacity duration-300"
    leave-active-class="transition-opacity duration-700"
    leave-to-class="opacity-0"
  >
    <div
      v-if="visible"
      class="site-loader on-dark fixed inset-0 z-[100] flex items-center justify-center overflow-hidden bg-[#05000f] px-6"
      role="status"
    >
      <span class="sr-only">Загружаем сайт «НЕО»</span>

      <!--
        Картинка горизонтальная (2:1) — на портретном экране она либо вписывается
        целиком и висит узкой полоской посреди пустоты, либо обрезается по ширине
        до нечитаемого куска поля. Поэтому на мобильных поле разворачиваем
        вертикально: картинку кладём боком (rotate-90) и меняем местами её стороны —
        высота становится шириной экрана, ширина — высотой. Пропорции портретного
        телефона близки к 2:1, так что развёрнутое поле заполняет экран почти без
        обрезки. Текста на схеме нет, поэтому поворот ничего не переворачивает.
      -->
      <img
        src="/images/loader-bg.jpg"
        alt=""
        class="absolute left-1/2 top-1/2 h-[100vw] w-[100vh] max-w-none -translate-x-1/2 -translate-y-1/2 rotate-90 object-cover sm:h-full sm:w-full sm:rotate-0"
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

        <!-- полоса-ползунок на месте декоративного разделителя референса: заполняется за DURATION_MS -->
        <span
          class="relative mt-3 h-[3px] w-56 overflow-visible rounded-full bg-white/15 sm:w-72 md:w-80"
          aria-hidden="true"
        >
          <span
            class="loader-bar block h-full rounded-full bg-gradient-to-r from-neo-400 via-neo-200 to-neo-300"
            :style="{ animationDuration: `${DURATION_MS}ms` }"
          />
          <span
            class="loader-spark pointer-events-none absolute top-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white opacity-0"
            :style="{
              animationDuration: `${DURATION_MS}ms`,
              boxShadow:
                '0 0 12px 4px rgba(200,170,255,0.85), 0 0 24px 8px rgba(124,58,237,0.5)',
            }"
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

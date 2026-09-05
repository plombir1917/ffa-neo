<script setup lang="ts">
/**
 * Тёмная карта площадок: выбор адреса и его описание живут прямо на карте,
 * отдельного списка карточек рядом нет.
 *
 * Подложка — векторные тайлы OpenFreeMap (стиль `dark`). Ключей и регистрации
 * сервис не требует. Вектор здесь не роскошь: растровые тайлы OSM на экранах
 * с плотностью выше единицы приходится либо мылить, либо (через `detectRetina`)
 * подставлять тайлы следующего масштаба и рисовать их вдвое мельче — и тогда
 * подписи улиц становятся нечитаемо мелкими. Вектор рисуется под плотность
 * экрана и позволяет просто задать размер шрифта.
 *
 * Готовые растровые серые подложки (CARTO Positron, Stadia) с 2024 года просят
 * ключ API и без него отдают тайлы с надписью «API KEY REQUIRED» — причём
 * с кодом 200, так что проверять их нужно глазами, а не статусом ответа.
 *
 * MapLibre грузится динамическим импортом и только когда секция подходит
 * к экрану: библиотека весит заметно больше остального сайта, и тянуть её
 * ради посетителя, который до площадок не долистал, незачем.
 */
import 'maplibre-gl/dist/maplibre-gl.css';
import type { Map as MapLibreMap, Marker } from 'maplibre-gl';
import type { Location } from '~/data/site';

const props = defineProps<{ locations: readonly Location[] }>();

/** Масштаб, на котором видно дом и подходы к нему. */
const ZOOM = 16;

/** Стиль подложки. Тёмный, чтобы карта продолжала фон секции, а не спорила с ним. */
const STYLE_URL = 'https://tiles.openfreemap.org/styles/dark';

/**
 * Во сколько раз увеличить подписи на карте. В исходном стиле они рассчитаны
 * на карту во весь экран; в виджете на треть страницы 10 пикселей читаются с трудом.
 */
const LABEL_SCALE = 1.45;

/** Подписи в исходном стиле почти сливаются с фоном — вытягиваем в читаемый серый. */
const LABEL_COLOR = '#efecf7';
const LABEL_HALO = 'rgba(16,5,32,0.92)';

/**
 * Правки палитры поверх стиля.
 *
 * Исходный «dark» — почти чёрный и нейтральный: улицы тонут в фоне, а сам фон
 * выпадает из палитры сайта. Перекрашиваем в наш фиолетовый: подложка — тон
 * секции (`--color-neo-900`), остальное расходится от неё на пару ступеней
 * светлее, чтобы кварталы и улицы читались. Перечислены только те слои, которые
 * видно на масштабе двора. Если стиль когда-нибудь переименует слой, правка
 * молча пропустится — карта останется в исходной палитре, но не сломается.
 */
const PALETTE: [layer: string, property: string, value: string][] = [
  // Подложка чуть темнее фона секции, а всё, что на ней нарисовано, — заметно
  // светлее: иначе улицы и кварталы сливаются с фоном и карта читается как
  // пустая заливка.
  ['background', 'background-color', '#1d0b38'],
  ['water', 'fill-color', '#33207a'],
  ['waterway', 'line-color', '#33207a'],
  ['landuse_residential', 'fill-color', '#2a1450'],
  ['landuse_park', 'fill-color', '#2a2258'],
  ['landcover_wood', 'fill-color', '#2a2258'],
  ['building', 'fill-color', '#3d2478'],
  ['highway_path', 'line-color', '#55407f'],
  ['highway_minor', 'line-color', '#6f53a6'],
  ['highway_major_inner', 'line-color', '#9179cc'],
  ['highway_major_subtle', 'line-color', '#7e63bc'],
  ['highway_motorway_subtle', 'line-color', '#9179cc'],
  ['railway', 'line-color', '#5b4489'],
  ['railway_minor', 'line-color', '#5b4489'],
  ['railway_transit', 'line-color', '#5b4489'],
];

/**
 * Размер подписи, умноженный на LABEL_SCALE.
 *
 * Размер бывает числом, а бывает выражением от масштаба. Обернуть выражение
 * в `['*', …]` нельзя: zoom-выражение обязано оставаться на верхнем уровне
 * `interpolate`/`step`, иначе MapLibre ругается в консоль и правку отбрасывает.
 * Поэтому у выражений умножаем не их целиком, а их значения — они стоят через
 * одну позицию после входа. Незнакомую запись не трогаем вовсе.
 */
function scaledTextSize(size: unknown): unknown {
  if (typeof size === 'number') return size * LABEL_SCALE;
  if (!Array.isArray(size)) return null;

  // ['interpolate', интерполяция, вход, стоп, значение, …]
  // ['step', вход, значение, стоп, значение, …]
  const first = size[0] === 'interpolate' ? 4 : size[0] === 'step' ? 2 : -1;
  if (first < 0) return null;

  const scaled = [...size];
  for (let i = first; i < scaled.length; i += 2) {
    if (typeof scaled[i] === 'number') scaled[i] *= LABEL_SCALE;
  }
  return scaled;
}

const canvas = ref<HTMLDivElement>();
const info = ref<HTMLDivElement>();
const ready = ref(false);
const active = ref(0);

let map: MapLibreMap | null = null;
let markers: Marker[] = [];
let reduceMotion = false;

/** В данных координаты лежат как [широта, долгота], в MapLibre — наоборот. */
function lngLat(coords: [number, number]): [number, number] {
  return [coords[1], coords[0]];
}

/** Метки — обычный DOM, поэтому состояние переключаем классами, а не пересозданием. */
function syncMarkers() {
  markers.forEach((marker, i) => {
    const el = marker.getElement();
    el.classList.toggle('is-active', i === active.value);
    // Активная метка должна лежать поверх соседних, а не по порядку широты.
    el.style.zIndex = i === active.value ? '2' : '1';
  });
}

/**
 * Сдвиг камеры для выбранной площадки.
 *
 * На узком экране описание занимает низ карты почти во всю ширину — метка ровно
 * по центру оказалась бы прямо под текстом. Поэтому цель поднимаем на половину
 * высоты блока: метка всплывает в середину оставшейся полосы. Когда описание
 * узкое и текст стоит сбоку (десктоп), поправка не нужна.
 */
function offset(): [number, number] {
  if (!map || !info.value) return [0, 0];
  const rect = info.value.getBoundingClientRect();
  if (rect.width < map.getContainer().clientWidth * 0.6) return [0, 0];
  return [0, -Math.round(rect.height / 2)];
}

/**
 * Мгновенный переход — тот же easeTo с нулевой длительностью, а не jumpTo:
 * jumpTo молча игнорирует offset, и первая метка на телефоне оказывалась бы
 * ровно под описанием.
 */
function focusActive(animate = true) {
  const target = props.locations[active.value];
  if (!map || !target) return;
  const camera = {
    center: lngLat(target.coords),
    zoom: ZOOM,
    offset: offset(),
  };
  if (animate && !reduceMotion) map.flyTo({ ...camera, duration: 900 });
  else map.easeTo({ ...camera, duration: 0 });
}

/**
 * Подписи из стиля идут на двух языках сразу («Moskovskaya ulitsa Московская
 * улица»), мелким кеглем и почти в цвет фона. Оставляем русское название,
 * увеличиваем шрифт и вытягиваем контраст.
 */
function tuneStyle(instance: MapLibreMap) {
  for (const [layer, property, value] of PALETTE) {
    if (instance.getLayer(layer)) instance.setPaintProperty(layer, property, value);
  }

  for (const layer of instance.getStyle().layers) {
    if (layer.type !== 'symbol') continue;

    const field = instance.getLayoutProperty(layer.id, 'text-field');
    if (JSON.stringify(field ?? null).includes('name')) {
      instance.setLayoutProperty(layer.id, 'text-field', [
        'coalesce',
        ['get', 'name:ru'],
        ['get', 'name'],
      ]);
      instance.setPaintProperty(layer.id, 'text-color', LABEL_COLOR);
      instance.setPaintProperty(layer.id, 'text-halo-color', LABEL_HALO);
      instance.setPaintProperty(layer.id, 'text-halo-width', 1.2);
    }

    const size = scaledTextSize(
      instance.getLayoutProperty(layer.id, 'text-size'),
    );
    if (size !== null) instance.setLayoutProperty(layer.id, 'text-size', size);
  }
}

async function init() {
  const { Map: MapLibre, Marker: MapMarker } = await import('maplibre-gl');
  if (!canvas.value) return;

  reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  map = new MapLibre({
    container: canvas.value,
    style: STYLE_URL,
    center: lngLat(props.locations[active.value]!.coords),
    zoom: ZOOM,
    attributionControl: false, // копирайт выводим строкой в углу карты
    dragRotate: false,
    // Колесо и один палец листают страницу, карта двигается по Ctrl и двумя
    // пальцами: иначе виджет перехватывает скролл на полстраницы.
    cooperativeGestures: true,
    locale: {
      'CooperativeGesturesHandler.WindowsHelpText':
        'Ctrl + колесо, чтобы приблизить карту',
      'CooperativeGesturesHandler.MacHelpText':
        '⌘ + колесо, чтобы приблизить карту',
      'CooperativeGesturesHandler.MobileHelpText':
        'Двумя пальцами, чтобы подвинуть карту',
    },
  });
  map.touchZoomRotate.disableRotation();

  markers = props.locations.map((location, i) => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'neo-pin';
    // Метки не попадают ни в фокус, ни в озвучку: то же самое делает
    // переключатель над картой, и список площадок не читается дважды.
    el.tabIndex = -1;
    el.setAttribute('aria-hidden', 'true');
    el.innerHTML =
      '<span class="neo-pin__ring"></span><span class="neo-pin__core"></span>';
    el.addEventListener('click', () => (active.value = i));
    return new MapMarker({ element: el, anchor: 'center' })
      .setLngLat(lngLat(location.coords))
      .addTo(map!);
  });
  syncMarkers();

  map.on('load', () => {
    tuneStyle(map!);
    focusActive(false);
  });

  // Заглушку убираем не по `load` (это всего лишь «стиль разобран»), а по первому
  // `idle`: к нему тайлы вокруг метки уже отрисованы. Иначе на секунду-другую
  // видно пустую заливку вместо карты.
  map.once('idle', () => (ready.value = true));
  map.on('resize', () => focusActive(false));
}

onMounted(() => {
  if (!canvas.value) return;

  // Секция далеко внизу страницы: библиотеку и тайлы начинаем тянуть, только
  // когда до неё остаётся экран прокрутки.
  const observer = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      observer.disconnect();
      init();
    },
    { rootMargin: '600px' },
  );
  observer.observe(canvas.value);
  onBeforeUnmount(() => observer.disconnect());
});

watch(active, () => {
  syncMarkers();
  focusActive();
});

onBeforeUnmount(() => {
  map?.remove();
  map = null;
  markers = [];
});
</script>

<template>
  <!--
    isolate обязателен: MapLibre раскладывает свои слои и метки по z-index,
    и без отдельного контекста наложения карта всплывала бы над фиксированной
    шапкой (z-50). Внутри контекста те же z-index остаются локальными.
  -->
  <div
    class="neo-map relative isolate h-[32rem] overflow-hidden border-y border-white/10 bg-neo-900 sm:h-[36rem] lg:h-[44rem]"
  >
    <!--
      Контейнер карты — обычный блок во всю высоту виджета, а не absolute:
      MapLibre вешает на него свой класс с `position: relative`, тот перебивает
      абсолютное позиционирование, блок схлопывается по содержимому, и карта
      остаётся высотой в дефолтные 300 пикселей канваса.
    -->
    <div ref="canvas" class="h-full w-full" aria-hidden="true" />

    <!-- Пока карта грузится, вместо чёрной дыры — спокойная заглушка. -->
    <Transition
      enter-active-class="transition-opacity duration-500"
      leave-active-class="transition-opacity duration-500"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="!ready"
        class="pointer-events-none absolute inset-0 z-[3] grid place-items-center bg-neo-900"
      >
        <span class="text-xs font-bold uppercase tracking-[0.16em] text-white/45"
          >Загружаем карту…</span
        >
      </div>
    </Transition>

    <!--
      Мягкая подложка вместо карточки: текст лежит прямо на карте, а читаемость
      даёт растушёванная темнота. На широком экране весь текст стоит слева,
      поэтому хватает одного градиента от левого края; на узком он занимает верх
      и низ — там две горизонтальные полосы.
    -->
    <div class="pointer-events-none absolute inset-0 z-[4]" aria-hidden="true">
      <div
        class="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-neo-900 via-neo-900/55 to-transparent sm:hidden"
      />
      <div
        class="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-neo-900 via-neo-900/60 to-transparent sm:hidden"
      />
      <div
        class="absolute inset-y-0 left-0 hidden w-[42rem] bg-gradient-to-r from-neo-900 via-neo-900/55 to-transparent sm:block"
      />
    </div>

    <!--
      Слой содержимого. Общая обёртка не ловит указатель, чтобы карта под ней
      оставалась перетаскиваемой; клики принимают только кнопки и ссылки.
    -->
    <div
      class="pointer-events-none absolute inset-0 z-[5] flex flex-col justify-between gap-6 pb-24 pt-6 sm:py-8"
    >
      <div class="container-neo flex items-start justify-between gap-4">
        <!-- Переключатель площадок — строка ссылок, а не панель поверх карты. -->
        <div
          class="pointer-events-auto flex flex-wrap items-center gap-x-5 gap-y-2 pr-2"
          role="group"
          aria-label="Площадки"
        >
          <button
            v-for="(location, i) in locations"
            :key="location.id"
            type="button"
            class="neo-map__text relative pb-1 text-[0.6875rem] font-bold uppercase tracking-[0.1em] transition-colors outline-none focus-visible:text-neo-200"
            :class="i === active ? 'text-neo-200' : 'text-white/50 hover:text-white'"
            :aria-pressed="i === active"
            @click="active = i"
          >
            {{ location.short }}
            <span
              class="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-neo-200 transition-transform duration-300 ease-[var(--ease-quint)]"
              :class="i === active ? 'scale-x-100' : 'scale-x-0'"
              aria-hidden="true"
            />
          </button>
        </div>

        <div
          class="pointer-events-auto flex flex-col border border-white/15 bg-black/50 backdrop-blur"
        >
          <button
            type="button"
            class="grid h-9 w-9 place-items-center text-lg leading-none text-white transition-colors hover:text-neo-200"
            aria-label="Приблизить"
            @click="map?.zoomIn()"
          >
            +
          </button>
          <span class="mx-2 h-px bg-white/15" />
          <button
            type="button"
            class="grid h-9 w-9 place-items-center text-lg leading-none text-white transition-colors hover:text-neo-200"
            aria-label="Отдалить"
            @click="map?.zoomOut()"
          >
            −
          </button>
        </div>
      </div>

      <!--
        На узком экране копирайт уходит под описание отдельной строкой: в одной
        строке он не помещается рядом с адресом и уезжает за край карты.
        Нижний отступ слоя оставляет место под липкую панель «Позвонить /
        Записаться» — иначе она накрывает ссылку на маршрут.
      -->
      <div
        class="container-neo flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4"
      >
        <!--
          В разметке лежат все три описания, а не только выбранное: так адреса
          остаются в HTML для поиска, и переключение получается плавным — неактивные
          просто выведены из потока и прозрачны.

          Ссылку «Маршрут» у скрытых описаний обязательно гасим отдельно:
          pointer-events-auto на потомке перебивает pointer-events-none родителя,
          а лежат скрытые блоки ровно поверх активного — иначе клик всегда
          доставался бы последнему в разметке, и маршрут открывался один и тот же.
        -->
        <div ref="info" class="relative max-w-[28rem]">
          <div
            v-for="(location, i) in locations"
            :key="location.id"
            class="neo-map__text transition-all duration-500 ease-[var(--ease-quint)]"
            :class="
              i === active
                ? 'relative translate-y-0 opacity-100'
                : 'pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 opacity-0'
            "
            :aria-hidden="i !== active"
          >
            <h3 class="text-[clamp(1.5rem,1.2rem+1vw,2rem)]">
              {{ location.name }}
            </h3>
            <p class="mt-1.5 font-semibold text-white/85">
              {{ location.address }}
            </p>
            <p class="mt-2.5 text-[0.9375rem] leading-relaxed text-white/65">
              {{ location.note }}
            </p>

            <a
              :href="yandexMapLink(location)"
              target="_blank"
              rel="noopener"
              class="mt-4 inline-flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-neo-200 transition-colors hover:text-white"
              :class="i === active ? 'pointer-events-auto' : 'pointer-events-none'"
              :tabindex="i === active ? undefined : -1"
            >
              Маршрут в Яндекс.Картах
              <svg class="h-3 w-3" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M5 12h14M13 6l6 6-6 6"
                  stroke="currentColor"
                  stroke-width="2.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>
          </div>
        </div>

        <p
          class="neo-map__text text-[0.5625rem] leading-tight text-white/40 sm:shrink-0 sm:text-right"
        >
          ©
          <a
            href="https://openfreemap.org/"
            target="_blank"
            rel="noopener nofollow"
            class="pointer-events-auto underline underline-offset-2"
            >OpenFreeMap</a
          >
          <span class="hidden sm:inline"> · © OpenMapTiles</span> ·
          <a
            href="https://www.openstreetmap.org/copyright"
            target="_blank"
            rel="noopener nofollow"
            class="pointer-events-auto underline underline-offset-2"
            >OpenStreetMap</a
          >
        </p>
      </div>
    </div>
  </div>
</template>

<style>
/* Текст лежит прямо на карте: тёмная тень страхует те места, где под ним
   оказывается светлая улица, и не выглядит подложкой. */
.neo-map__text {
  text-shadow:
    0 1px 2px rgb(0 0 0 / 0.9),
    0 0 14px rgb(0 0 0 / 0.75);
}

/* Стили меток не могут быть scoped: MapLibre вставляет их в свой контейнер,
   вне поддерева компонента. Поэтому имена классов с префиксом neo-. */
.neo-map .maplibregl-map {
  font-family: inherit;
}

.neo-map .maplibregl-cooperative-gesture-screen {
  font-family: inherit;
  font-weight: 600;
}

.neo-pin {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  cursor: pointer;
  background: none;
  border: 0;
  padding: 0;
}

.neo-pin__core {
  grid-area: 1 / 1;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  background: #fff;
  box-shadow:
    0 0 0 3px rgb(0 0 0 / 0.55),
    0 6px 16px -6px rgb(0 0 0 / 0.9);
  transition:
    background-color 0.25s var(--ease-quint),
    transform 0.25s var(--ease-quint);
}

.neo-pin:hover .neo-pin__core {
  transform: scale(1.12);
}

.neo-pin.is-active .neo-pin__core {
  background: var(--color-neo-300);
  transform: scale(1.25);
}

/* Пульс только у активной метки: постоянная анимация трёх колец рябит в глазах. */
.neo-pin__ring {
  grid-area: 1 / 1;
  width: 14px;
  height: 14px;
  border-radius: 999px;
  border: 2px solid var(--color-neo-300);
  opacity: 0;
}

.neo-pin.is-active .neo-pin__ring {
  animation: neo-pin-pulse 2.2s var(--ease-quint) infinite;
}

@keyframes neo-pin-pulse {
  0% {
    opacity: 0.55;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(2.6);
  }
}

@media (prefers-reduced-motion: reduce) {
  .neo-pin.is-active .neo-pin__ring {
    animation: none;
  }
}
</style>

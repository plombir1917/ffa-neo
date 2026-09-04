<script setup lang="ts">
/**
 * Чёрно-белая карта площадок: выбор адреса и его описание живут прямо на карте,
 * отдельного списка карточек рядом нет.
 *
 * Подложка — стандартные тайлы OpenStreetMap, ЧБ из них делает `filter: grayscale(1)`.
 * Фильтр висит только на слое тайлов (`.leaflet-tile-pane`), а не на всей карте, —
 * иначе он обесцветил бы и метки: CSS-фильтр родителя ребёнку не отменить.
 *
 * Готовые серые подложки (CARTO Positron, Stadia) с 2024 года просят ключ API и без
 * него отдают тайлы с надписью «API KEY REQUIRED» — причём с кодом 200, так что
 * проверять их нужно глазами, а не статусом ответа.
 *
 * Leaflet грузится динамическим импортом: на модульном уровне он трогает `window`
 * и на SSR ломает рендер. Импорт запускается сразу в onMounted, а не по скроллу, —
 * пока крутится трёхсекундный лоадер, карта успевает подтянуть тайлы, и к секции
 * пользователь приезжает уже на готовое.
 */
import 'leaflet/dist/leaflet.css';
import type { Map as LeafletMap, Marker } from 'leaflet';
import type { Location } from '~/data/site';

const props = defineProps<{ locations: readonly Location[] }>();

/** Масштаб, на котором видно дом и подходы к нему. */
const ZOOM = 16;

const canvas = ref<HTMLDivElement>();
const info = ref<HTMLDivElement>();
const ready = ref(false);
const active = ref(0);
/** Текст подсказки о жестах; пустая строка — подсказка скрыта. */
const gestureHint = ref('');

let map: LeafletMap | null = null;
let markers: Marker[] = [];
let hintTimer: ReturnType<typeof setTimeout> | undefined;
let reduceMotion = false;

function showHint(text: string) {
  gestureHint.value = text;
  clearTimeout(hintTimer);
  hintTimer = setTimeout(() => (gestureHint.value = ''), 2200);
}

/** Метки — обычный DOM, поэтому состояние переключаем классами, а не пересозданием. */
function syncMarkers() {
  markers.forEach((marker, i) => {
    marker.getElement()?.classList.toggle('is-active', i === active.value);
    // Активная метка должна лежать поверх соседних, а не по порядку широты.
    marker.setZIndexOffset(i === active.value ? 1000 : 0);
  });
}

/**
 * Центр карты для выбранной площадки.
 *
 * На узком экране описание занимает низ карты почти во всю ширину — метка ровно
 * по центру оказалась бы прямо под текстом. Поэтому центр опускаем на половину
 * высоты блока: метка всплывает в середину оставшейся полосы. Когда описание
 * узкое и текст стоит сбоку (десктоп), поправка не нужна.
 */
function centerFor(coords: [number, number]) {
  if (!map || !info.value) return coords;
  const rect = info.value.getBoundingClientRect();
  if (rect.width < map.getSize().x * 0.6) return coords;
  return map.unproject(map.project(coords, ZOOM).add([0, rect.height / 2]), ZOOM);
}

function showAll() {
  if (!map) return;
  map.flyToBounds(
    props.locations.map((l) => l.coords),
    { padding: [64, 64], maxZoom: 14, duration: reduceMotion ? 0 : 0.9 },
  );
}

onMounted(async () => {
  const L = (await import('leaflet')).default;
  if (!canvas.value) return;

  reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // На тач-устройствах карта не должна перехватывать вертикальный скролл страницы:
  // одним пальцем лист скроллится мимо карты, двумя — карта двигается (см. ниже).
  const touch = matchMedia('(hover: none)').matches;

  map = L.map(canvas.value, {
    center: props.locations[active.value]!.coords,
    zoom: ZOOM,
    zoomControl: false,
    attributionControl: false, // копирайт выводим строкой в панели описания
    scrollWheelZoom: false, // включится по клику: иначе колесо «съедает» скролл страницы
    dragging: !touch,
  });

  // Тайлов @2x у OSM нет, поэтому чёткость на ретине даёт detectRetina: Leaflet
  // берёт вчетверо больше тайлов следующего масштаба и рисует их вдвое мельче.
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    detectRetina: true,
  }).addTo(map);

  markers = props.locations.map((location, i) => {
    const icon = L.divIcon({
      className: 'neo-pin',
      html: `<span class="neo-pin__ring"></span><span class="neo-pin__dot">${i + 1}</span>`,
      iconSize: [30, 30],
      iconAnchor: [15, 15],
    });
    const marker = L.marker(location.coords, {
      icon,
      title: location.name,
      keyboard: false,
      riseOnHover: true,
    }).addTo(map!);
    marker.on('click', () => (active.value = i));
    return marker;
  });
  syncMarkers();
  map.setView(centerFor(props.locations[active.value]!.coords), ZOOM);
  map.on('resize', () =>
    map?.setView(centerFor(props.locations[active.value]!.coords), ZOOM),
  );

  map.on('click', () => {
    map?.scrollWheelZoom.enable();
    gestureHint.value = '';
  });
  map.on('mouseout', () => map?.scrollWheelZoom.disable());

  canvas.value.addEventListener(
    'wheel',
    () => {
      if (!map?.scrollWheelZoom.enabled())
        showHint('Нажмите на карту, чтобы приближать колёсиком');
    },
    { passive: true },
  );

  if (touch) {
    canvas.value.addEventListener(
      'touchstart',
      (e) => {
        if (e.touches.length > 1) {
          map?.dragging.enable();
          gestureHint.value = '';
        } else showHint('Двумя пальцами, чтобы подвинуть карту');
      },
      { passive: true },
    );
    canvas.value.addEventListener('touchend', (e) => {
      if (e.touches.length === 0) map?.dragging.disable();
    });
  }

  ready.value = true;
});

watch(active, (i) => {
  syncMarkers();
  const target = props.locations[i];
  if (!map || !target) return;
  const center = centerFor(target.coords);
  if (reduceMotion) map.setView(center, ZOOM);
  else map.flyTo(center, ZOOM, { duration: 0.9 });
});

onBeforeUnmount(() => {
  clearTimeout(hintTimer);
  map?.remove();
  map = null;
  markers = [];
});
</script>

<template>
  <!--
    isolate обязателен: Leaflet раскладывает свои панели по z-index вплоть до 700,
    и без отдельного контекста наложения карта всплывала бы над фиксированной
    шапкой (z-50). Внутри контекста те же z-index остаются локальными.
  -->
  <div
    class="neo-map relative isolate min-h-[38rem] overflow-hidden border border-ink/12 bg-paper-2 shadow-[0_30px_70px_-50px_rgba(18,16,26,0.75)] sm:min-h-[38rem] lg:min-h-[42rem]"
  >
    <div ref="canvas" class="absolute inset-0" aria-hidden="true" />

    <!-- Пока Leaflet грузится, вместо белой дыры — спокойная заглушка. -->
    <Transition
      enter-active-class="transition-opacity duration-500"
      leave-active-class="transition-opacity duration-500"
      enter-from-class="opacity-0"
      leave-to-class="opacity-0"
    >
      <div
        v-if="!ready"
        class="pointer-events-none absolute inset-0 grid place-items-center bg-paper-2"
      >
        <span
          class="text-xs font-bold uppercase tracking-[0.16em] text-ink-muted"
          >Загружаем карту…</span
        >
      </div>
    </Transition>

    <!--
      Мягкая подложка вместо карточки: текст лежит прямо на тайлах, а читаемость
      даёт растушёванный белый.

      z-index 500 — между слоем тайлов (200) и слоем меток (600) у Leaflet:
      подложка обязана гасить карту, но не сами метки, иначе активный кружок
      выцветает вместе с подложкой.

      На широком экране весь текст стоит слева, поэтому хватает одного градиента
      от левого края. На узком он занимает верх и низ — там две горизонтальные
      полосы, иначе засветка легла бы на всю карту целиком.
    -->
    <div class="pointer-events-none absolute inset-0 z-[500]" aria-hidden="true">
      <div
        class="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-white/95 via-white/65 to-transparent sm:hidden"
      />
      <div
        class="absolute inset-x-0 bottom-0 h-56 bg-gradient-to-t from-white/95 via-white/65 to-transparent sm:hidden"
      />
      <div
        class="absolute inset-y-0 left-0 hidden w-[38rem] bg-gradient-to-r from-white/90 via-white/55 to-transparent sm:block"
      />
    </div>

    <!--
      Слой содержимого. Общая обёртка не ловит указатель, чтобы карта под ней
      оставалась перетаскиваемой; клики принимают только кнопки и ссылки.
      z-index больше 700: столько занимают собственные панели Leaflet. Наружу
      эти числа не протекают — их держит isolate на корневом элементе.
    -->
    <div
      class="pointer-events-none absolute inset-0 z-[800] flex flex-col justify-between gap-6 p-5 sm:p-7"
    >
      <div class="flex items-start justify-between gap-4">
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
            class="neo-map__text relative pb-1 text-[0.6875rem] font-bold uppercase tracking-[0.1em] transition-colors outline-none focus-visible:text-neo-600"
            :class="
              i === active ? 'text-neo-600' : 'text-ink-soft hover:text-ink'
            "
            :aria-pressed="i === active"
            @click="active = i"
          >
            <span class="tabular-nums">0{{ i + 1 }}</span>
            <span class="ml-1.5">{{ location.short }}</span>
            <span
              class="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-neo-600 transition-transform duration-300 ease-[var(--ease-quint)]"
              :class="i === active ? 'scale-x-100' : 'scale-x-0'"
              aria-hidden="true"
            />
          </button>

          <span class="h-3 w-px bg-ink/20" aria-hidden="true" />

          <button
            type="button"
            class="neo-map__text pb-1 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-ink-muted transition-colors hover:text-ink"
            @click="showAll"
          >
            Все сразу
          </button>
        </div>

        <div
          class="pointer-events-auto flex flex-col bg-white/85 shadow-[0_6px_20px_-10px_rgba(18,16,26,0.6)] backdrop-blur"
        >
          <button
            type="button"
            class="grid h-9 w-9 place-items-center text-lg leading-none text-ink transition-colors hover:text-neo-600"
            aria-label="Приблизить"
            @click="map?.zoomIn()"
          >
            +
          </button>
          <span class="mx-2 h-px bg-ink/12" />
          <button
            type="button"
            class="grid h-9 w-9 place-items-center text-lg leading-none text-ink transition-colors hover:text-neo-600"
            aria-label="Отдалить"
            @click="map?.zoomOut()"
          >
            −
          </button>
        </div>
      </div>

      <div class="flex items-end justify-between gap-4">
        <!--
          В разметке лежат все три описания, а не только выбранное: так адреса
          остаются в HTML для поиска, и переключение получается плавным — неактивные
          просто выведены из потока и прозрачны.

          Ссылку «Маршрут» у скрытых описаний обязательно гасим отдельно:
          pointer-events-auto на потомке перебивает pointer-events-none родителя,
          а лежат скрытые блоки ровно поверх активного — иначе клик всегда
          доставался бы последнему в разметке, и маршрут открывался один и тот же.
        -->
        <div ref="info" class="relative max-w-[26rem]">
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
            <p class="mt-1.5 font-semibold">{{ location.address }}</p>
            <p class="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
              {{ location.note }}
            </p>

            <a
              :href="location.mapLink"
              target="_blank"
              rel="noopener"
              class="mt-4 inline-flex items-center gap-2 text-[0.6875rem] font-bold uppercase tracking-[0.12em] text-neo-600 transition-colors hover:text-neo-500"
              :class="
                i === active ? 'pointer-events-auto' : 'pointer-events-none'
              "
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
          class="neo-map__text shrink-0 text-[0.5625rem] leading-tight text-ink-muted"
        >
          ©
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

    <Transition
      enter-active-class="transition duration-200"
      leave-active-class="transition duration-300"
      enter-from-class="opacity-0 translate-y-1"
      leave-to-class="opacity-0"
    >
      <p
        v-if="gestureHint"
        class="pointer-events-none absolute inset-x-0 top-1/3 z-[820] mx-auto w-fit bg-ink/85 px-4 py-2 text-center text-xs font-semibold text-white backdrop-blur"
      >
        {{ gestureHint }}
      </p>
    </Transition>
  </div>
</template>

<style>
/* Текст лежит прямо на тайлах: белая тень страхует те места, где под ним
   оказывается тёмный квартал, и не выглядит подложкой. */
.neo-map__text {
  text-shadow:
    0 1px 2px rgb(255 255 255 / 0.95),
    0 0 12px rgb(255 255 255 / 0.7);
}

/* Стили меток не могут быть scoped: Leaflet вставляет их в свои панели,
   вне поддерева компонента. Поэтому имена классов с префиксом neo-. */
.neo-map .leaflet-container {
  background: var(--color-paper-2);
  font-family: inherit;
}

/* Чистое ЧБ — только для подложки, метки и наши панели остаются цветными.
   Контраст добавлен намеренно: после обесцвечивания палитра OSM сплющивается
   в почти одинаковые светло-серые, и дома с дорогами перестают читаться. */
.neo-map .leaflet-tile-pane {
  filter: grayscale(1) contrast(1.12);
}

.neo-pin {
  display: grid;
  place-items: center;
}

.neo-pin__dot {
  grid-area: 1 / 1;
  display: grid;
  place-items: center;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  background: var(--color-ink);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  line-height: 1;
  box-shadow:
    0 0 0 3px #fff,
    0 6px 16px -6px rgb(18 16 26 / 0.75);
  transition:
    background-color 0.25s var(--ease-quint),
    transform 0.25s var(--ease-quint);
}

.neo-pin:hover .neo-pin__dot {
  transform: scale(1.12);
}

.neo-pin.is-active .neo-pin__dot {
  background: var(--color-neo-600);
  transform: scale(1.18);
}

/* Пульс только у активной метки: постоянная анимация трёх колец рябит в глазах. */
.neo-pin__ring {
  grid-area: 1 / 1;
  width: 26px;
  height: 26px;
  border-radius: 999px;
  border: 2px solid var(--color-neo-600);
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

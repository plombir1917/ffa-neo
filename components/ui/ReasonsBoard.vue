<script setup lang="ts">
/**
 * Тактическая доска: причины, по которым в академию возвращаются, разложены
 * по полю как схема паса — та же графика, что внутри логотипа-щита.
 *
 * Секцию листают, а не кликают: экран с полем прилипает к верху окна
 * (`position: sticky`), и пока страница проходит секцию, состояния сменяют друг
 * друга — пас дорисовывается от точки к точке. Саму прокрутку мы при этом не
 * перехватываем и не отменяем, поэтому колесо, трекпад, клавиатура и инерция
 * работают как везде, а секцию можно просто пролистать насквозь.
 *
 * Карточек нет: заголовок, подписи точек, описание и полоса прогресса разнесены
 * по экрану и лежат прямо на поле — так же устроен виджет карты площадок.
 */
import type { Advantage } from '~/data/advantages';

const props = defineProps<{
  items: readonly Advantage[];
  title: string;
  titleId?: string;
}>();

/** Пропорции поля: 100×68 — те же, что у настоящего, поэтому круг не сплющивается. */
const PITCH = { w: 100, h: 68 };

/**
 * Сколько экранов прокрутки отведено на одно состояние. Меньше — состояния
 * мелькают и пас не успевает дорисоваться, больше — секция начинает казаться
 * зависшей.
 */
const SCREENS_PER_STEP = 0.7;

const root = ref<HTMLElement>();
const stage = ref<HTMLElement>();
const field = ref<HTMLElement>();

/** Насколько секция пройдена: 0 — только прилипла, 1 — вот-вот отпустит. */
const progress = ref(0);
const active = computed(() =>
  Math.min(
    props.items.length - 1,
    Math.floor(progress.value * props.items.length),
  ),
);

const { width: fieldW, height: fieldH } = useElementSize(field);

/**
 * Ориентация доски. На узком экране поле разворачивается вертикально: иначе
 * горизонтальное поле в телефоне сжимается в марку посреди пустоты. Заодно
 * связка передач идёт сверху вниз — туда же, куда листают страницу.
 */
const portrait = computed(
  () => fieldW.value > 0 && fieldW.value < fieldH.value,
);
const board = computed(() =>
  portrait.value ? { w: PITCH.h, h: PITCH.w } : { w: PITCH.w, h: PITCH.h },
);

/** Точка причины в координатах доски — с учётом поворота поля. */
function toBoard(point: { x: number; y: number }) {
  const x = (point.x / 100) * PITCH.w;
  const y = (point.y / 100) * PITCH.h;
  return portrait.value ? { x: PITCH.h - y, y: x } : { x, y };
}

const dots = computed(() => props.items.map((item) => toBoard(item.point)));

/**
 * Кадр поля под размер блока.
 *
 * Вписать поле целиком мало: на широком экране оно превращается в марку посреди
 * пустоты. Поэтому кадр расширяется до краёв блока и подрезает поле — как на
 * телетрансляции, где боковые линии уходят за кадр. Дальше `cover` не заходит,
 * а `limit` не даёт кадру стать теснее, чем нужно точкам с подписями.
 *
 * Кадр задаёт сам viewBox, а не `preserveAspectRatio`: его пропорции всегда
 * равны пропорциям блока, поэтому картинка не искажается, а метки считаются по
 * тому же масштабу — иначе они разъезжаются с разметкой.
 */
const view = computed(() => {
  const w = fieldW.value;
  const h = fieldH.value;
  const size = board.value;
  if (!w || !h) return { scale: 0, x: 0, y: 0, w: size.w, h: size.h };

  const xs = dots.value.map((d) => d.x);
  const ys = dots.value.map((d) => d.y);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const top = Math.min(...ys);
  const bottom = Math.max(...ys);

  // Запас по краям: место под подписи, которые видны только на широком экране.
  const room = w >= 900 ? { x: 150, y: 90 } : { x: 56, y: 72 };
  const limit = Math.min(
    (w - room.x) / (right - left || 1),
    (h - room.y) / (bottom - top || 1),
  );
  const meet = Math.min(w / size.w, h / size.h);
  const cover = Math.max(w / size.w, h / size.h);
  const scale = Math.min(cover, Math.max(meet, limit));

  return {
    scale,
    x: (left + right) / 2 - w / scale / 2,
    y: (top + bottom) / 2 - h / scale / 2,
    w: w / scale,
    h: h / scale,
  };
});

/** Толщина линий в единицах viewBox, чтобы на экране получился заданный пиксель. */
function px(value: number) {
  return view.value.scale ? value / view.value.scale : 0;
}

function dotStyle(point: { x: number; y: number }) {
  const { scale, x, y } = view.value;
  const dot = toBoard(point);
  return {
    left: `${(dot.x - x) * scale}px`,
    top: `${(dot.y - y) * scale}px`,
  };
}

/** Подпись смотрит наружу от середины доски — иначе ложится на дугу паса. */
function labelBelow(point: { x: number; y: number }) {
  return toBoard(point).y > board.value.h / 2;
}

function toSvg(point: { x: number; y: number }) {
  return { x: (point.x / 100) * PITCH.w, y: (point.y / 100) * PITCH.h };
}

/**
 * Пас между соседними точками — дуга, а не прямая: прямые линии на схеме
 * читаются как разметка поля и теряются среди неё.
 */
const passes = computed(() =>
  props.items.slice(1).map((item, i) => {
    const from = toSvg(props.items[i]!.point);
    const to = toSvg(item.point);
    const dx = to.x - from.x;
    const dy = to.y - from.y;
    const length = Math.hypot(dx, dy) || 1;
    // Изгиб по перпендикуляру к отрезку, стороны чередуются — цепочка выходит
    // волной, как связка передач, а не гирляндой одинаковых дуг.
    const bend = 0.18 * length * (i % 2 ? -1 : 1);
    const cx = (from.x + to.x) / 2 - (dy / length) * bend;
    const cy = (from.y + to.y) / 2 + (dx / length) * bend;
    return `M${from.x} ${from.y} Q${cx} ${cy} ${to.x} ${to.y}`;
  }),
);

/**
 * Пометки тренера на полях схемы: перебежки со стрелками и крестики соперников.
 * Смысла в них нет — это фактура, поэтому они не кликаются и не озвучиваются.
 * Появляются не разом, а по мере прокрутки секции: доска на глазах заполняется,
 * как во время разбора.
 *
 * Координаты держим в пределах 25–78 по ширине: на телефоне поле развёрнуто
 * и обрезано по краям, и всё, что дальше, уходит за кадр.
 */
const decor = [
  { kind: 'run', from: [30, 14], ctrl: [43, 8], to: [56, 15], at: 0.1 },
  { kind: 'cross', at: 0.18, x: 34, y: 45 },
  { kind: 'run', from: [56, 54], ctrl: [66, 63], to: [76, 57], at: 0.42 },
  { kind: 'cross', at: 0.55, x: 57, y: 21 },
  { kind: 'cross', at: 0.78, x: 70, y: 43 },
] as const;

/**
 * Наконечник стрелки: две короткие черты под углом к касательной в конце дуги.
 * У квадратичной кривой касательная в конце — направление от опорной точки
 * к концу, считать производную не нужно.
 */
function arrowHead(ctrl: readonly number[], to: readonly number[]) {
  const angle = Math.atan2(to[1]! - ctrl[1]!, to[0]! - ctrl[0]!);
  const length = 4;
  const spread = 0.42;
  const wing = (sign: number) =>
    `${to[0]! - length * Math.cos(angle + sign * spread)} ${
      to[1]! - length * Math.sin(angle + sign * spread)
    }`;
  return `M${wing(-1)}L${to[0]} ${to[1]}L${wing(1)}`;
}

/** Пометка уже показана? Порог — доля пройденной секции. */
function shown(at: number) {
  return progress.value >= at;
}

/** Заполнение одного деления полосы прогресса: 0 — ещё впереди, 1 — пройдено. */
function fill(i: number) {
  return Math.min(1, Math.max(0, progress.value * props.items.length - i));
}

/** Сколько прокрутки приходится на саму секцию: её высота минус прилипший экран. */
function travel() {
  if (!root.value || !stage.value) return 0;
  return root.value.offsetHeight - stage.value.offsetHeight;
}

let ticking = false;

function measure() {
  const distance = travel();
  if (!root.value || distance <= 0) return;
  const passed = -root.value.getBoundingClientRect().top;
  progress.value = Math.min(1, Math.max(0, passed / distance));
}

function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    measure();
  });
}

/**
 * Клик по метке или по делению — это не «переключить вкладку», а перемотка
 * страницы туда, где нужное состояние включается прокруткой. Иначе выбранное
 * состояние сбилось бы первым же движением колеса.
 */
function goTo(i: number) {
  const distance = travel();
  if (!root.value || distance <= 0) return;
  const start = window.scrollY + root.value.getBoundingClientRect().top;
  window.scrollTo({
    top: start + (distance * (i + 0.5)) / props.items.length,
    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
  });
}

onMounted(measure);
useEventListener('scroll', onScroll, { passive: true });
useEventListener('resize', measure);
</script>

<template>
  <!--
    Высокая обёртка задаёт длину прокрутки: на каждое состояние — свой отрезок
    страницы. Внутри липнет ровно один экран, всё остальное — воздух, который
    человек проматывает, глядя на поле.
  -->
  <div
    ref="root"
    class="relative"
    :style="{ height: `${(items.length * SCREENS_PER_STEP + 1) * 100}svh` }"
  >
    <div ref="stage" class="sticky top-0 h-svh overflow-hidden">
      <!--
        Поле занимает весь прилипший экран, а заголовок и описание лежат прямо на
        нём: карточки-подложки нет, читаемость держит тёмный фон секции.
        Отступы оставляют полосу сверху под шапку и снизу под описание, чтобы
        точки не оказывались под текстом.
      -->
      <div
        class="absolute inset-0 px-6 pb-[17rem] pt-[11rem] sm:pb-[14rem] sm:pt-[7rem] lg:px-12 lg:pb-[11rem] lg:pt-[8rem]"
      >
        <div ref="field" class="relative h-full w-full">
          <!--
            Разметка поля — фон для точек, поэтому скрыта от скринридеров:
            смысл секции целиком лежит в тексте.

            Толщина линий пересчитывается из пикселей в единицы viewBox (`px()`):
            кадр меняет масштаб вместе с блоком, и без пересчёта разметка на
            широком экране превратилась бы в жирные полосы, а на телефоне —
            в паутину.
          -->
          <svg
            class="absolute inset-0 h-full w-full"
            :viewBox="`${view.x} ${view.y} ${view.w} ${view.h}`"
            fill="none"
            aria-hidden="true"
          >
            <!-- Вертикальную доску получаем поворотом: разметка и дуги паса
                 описаны один раз, в координатах обычного поля. -->
            <g
              :transform="
                portrait ? `translate(${PITCH.h} 0) rotate(90)` : undefined
              "
            >
              <g
                stroke="currentColor"
                :stroke-width="px(1.4)"
                class="text-white/20"
              >
                <rect x="1" y="1" width="98" height="66" />
                <path d="M50 1V67" />
                <circle cx="50" cy="34" r="9.15" />
                <path d="M1 13.85h16.5v40.3H1M99 13.85H82.5v40.3H99" />
                <path d="M1 24.85h5.5v18.3H1M99 24.85h-5.5v18.3H99" />
              </g>
              <g fill="currentColor" class="text-white/25">
                <circle cx="50" cy="34" :r="px(2.5)" />
                <circle cx="11" cy="34" :r="px(2.5)" />
                <circle cx="89" cy="34" :r="px(2.5)" />
              </g>

              <!-- пометки тренера: проявляются по мере прокрутки секции -->
              <g
                stroke="currentColor"
                :stroke-width="px(1.6)"
                stroke-linecap="round"
                stroke-linejoin="round"
                class="text-white/35"
              >
                <template v-for="(mark, i) in decor" :key="`decor-${i}`">
                  <g
                    class="transition-opacity duration-700 ease-out"
                    :class="shown(mark.at) ? 'opacity-100' : 'opacity-0'"
                  >
                    <template v-if="mark.kind === 'run'">
                      <path
                        :d="`M${mark.from[0]} ${mark.from[1]} Q${mark.ctrl[0]} ${mark.ctrl[1]} ${mark.to[0]} ${mark.to[1]}`"
                        :stroke-dasharray="`${px(5)} ${px(5)}`"
                      />
                      <path :d="arrowHead(mark.ctrl, mark.to)" />
                    </template>
                    <path
                      v-else
                      :d="`M${mark.x - 2} ${mark.y - 2}l4 4M${mark.x + 2} ${mark.y - 2}l-4 4`"
                    />
                  </g>
                </template>
              </g>

              <!-- Пас пунктиром: базовая линия видна всегда, поверх неё дорисовывается яркая. -->
              <g
                stroke="currentColor"
                :stroke-width="px(1.6)"
                :stroke-dasharray="`${px(6)} ${px(12)}`"
                stroke-linecap="round"
                class="text-white/25"
              >
                <path v-for="(d, i) in passes" :key="i" :d="d" />
              </g>
              <!--
              pathLength="1" приводит длину любой дуги к единице, поэтому один и тот же
              dashoffset рисует линию целиком независимо от её реальной длины.
            -->
              <g
                stroke="currentColor"
                :stroke-width="px(3)"
                stroke-linecap="round"
                class="text-neo-300"
              >
                <path
                  v-for="(d, i) in passes"
                  :key="i"
                  :d="d"
                  pathLength="1"
                  stroke-dasharray="1 1"
                  class="reason-pass"
                  :style="{ strokeDashoffset: i < active ? 0 : 1 }"
                />
              </g>
            </g>
          </svg>

          <!--
            Метки — обычные кнопки поверх поля: у них живой шрифт, фокус и размер
            под палец. От скринридеров скрыты: то же самое делает полоса прогресса
            справа, она и остаётся управлением с клавиатуры — иначе один список
            причин озвучивался бы дважды.
          -->
          <button
            v-for="(item, i) in items"
            v-show="view.scale > 0"
            :key="item.title"
            type="button"
            tabindex="-1"
            aria-hidden="true"
            class="reason-dot absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
            :class="{ 'is-active': active === i }"
            :style="dotStyle(item.point)"
            @click="goTo(i)"
          >
            <span class="reason-dot__ring" />
            <span class="reason-dot__core" />
            <!--
              На узком экране четыре подписи не помещаются в ряд, а название
              выбранной причины и так стоит внизу экрана — поэтому там подписей нет.
            -->
            <span
              class="absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[0.625rem] font-bold uppercase tracking-[0.12em] transition-colors lg:block"
              :class="[
                active === i ? 'text-neo-200' : 'text-white/40',
                labelBelow(item.point)
                  ? 'top-full mt-0.5'
                  : 'bottom-full mb-0.5',
              ]"
            >
              {{ item.short }}
            </span>
          </button>
        </div>
      </div>

      <!--
        Растушёванная темнота под текстом. На узком экране заголовок и описание
        ложатся прямо на разметку поля, и линии режут буквы; полосы сверху и снизу
        гасят поле ровно там, где стоит текст. На широком экране текст стоит на
        свободных полях по краям, и подложка не нужна.
      -->
      <div class="pointer-events-none absolute inset-0 sm:hidden" aria-hidden="true">
        <div
          class="absolute inset-x-0 top-0 h-56 bg-gradient-to-b from-neo-800 via-neo-800/80 to-transparent"
        />
        <div
          class="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-neo-800 via-neo-800/80 to-transparent"
        />
      </div>

      <!--
        Текстовый слой лежит поверх поля и не ловит указатель — иначе он забирал бы
        клики у меток под собой.
      -->
      <div
        class="pointer-events-none absolute inset-0 flex flex-col justify-between gap-6 pb-[6.5rem] pt-[6.5rem] sm:pb-16 lg:pt-[9rem]"
      >
        <div class="container-neo">
          <h2 :id="titleId" class="section-title max-w-[13ch]">{{ title }}</h2>
        </div>

        <!--
          Описания лежат друг на друге: активное держит высоту, остальные выведены
          из потока и прозрачны. Текст всех причин остаётся в разметке для поиска,
          а переключение ничего не подгружает и не дёргает вёрстку.

          Смена — только прозрачность, без сдвига: текст и так едет вместе со
          страницей, и любое собственное движение читается как рывок. Уходящее
          описание гаснет быстро, приходящее проявляется медленнее и с задержкой,
          поэтому в середине перехода они не накладываются друг на друга.
        -->
        <div class="container-neo relative min-h-[9.5rem] sm:min-h-[8rem]">
          <div
            v-for="(item, i) in items"
            :id="`reason-panel-${i}`"
            :key="item.title"
            role="tabpanel"
            :aria-labelledby="`reason-tab-${i}`"
            :aria-hidden="active !== i"
            class="transition-opacity ease-in-out"
            :class="
              active === i
                ? 'relative opacity-100 delay-300 duration-1000'
                : 'pointer-events-none absolute inset-x-0 bottom-0 opacity-0 duration-500'
            "
          >
            <h3 class="text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)]">
              {{ item.title }}
            </h3>
            <p
              class="mt-3 max-w-[46ch] text-[1.0625rem] leading-relaxed text-white/70"
            >
              {{ item.text }}
            </p>
          </div>
        </div>
      </div>

      <!--
        Полоса прогресса: четыре деления наливаются по мере прокрутки, поэтому
        сразу видно, сколько ещё держит секция. Она же — управление с клавиатуры.
      -->
      <div
        class="absolute right-3 top-1/2 flex -translate-y-1/2 flex-col gap-2 lg:right-6"
        role="tablist"
        aria-label="Причины"
        aria-orientation="vertical"
      >
        <button
          v-for="(item, i) in items"
          :id="`reason-tab-${i}`"
          :key="item.title"
          type="button"
          role="tab"
          :aria-selected="active === i"
          :aria-controls="`reason-panel-${i}`"
          :tabindex="active === i ? 0 : -1"
          :aria-label="item.title"
          class="flex h-14 w-6 justify-center py-1"
          @click="goTo(i)"
        >
          <span class="relative w-0.5 bg-white/20">
            <span
              class="absolute inset-0 origin-top bg-neo-200 transition-transform duration-200 ease-linear"
              :style="{ transform: `scaleY(${fill(i)})` }"
            />
          </span>
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
.reason-pass {
  transition: stroke-dashoffset 0.6s var(--ease-quint);
}

.reason-dot__core {
  grid-area: 1 / 1;
  width: 11px;
  height: 11px;
  border-radius: 999px;
  background: rgb(255 255 255 / 0.55);
  transition:
    background-color 0.25s var(--ease-quint),
    transform 0.25s var(--ease-quint);
}

.reason-dot:hover .reason-dot__core {
  background: #fff;
  transform: scale(1.15);
}

.reason-dot.is-active .reason-dot__core {
  background: var(--color-neo-200);
  transform: scale(1.35);
}

/* Пульс только у выбранной точки: четыре одновременно рябят в глазах. */
.reason-dot__ring {
  grid-area: 1 / 1;
  width: 11px;
  height: 11px;
  border-radius: 999px;
  border: 1.5px solid var(--color-neo-200);
  opacity: 0;
}

.reason-dot.is-active .reason-dot__ring {
  animation: reason-pulse 2.4s var(--ease-quint) infinite;
}

@keyframes reason-pulse {
  0% {
    opacity: 0.6;
    transform: scale(1);
  }
  70%,
  100% {
    opacity: 0;
    transform: scale(3.2);
  }
}

@media (prefers-reduced-motion: reduce) {
  .reason-dot.is-active .reason-dot__ring {
    animation: none;
  }
}
</style>

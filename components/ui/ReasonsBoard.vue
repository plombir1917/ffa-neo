<script setup lang="ts">
/**
 * Тактическая доска: причины, по которым в академию возвращаются, разложены
 * по полю как схема паса — та же графика, что внутри логотипа-щита.
 *
 * Вместо четырёх одинаковых блоков подряд здесь один экран с двумя способами
 * управления: строка-переключатель и точки прямо на поле. Тексты всех причин
 * лежат в разметке всегда — скрытые просто выведены из потока, поэтому они
 * попадают в поиск и переключаются без подгрузки.
 */
import type { Advantage } from '~/data/advantages';

const props = defineProps<{ items: readonly Advantage[] }>();

/** Пропорции поля: 100×68 — те же, что у настоящего, поэтому круг не сплющивается. */
const PITCH = { w: 100, h: 68 };

const active = ref(0);
const tabs = ref<HTMLButtonElement[]>([]);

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

/** Стрелками ходим по переключателю, как ожидает клавиатурная навигация по табам. */
function onKeydown(event: KeyboardEvent) {
  const last = props.items.length - 1;
  let next = active.value;

  if (event.key === 'ArrowRight' || event.key === 'ArrowDown')
    next = active.value === last ? 0 : active.value + 1;
  else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp')
    next = active.value === 0 ? last : active.value - 1;
  else if (event.key === 'Home') next = 0;
  else if (event.key === 'End') next = last;
  else return;

  event.preventDefault();
  active.value = next;
  tabs.value[next]?.focus();
}
</script>

<template>
  <div class="on-dark relative isolate overflow-hidden bg-neo-950">
    <!-- Тёплое пятно под полем: плоская заливка на таком размере выглядит мёртвой. -->
    <div
      class="pointer-events-none absolute -right-24 top-1/2 h-[34rem] w-[34rem] -translate-y-1/2 rounded-full bg-neo-600/30 blur-[130px]"
      aria-hidden="true"
    />

    <div
      class="relative grid gap-10 p-6 sm:p-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:items-center lg:gap-14 lg:p-14"
    >
      <div class="order-2 lg:order-1">
        <div
          class="flex flex-wrap gap-x-6 gap-y-3"
          role="tablist"
          aria-label="Причины"
          @keydown="onKeydown"
        >
          <button
            v-for="(item, i) in items"
            :id="`reason-tab-${i}`"
            :key="item.title"
            :ref="(el) => { if (el) tabs[i] = el as HTMLButtonElement }"
            type="button"
            role="tab"
            :aria-selected="active === i"
            :aria-controls="`reason-panel-${i}`"
            :tabindex="active === i ? 0 : -1"
            class="relative pb-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.12em] transition-colors"
            :class="active === i ? 'text-neo-200' : 'text-white/45 hover:text-white'"
            @click="active = i"
          >
            {{ item.short }}
            <span
              class="absolute inset-x-0 bottom-0 h-px origin-left bg-neo-200 transition-transform duration-300 ease-[var(--ease-quint)]"
              :class="active === i ? 'scale-x-100' : 'scale-x-0'"
              aria-hidden="true"
            />
          </button>
        </div>

        <!--
          Все описания лежат друг на друге: активное держит высоту блока,
          остальные выведены из потока и прозрачны. Так переключение не дёргает
          вёрстку и не заставляет ничего дозагружать.

          На широком экране колонка выровнена по центру, поэтому её высоту
          держит min-height по самому длинному тексту — иначе при переключении
          вкладок вся колонка уезжает вверх-вниз. На узком переключатель стоит
          над текстом, ничего не съезжает, и высота остаётся по содержимому.
        -->
        <div class="relative mt-9 lg:min-h-[11rem]">
          <div
            v-for="(item, i) in items"
            :id="`reason-panel-${i}`"
            :key="item.title"
            role="tabpanel"
            :aria-labelledby="`reason-tab-${i}`"
            :aria-hidden="active !== i"
            class="transition-all duration-500 ease-[var(--ease-quint)]"
            :class="
              active === i
                ? 'relative translate-y-0 opacity-100'
                : 'pointer-events-none absolute inset-x-0 top-0 translate-y-3 opacity-0'
            "
          >
            <h3 class="text-[clamp(1.625rem,1.2rem+1.5vw,2.375rem)]">
              {{ item.title }}
            </h3>
            <p
              class="mt-4 max-w-[46ch] text-[1.0625rem] leading-relaxed text-white/70"
            >
              {{ item.text }}
            </p>
          </div>
        </div>
      </div>

      <div class="order-1 lg:order-2">
        <div class="relative mx-auto aspect-[100/68] w-full max-w-[34rem]">
          <!--
            Разметка поля — фон для точек, поэтому скрыта от скринридеров:
            смысл секции целиком лежит в тексте слева.

            Толщина линий задана в единицах viewBox, а не в пикселях: штрих
            масштабируется вместе с полем, поэтому схема на телефоне выглядит
            так же, как на большом экране, а не превращается в паутину.
          -->
          <svg
            class="absolute inset-0 h-full w-full"
            :viewBox="`0 0 ${PITCH.w} ${PITCH.h}`"
            fill="none"
            aria-hidden="true"
          >
            <g stroke="currentColor" stroke-width="0.28" class="text-white/20">
              <rect x="1" y="1" width="98" height="66" />
              <path d="M50 1V67" />
              <circle cx="50" cy="34" r="9.15" />
              <path d="M1 13.85h16.5v40.3H1M99 13.85H82.5v40.3H99" />
              <path d="M1 24.85h5.5v18.3H1M99 24.85h-5.5v18.3H99" />
            </g>
            <g fill="currentColor" class="text-white/25">
              <circle cx="50" cy="34" r="0.5" />
              <circle cx="11" cy="34" r="0.5" />
              <circle cx="89" cy="34" r="0.5" />
            </g>

            <!-- Пас пунктиром: базовая линия видна всегда, поверх неё дорисовывается яркая. -->
            <g
              stroke="currentColor"
              stroke-width="0.3"
              stroke-dasharray="1.2 2.4"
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
              stroke-width="0.55"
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
                :style="{
                  strokeDashoffset: i < active ? 0 : 1,
                  transitionDelay: `${i * 120}ms`,
                }"
              />
            </g>
          </svg>

          <button
            v-for="(item, i) in items"
            :key="item.title"
            type="button"
            class="reason-dot absolute grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center"
            :class="{ 'is-active': active === i }"
            :style="{ left: `${item.point.x}%`, top: `${item.point.y}%` }"
            :aria-label="item.title"
            :aria-controls="`reason-panel-${i}`"
            @click="active = i"
          >
            <span class="reason-dot__ring" aria-hidden="true" />
            <span class="reason-dot__core" aria-hidden="true" />
            <!--
              Подпись всегда смотрит наружу от центра поля: у нижних точек снизу,
              у верхних сверху. Иначе она ложится ровно на дугу паса, которая
              всегда идёт к середине.
            -->
            <span
              class="pointer-events-none absolute left-1/2 hidden -translate-x-1/2 whitespace-nowrap text-[0.625rem] font-bold uppercase tracking-[0.12em] transition-colors lg:block"
              :class="[
                active === i ? 'text-neo-200' : 'text-white/45',
                item.point.y > 50 ? 'top-full mt-0.5' : 'bottom-full mb-0.5',
              ]"
            >
              {{ item.short }}
            </span>
          </button>
        </div>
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

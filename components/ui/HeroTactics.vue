<script setup lang="ts">
/**
 * Живая схема на фоне первого экрана: комбинация рисуется сама, держится
 * несколько секунд и гаснет, чтобы начаться заново.
 *
 * Только для широких экранов: справа на первом экране фотография, и место под
 * схему есть лишь слева. На узких экранах фон и без того плотный, а лишняя
 * анимация там стоит батареи.
 *
 * Всё на CSS-анимациях, без единого таймера: у первого экрана и так самый
 * тяжёлый старт, добавлять к нему JS-цикл незачем. При системной настройке
 * «меньше движения» глобальное правило в main.css схлопывает длительность,
 * и схема просто остаётся нарисованной — статичной.
 */

/** Длительность полного круга: нарисовать, подержать, погасить. */
const CYCLE = '12s';

/**
 * Комбинация в координатах viewBox. Пас — дуга (прямые читаются как разметка),
 * `delay` разносит пасы во времени, чтобы схема собиралась по ходу, а не
 * вспыхивала целиком.
 */
const passes = [
  { d: 'M96 632 Q168 548 300 486', delay: '0s' },
  { d: 'M300 486 Q214 372 152 258', delay: '1.5s' },
  { d: 'M152 258 Q300 150 424 158', delay: '3s' },
];

/** Игроки — концы пасов: появляются к моменту, когда до них доходит мяч. */
const players = [
  { x: 96, y: 632, delay: '0s' },
  { x: 300, y: 486, delay: '1.4s' },
  { x: 152, y: 258, delay: '2.9s' },
  { x: 424, y: 158, delay: '4.4s' },
];

/** Соперники: крестики, как на тренерской доске. */
const rivals = [
  { x: 218, y: 566 },
  { x: 236, y: 372 },
  { x: 330, y: 214 },
];
</script>

<template>
  <div
    class="pointer-events-none absolute inset-y-0 left-0 hidden w-[46%] lg:block"
    aria-hidden="true"
  >
    <svg
      class="h-full w-full"
      viewBox="0 0 560 780"
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      <g :style="{ '--cycle': CYCLE }">
        <!-- крестики соперников: рисуются первыми и живут весь круг -->
        <g
          v-for="(rival, i) in rivals"
          :key="`rival-${i}`"
          class="tactics-mark"
          :style="{ '--delay': `${i * 0.4}s` }"
          stroke="currentColor"
          stroke-width="3"
          stroke-linecap="round"
        >
          <path
            :d="`M${rival.x - 9} ${rival.y - 9}l18 18M${rival.x + 9} ${rival.y - 9}l-18 18`"
          />
        </g>

        <!--
          pathLength="1" приводит длину любой дуги к единице, поэтому один и тот же
          dashoffset прочерчивает линию целиком независимо от её реальной длины.
        -->
        <path
          v-for="(pass, i) in passes"
          :key="`pass-${i}`"
          :d="pass.d"
          class="tactics-pass"
          :style="{ '--delay': pass.delay }"
          pathLength="1"
          stroke="currentColor"
          stroke-width="3"
          stroke-dasharray="1 1"
          stroke-linecap="round"
        />

        <!-- мяч катится по дуге ровно тогда, когда она прочерчивается -->
        <circle
          v-for="(pass, i) in passes"
          :key="`ball-${i}`"
          class="tactics-ball"
          :style="{ '--delay': pass.delay, offsetPath: `path('${pass.d}')` }"
          r="5"
          fill="currentColor"
        />

        <g v-for="(player, i) in players" :key="`player-${i}`">
          <circle
            class="tactics-player"
            :style="{ '--delay': player.delay }"
            :cx="player.x"
            :cy="player.y"
            r="9"
            stroke="currentColor"
            stroke-width="3"
          />
        </g>
      </g>
    </svg>
  </div>
</template>

<style scoped>
/*
  Схема живёт на фотографии и не должна спорить с заголовком, поэтому цвет
  задан один раз тут и наследуется через currentColor.
*/
svg {
  color: var(--color-neo-200);
  opacity: 0.42;
}

.tactics-pass {
  animation: tactics-draw var(--cycle) var(--ease-quint) var(--delay) infinite;
}

.tactics-ball {
  animation: tactics-roll var(--cycle) var(--ease-quint) var(--delay) infinite;
  offset-rotate: 0deg;
  opacity: 0;
}

.tactics-player,
.tactics-mark {
  animation: tactics-show var(--cycle) var(--ease-quint) var(--delay) infinite;
  opacity: 0;
}

/* Дуга прочерчивается, держится и гаснет — и так по кругу. */
@keyframes tactics-draw {
  0% {
    stroke-dashoffset: 1;
    opacity: 0;
  }
  3% {
    opacity: 1;
  }
  18% {
    stroke-dashoffset: 0;
  }
  76% {
    stroke-dashoffset: 0;
    opacity: 1;
  }
  90%,
  100% {
    stroke-dashoffset: 0;
    opacity: 0;
  }
}

@keyframes tactics-roll {
  0% {
    offset-distance: 0%;
    opacity: 0;
  }
  4% {
    opacity: 1;
  }
  18% {
    offset-distance: 100%;
    opacity: 1;
  }
  22%,
  100% {
    offset-distance: 100%;
    opacity: 0;
  }
}

/*
  При системной настройке «меньше движения» глобальное правило в main.css
  схлопывает длительность анимаций, и элемент замирает на последнем кадре —
  а он у нас прозрачный. Поэтому для этого случая анимации выключаем совсем
  и оставляем схему просто нарисованной.
*/
@media (prefers-reduced-motion: reduce) {
  .tactics-pass,
  .tactics-player,
  .tactics-mark {
    animation: none;
    opacity: 1;
    stroke-dashoffset: 0;
  }

  .tactics-ball {
    display: none;
  }
}

@keyframes tactics-show {
  0% {
    opacity: 0;
  }
  6% {
    opacity: 1;
  }
  76% {
    opacity: 1;
  }
  90%,
  100% {
    opacity: 0;
  }
}
</style>

<script setup lang="ts">
/**
 * Живая тактическая доска на фоне первого экрана.
 *
 * Стрелки прочерчиваются одна за другой, держатся и стираются — будто тренер
 * на ходу разбирает комбинацию и правит её. Пас показан сплошной линией,
 * рывок — пунктиром: так это и рисуют на настоящей доске.
 *
 * Только с `lg`: справа на первом экране фотография, место под схему есть лишь
 * слева, а на телефоне вечная анимация в фоне зря тратит батарею.
 *
 * Всё на CSS, без единого таймера: у первого экрана и так самый тяжёлый старт.
 * У каждой стрелки свой круг (13–17 с) и своя задержка, поэтому они не совпадают
 * по фазе и композиция почти не повторяется — доска выглядит живой, а не
 * зациклённой.
 */

type Move = {
  /** Пас — сплошная линия, рывок — пунктир. */
  kind: 'pass' | 'run';
  from: [number, number];
  ctrl: [number, number];
  to: [number, number];
  /** Длительность круга «нарисовать → подержать → стереть», в секундах. */
  cycle: number;
  delay: number;
  /** Пустить по линии мяч. */
  ball?: boolean;
};

const moves: Move[] = [
  { kind: 'pass', from: [86, 664], ctrl: [150, 580], to: [252, 540], cycle: 13, delay: 0, ball: true },
  { kind: 'run', from: [252, 540], ctrl: [340, 470], to: [300, 356], cycle: 15, delay: 2.4 },
  { kind: 'pass', from: [252, 540], ctrl: [176, 430], to: [168, 300], cycle: 12, delay: 4.6, ball: true },
  { kind: 'run', from: [168, 300], ctrl: [232, 186], to: [332, 190], cycle: 16, delay: 6.8 },
  { kind: 'pass', from: [332, 190], ctrl: [412, 176], to: [458, 252], cycle: 14, delay: 8.6, ball: true },
];

/** Игроки — узлы комбинации: проявляются к приходу мяча и гаснут вместе с ней. */
const players = [
  { x: 86, y: 664, cycle: 13, delay: 0 },
  { x: 252, y: 540, cycle: 13, delay: 1.6 },
  { x: 168, y: 300, cycle: 12, delay: 6 },
  { x: 332, y: 190, cycle: 16, delay: 8.2 },
  { x: 458, y: 252, cycle: 14, delay: 10 },
];

/** Соперники: крестики, как на тренерской доске. */
const rivals = [
  { x: 196, y: 612, cycle: 17, delay: 0.6 },
  { x: 316, y: 452, cycle: 15, delay: 3.4 },
  { x: 246, y: 236, cycle: 18, delay: 7 },
];

/** Зона, которую разбирают отдельно: обведена пунктиром и дышит своим ритмом. */
const zone = { x: 300, y: 470, rx: 96, ry: 78, cycle: 19, delay: 5 };

const uid = useId();
const maskId = (i: number) => `tactics-${uid}-${i}`;

/**
 * Наконечник стрелки: две короткие черты под углом к касательной в конце дуги.
 * У квадратичной кривой касательная в конце — направление от опорной точки
 * к концу, считать производную не нужно.
 */
function arrowHead({ ctrl, to }: Move) {
  const angle = Math.atan2(to[1] - ctrl[1], to[0] - ctrl[0]);
  const length = 17;
  const spread = 0.42;
  const wing = (sign: number) => [
    to[0] - length * Math.cos(angle + sign * spread),
    to[1] - length * Math.sin(angle + sign * spread),
  ];
  const [ax, ay] = wing(-1);
  const [bx, by] = wing(1);
  return `M${ax} ${ay}L${to[0]} ${to[1]}L${bx} ${by}`;
}

const strokes = computed(() =>
  moves.map((move) => ({
    ...move,
    d: `M${move.from[0]} ${move.from[1]} Q${move.ctrl[0]} ${move.ctrl[1]} ${move.to[0]} ${move.to[1]}`,
    arrow: arrowHead(move),
  })),
);

/** Круг и задержка уезжают в CSS переменными — кейфреймы у всех общие. */
function timing(item: { cycle: number; delay: number }) {
  return { '--cycle': `${item.cycle}s`, '--delay': `${item.delay}s` };
}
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
      <!--
        Каждая стрелка открывается своей маской: по линии едет широкий белый
        штрих, и всё, что под ним, становится видимым. Так «формируется» и
        пунктир, и наконечник — обычной анимацией штриха пунктирную линию
        прочертить нельзя, dasharray у неё уже занят самим пунктиром.
        Обратный ход штриха стирает нарисованное с начала линии.
      -->
      <defs>
        <mask
          v-for="(stroke, i) in strokes"
          :id="maskId(i)"
          :key="`mask-${i}`"
          maskUnits="userSpaceOnUse"
          x="0"
          y="0"
          width="560"
          height="780"
        >
          <path
            :d="stroke.d"
            class="tactics-reveal"
            :style="timing(stroke)"
            stroke="#fff"
            stroke-width="30"
            fill="none"
            pathLength="1"
            stroke-dasharray="1 1"
            stroke-linecap="round"
          />
        </mask>
      </defs>

      <g
        v-for="(stroke, i) in strokes"
        :key="`stroke-${i}`"
        :mask="`url(#${maskId(i)})`"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
        stroke-linejoin="round"
      >
        <path
          :d="stroke.d"
          :stroke-dasharray="stroke.kind === 'run' ? '10 9' : undefined"
        />
        <path :d="stroke.arrow" />
      </g>

      <!-- мяч катится по дуге ровно тогда, когда она прочерчивается -->
      <template v-for="(stroke, i) in strokes" :key="`ball-${i}`">
        <circle
          v-if="stroke.ball"
          class="tactics-ball"
          :style="{ ...timing(stroke), offsetPath: `path('${stroke.d}')` }"
          r="5"
          fill="currentColor"
        />
      </template>

      <ellipse
        class="tactics-zone"
        :style="timing(zone)"
        :cx="zone.x"
        :cy="zone.y"
        :rx="zone.rx"
        :ry="zone.ry"
        stroke="currentColor"
        stroke-width="2"
        stroke-dasharray="6 10"
        fill="none"
      />

      <circle
        v-for="(player, i) in players"
        :key="`player-${i}`"
        class="tactics-mark"
        :style="timing(player)"
        :cx="player.x"
        :cy="player.y"
        r="9"
        stroke="currentColor"
        stroke-width="3"
      />

      <path
        v-for="(rival, i) in rivals"
        :key="`rival-${i}`"
        class="tactics-mark"
        :style="timing(rival)"
        :d="`M${rival.x - 9} ${rival.y - 9}l18 18M${rival.x + 9} ${rival.y - 9}l-18 18`"
        stroke="currentColor"
        stroke-width="3"
        stroke-linecap="round"
      />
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

.tactics-reveal {
  animation: tactics-reveal var(--cycle) var(--ease-quint) var(--delay) infinite;
}

.tactics-ball {
  animation: tactics-roll var(--cycle) var(--ease-quint) var(--delay) infinite;
  offset-rotate: 0deg;
  opacity: 0;
}

.tactics-mark,
.tactics-zone {
  animation: tactics-show var(--cycle) var(--ease-quint) var(--delay) infinite;
  opacity: 0;
}

/*
  Штрих маски: сначала выезжает вдоль линии и открывает её, потом уходит дальше
  и тем же движением стирает — от начала к концу.
*/
@keyframes tactics-reveal {
  0% {
    stroke-dashoffset: 1;
  }
  16% {
    stroke-dashoffset: 0;
  }
  62% {
    stroke-dashoffset: 0;
  }
  78%,
  100% {
    stroke-dashoffset: -1;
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
  16% {
    offset-distance: 100%;
    opacity: 1;
  }
  20%,
  100% {
    offset-distance: 100%;
    opacity: 0;
  }
}

@keyframes tactics-show {
  0% {
    opacity: 0;
  }
  8% {
    opacity: 1;
  }
  64% {
    opacity: 1;
  }
  76%,
  100% {
    opacity: 0;
  }
}

/*
  При системной настройке «меньше движения» глобальное правило в main.css
  схлопывает длительность анимаций, и элемент замирает на последнем кадре —
  а он у нас стёртый. Поэтому здесь анимации выключаем совсем и оставляем
  схему просто нарисованной.
*/
@media (prefers-reduced-motion: reduce) {
  .tactics-reveal {
    animation: none;
    stroke-dashoffset: 0;
  }

  .tactics-mark,
  .tactics-zone {
    animation: none;
    opacity: 1;
  }

  .tactics-ball {
    display: none;
  }
}
</style>

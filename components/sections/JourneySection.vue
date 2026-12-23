<script setup lang="ts">
import { journey } from '~/data/journey'

/**
 * Четыре шага связаны траекторией паса, как на тактической доске: по мере прокрутки
 * мяч идёт от звонка к воротам. Без JS и при «меньше движения» линия нарисована целиком.
 */
const track = ref<HTMLElement | null>(null)
const path = ref<SVGPathElement | null>(null)
const progress = ref(1)
const ball = reactive({ x: 1226, y: 92 })

const nodes = [
  { x: 14, y: 196 },
  { x: 327, y: 96 },
  { x: 640, y: 168 },
  { x: 953, y: 60 },
]

/** Куда мяч должен прийти при текущей прокрутке. */
function target() {
  const el = track.value
  if (!el) return progress.value
  const vh = window.innerHeight
  const top = el.getBoundingClientRect().top
  return Math.min(1, Math.max(0, (vh * 0.82 - top) / (vh * 0.62)))
}

function draw(value: number) {
  progress.value = value
  const line = path.value
  if (line) {
    const point = line.getPointAtLength(line.getTotalLength() * progress.value)
    ball.x = point.x
    ball.y = point.y
  }
}

onMounted(() => {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  let frame = 0
  let last = 0
  // Мяч не прибит к прокрутке, а догоняет её: щелчок колеса мыши не дёргает линию
  const tick = (now: number) => {
    const goal = target()
    const gap = goal - progress.value
    const dt = Math.min(now - last, 50)
    last = now
    if (Math.abs(gap) < 0.0005) {
      draw(goal)
      frame = 0
      return
    }
    draw(progress.value + gap * (1 - Math.exp(-dt / 160)))
    frame = requestAnimationFrame(tick)
  }
  const onScroll = () => {
    if (frame) return
    last = performance.now()
    frame = requestAnimationFrame(tick)
  }
  draw(target())
  onBeforeUnmount(() => cancelAnimationFrame(frame))
  useEventListener(window, 'scroll', onScroll, { passive: true })
  useEventListener(window, 'resize', onScroll, { passive: true })
})
</script>

<template>
  <section
    id="journey"
    class="on-dark relative overflow-hidden bg-neo-800 py-16 md:py-32"
    aria-labelledby="journey-title"
  >
    <div class="container-neo relative">
      <h2 id="journey-title" v-wipe class="section-title max-w-[16ch]">
        Как проходит первое занятие
      </h2>

      <div ref="track" class="relative mt-12 lg:mt-6">
        <svg
          class="hidden w-full overflow-visible lg:block"
          viewBox="0 0 1240 230"
          fill="none"
          aria-hidden="true"
        >
          <defs>
            <mask id="pass-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="1240" height="230">
              <path
                d="M14 196C110 60 220 40 327 96S520 220 640 168S840 0 953 60S1130 160 1226 92"
                pathLength="1"
                stroke="#fff"
                stroke-width="10"
                stroke-dasharray="1"
                :stroke-dashoffset="1 - progress"
              />
            </mask>
          </defs>
          <path
            d="M14 196C110 60 220 40 327 96S520 220 640 168S840 0 953 60S1130 160 1226 92"
            stroke="#fff"
            stroke-opacity=".2"
            stroke-width="2"
            stroke-dasharray="2 10"
            stroke-linecap="round"
          />
          <path
            ref="path"
            d="M14 196C110 60 220 40 327 96S520 220 640 168S840 0 953 60S1130 160 1226 92"
            stroke="var(--color-neo-300)"
            stroke-width="3"
            stroke-dasharray="10 10"
            mask="url(#pass-mask)"
          />
          <circle
            v-for="node in nodes"
            :key="node.x"
            :cx="node.x"
            :cy="node.y"
            r="7"
            fill="var(--color-neo-800)"
            stroke="#fff"
            stroke-width="2.5"
          />
          <!-- ворота, куда приходит последний пас -->
          <path d="M1204 40h36v104h-36" stroke="#fff" stroke-opacity=".45" stroke-width="2.5" />
          <circle :cx="ball.x" :cy="ball.y" r="11" fill="#fff" />
        </svg>

        <!-- На телефоне та же линия идёт сверху вниз вдоль шагов -->
        <span class="absolute bottom-0 left-[7px] top-2 w-px bg-white/20 lg:hidden" aria-hidden="true" />
        <span
          class="absolute bottom-0 left-[6px] top-2 w-[3px] origin-top bg-neo-300 lg:hidden"
          :style="{ transform: `scaleY(${progress})` }"
          aria-hidden="true"
        />

        <ol class="grid gap-y-8 lg:mt-8 lg:grid-cols-4">
          <li v-for="(item, i) in journey" :key="item.step" v-reveal="i * 80" class="relative pl-10 lg:pl-0 lg:pr-10">
            <span
              class="absolute left-0 top-2 size-[15px] rounded-full border-[2.5px] border-white bg-neo-800 lg:hidden"
              aria-hidden="true"
            />
            <h3 class="title-d">{{ item.title }}</h3>
            <p class="mt-2 max-w-[30ch] lg:mt-3 leading-relaxed text-white/75">{{ item.text }}</p>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>

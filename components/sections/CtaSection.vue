<script setup lang="ts">
import { site } from '~/data/site'

const points = [
  'Полноценная тренировка с группой, а не «посмотреть 10 минут»',
  'Тренер расскажет, что получается у ребёнка и над чем работать',
  'Никаких обязательств: решение принимаете после занятия',
]
</script>

<template>
  <section
    id="zapis"
    class="surface-dark on-dark relative overflow-hidden py-24 md:py-32"
    aria-labelledby="cta-title"
  >
    <PitchPattern class="text-white" :opacity="0.08" />
    <div
      class="pointer-events-none absolute -right-32 top-1/4 h-[28rem] w-[28rem] rounded-full bg-neo-400/25 blur-[130px]"
      aria-hidden="true"
    />

    <div class="container-neo relative grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
      <div v-reveal>
        <span class="eyebrow">
          <span class="h-1.5 w-1.5 rounded-full bg-current" aria-hidden="true" />
          Запись
        </span>

        <h2 id="cta-title" class="mt-4 text-[clamp(2rem,1.3rem+3vw,3.5rem)]">
          Первое занятие —<br><span class="text-gradient">бесплатно</span>
        </h2>

        <p class="section-sub mt-5">
          Приходите и посмотрите, как всё устроено изнутри. Ребёнок тренируется, вы наблюдаете —
          и уже потом решаете, ваше это или нет.
        </p>

        <ul class="mt-8 flex flex-col gap-4">
          <li v-for="point in points" :key="point" class="flex items-start gap-3 text-white/75">
            <svg class="mt-1 h-4 w-4 shrink-0 text-neo-200" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m5 13 4 4L19 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            <span class="text-sm leading-relaxed md:text-base">{{ point }}</span>
          </li>
        </ul>

        <div class="mt-9 flex items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur">
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/10">
            <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path
                d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z"
                stroke="currentColor"
                stroke-width="1.6"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
          <span class="leading-tight">
            <span class="block text-xs text-white/55">Удобнее позвонить?</span>
            <a :href="site.phone.href" class="font-display text-lg font-bold hover:text-neo-200">
              {{ site.phone.display }}
            </a>
          </span>
        </div>
      </div>

      <div v-reveal="120">
        <LeadForm source="Блок «Первое занятие бесплатно»" />
      </div>
    </div>
  </section>
</template>

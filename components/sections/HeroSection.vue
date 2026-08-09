<script setup lang="ts">
import { site } from '~/data/site'

const facts = ['Дети с 3 лет', 'Методика Барселоны', '3 площадки в Липецке']
</script>

<template>
  <section id="top" class="surface-dark on-dark relative overflow-hidden">
    <PitchPattern class="text-white" :opacity="0.07" />

    <!-- мягкое свечение бренда за текстом -->
    <div
      class="pointer-events-none absolute -left-40 top-10 h-[34rem] w-[34rem] rounded-full bg-neo-500/25 blur-[120px]"
      aria-hidden="true"
    />

    <div class="container-neo relative grid gap-14 pb-20 pt-32 md:pb-28 md:pt-40 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:pb-32">
      <div>
        <span
          v-reveal
          class="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-white/75 backdrop-blur"
        >
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-neo-300 opacity-70" />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-neo-200" />
          </span>
          {{ site.city }} · набор открыт
        </span>

        <h1
          v-reveal="80"
          class="mt-6 text-[clamp(2.5rem,1.4rem+4.6vw,4.75rem)]"
        >
          Футбол, с которого<br>
          начинается <span class="text-gradient">будущее</span>
        </h1>

        <p v-reveal="160" class="mt-6 max-w-xl text-lg text-white/70 md:text-xl">
          Академия «НЕО» в Липецке. Тренируем детей с 3 лет по методике,
          отточенной в Барселоне и адаптированной под наши условия и менталитет.
        </p>

        <div v-reveal="240" class="mt-9 flex flex-wrap items-center gap-3">
          <BaseButton href="#zapis" variant="primary" size="lg" arrow>
            Первое занятие бесплатно
          </BaseButton>
          <BaseButton :href="site.phone.href" variant="ghost" size="lg">
            {{ site.phone.display }}
          </BaseButton>
        </div>

        <ul v-reveal="320" class="mt-10 flex flex-wrap gap-x-7 gap-y-3">
          <li
            v-for="fact in facts"
            :key="fact"
            class="flex items-center gap-2 text-sm font-semibold text-white/80"
          >
            <svg class="h-4 w-4 text-neo-200" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="m5 13 4 4L19 7" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" />
            </svg>
            {{ fact }}
          </li>
        </ul>
      </div>

      <!-- Коллаж: сюда встанут реальные фото с тренировок -->
      <div v-reveal="200" class="relative">
        <div class="grid grid-cols-5 gap-4">
          <PhotoSlot
            class="col-span-3"
            ratio="3/4"
            hint="главное фото: ребёнок с мячом"
            sizes="90vw md:45vw lg:32vw"
            priority
          />
          <div class="col-span-2 flex flex-col gap-4">
            <PhotoSlot ratio="1/1" hint="фото: тренировка" sizes="45vw lg:14vw" />
            <PhotoSlot ratio="3/4" hint="фото: команда" sizes="45vw lg:14vw" />
          </div>
        </div>

        <div
          class="absolute -bottom-6 -left-4 flex items-center gap-3 rounded-2xl bg-white p-4 text-ink shadow-[var(--shadow-neo-lg)] md:-left-8"
        >
          <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-neo-100 text-neo-600">
            <svg class="h-6 w-6" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="9" stroke="currentColor" stroke-width="1.8" />
              <path d="M12 7v5l3 2" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" />
            </svg>
          </span>
          <span class="leading-tight">
            <span class="block text-[11px] font-bold uppercase tracking-[0.12em] text-ink-muted">
              Пробная тренировка
            </span>
            <span class="block font-display text-base font-bold">Бесплатно</span>
          </span>
        </div>
      </div>
    </div>
  </section>
</template>

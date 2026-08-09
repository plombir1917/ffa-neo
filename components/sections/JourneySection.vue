<script setup lang="ts">
import { journey } from '~/data/journey'
</script>

<template>
  <section
    id="journey"
    class="surface-dark on-dark relative overflow-hidden py-24 md:py-32"
    aria-labelledby="journey-title"
  >
    <PitchPattern class="text-white" :opacity="0.06" />

    <div class="container-neo relative">
      <SectionHeading
        title-id="journey-title"
        eyebrow="Как начать"
        title="От заявки до первой игры — четыре шага"
        subtitle="Никаких пробных абонементов и обязательств: сначала ребёнок пробует, потом вы решаете."
        align="center"
      />

      <ol class="relative mt-14 grid gap-10 md:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-6">
        <!-- пунктирная линия, связывающая шаги на широких экранах -->
        <span
          class="pointer-events-none absolute left-0 right-0 top-7 hidden border-t border-dashed border-white/20 lg:block"
          aria-hidden="true"
        />

        <li
          v-for="(item, i) in journey"
          :key="item.step"
          v-reveal="i * 110"
          class="relative"
        >
          <span
            class="relative grid h-14 w-14 place-items-center rounded-2xl border border-white/15 bg-neo-950 font-display text-lg font-bold text-neo-200"
          >
            {{ item.step }}
          </span>
          <h3 class="mt-6 font-display text-xl font-bold">{{ item.title }}</h3>
          <p class="mt-3 max-w-[32ch] text-sm leading-relaxed text-white/65">{{ item.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

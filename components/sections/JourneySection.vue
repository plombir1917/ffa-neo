<script setup lang="ts">
import { journey } from '~/data/journey'
</script>

<template>
  <section
    id="journey"
    class="on-dark relative overflow-hidden bg-neo-800 py-20 md:py-28"
    aria-labelledby="journey-title"
  >
    <PitchPattern class="text-white" :opacity="0.07" />

    <div class="container-neo relative">
      <h2 id="journey-title" v-reveal class="section-title max-w-[14ch]">
        Как проходит первое занятие
      </h2>

      <ol class="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(item, i) in journey"
          :key="item.step"
          v-reveal="i * 70"
          class="border-t border-white/25 pt-5"
        >
          <span class="text-sm font-bold tracking-[0.14em] text-neo-200">{{ item.step }}</span>
          <h3 class="mt-4 text-xl">{{ item.title }}</h3>
          <p class="mt-3 text-[0.9375rem] leading-relaxed text-white/65">{{ item.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

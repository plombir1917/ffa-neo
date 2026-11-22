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

      <!--
        Шаги идут по порядку, поэтому номера оставлены, а сами шаги нанизаны на одну
        линию: на компьютере — горизонтальную, на телефоне — вертикальную слева.
      -->
      <ol class="relative mt-14 grid gap-y-10 lg:grid-cols-4 lg:gap-x-10">
        <span
          class="absolute top-2 bottom-2 left-[7px] w-px bg-white/25 lg:top-[7px] lg:right-0 lg:bottom-auto lg:left-0 lg:h-px lg:w-auto"
          aria-hidden="true"
        />
        <li
          v-for="(item, i) in journey"
          :key="item.step"
          v-reveal="i * 60"
          class="relative pl-10 lg:pt-10 lg:pl-0"
        >
          <span
            class="absolute top-0 left-0 grid size-[15px] place-items-center rounded-full bg-neo-800 ring-2 ring-neo-300"
            aria-hidden="true"
          >
            <span class="size-[5px] rounded-full bg-neo-300" />
          </span>
          <span class="text-sm font-bold tabular-nums text-neo-200">Шаг {{ i + 1 }}</span>
          <h3 class="mt-2 text-xl">{{ item.title }}</h3>
          <p class="mt-3 max-w-[40ch] text-base leading-relaxed text-white/70">{{ item.text }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>

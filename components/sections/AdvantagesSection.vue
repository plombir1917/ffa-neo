<script setup lang="ts">
import { advantages } from '~/data/advantages'
</script>

<template>
  <section id="advantages" class="py-20 md:py-28" aria-labelledby="advantages-title">
    <div class="container-neo">
      <h2 id="advantages-title" v-reveal class="section-title max-w-[13ch]">Почему сюда возвращаются</h2>

      <ul class="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <li
          v-for="(item, i) in advantages"
          :key="item.title"
          v-reveal="i * 70"
          class="border-t-2 border-neo-600 pt-5"
        >
          <h3 class="text-xl">{{ item.title }}</h3>
          <p class="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{{ item.text }}</p>
        </li>
      </ul>
    </div>
  </section>
</template>

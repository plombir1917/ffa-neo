<script setup lang="ts">
import { locations } from '~/data/site'
</script>

<template>
  <section id="locations" class="bg-paper-2 py-20 md:py-28" aria-labelledby="locations-title">
    <div class="container-neo">
      <SectionHeading
        title-id="locations-title"
        eyebrow="Площадки"
        title="Три адреса в Липецке"
        subtitle="Выбирайте ближайший. На манеже занимаемся и зимой, поэтому расписание не зависит от погоды."
      />

      <ul class="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-3">
        <li
          v-for="(location, i) in locations"
          :key="location.id"
          v-reveal="i * 70"
          class="border-t-2 border-neo-600 pt-5"
        >
          <h3 class="text-xl">{{ location.name }}</h3>
          <p class="mt-2 text-[0.9375rem] font-semibold">{{ location.address }}</p>
          <p class="mt-3 text-[0.9375rem] leading-relaxed text-ink-soft">{{ location.note }}</p>

          <a
            :href="location.mapLink"
            target="_blank"
            rel="noopener"
            class="mt-4 inline-block text-xs font-bold uppercase tracking-[0.14em] text-neo-600 underline underline-offset-4 hover:text-neo-500"
          >Смотреть на карте</a>
        </li>
      </ul>
    </div>
  </section>
</template>

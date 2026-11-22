<script setup lang="ts">
import { locations } from '~/data/site'
</script>

<template>
  <section id="locations" class="bg-paper-2 py-20 md:py-28" aria-labelledby="locations-title">
    <div class="container-neo">
      <SectionHeading
        title-id="locations-title"
        title="Три адреса в Липецке"
        subtitle="Выбирайте ближайший. На манеже занимаемся и зимой, поэтому расписание не зависит от погоды."
      />

      <!--
        Адреса — строками, как в справочнике: глаз идёт по названиям сверху вниз,
        а не прыгает по трём колонкам. Кнопка карты — у правого края строки.
      -->
      <ul class="mt-12 border-t border-ink/15">
        <li
          v-for="(location, i) in locations"
          :key="location.id"
          v-reveal="i * 60"
          class="grid gap-x-10 gap-y-2 border-b border-ink/15 py-7 md:grid-cols-[1.1fr_1.5fr_auto] md:items-center"
        >
          <div>
            <h3 class="text-xl">{{ location.name }}</h3>
            <p class="mt-1 text-base font-semibold text-neo-600">{{ location.address }}</p>
          </div>
          <p class="max-w-[46ch] text-base leading-relaxed text-ink-soft">{{ location.note }}</p>

          <a
            :href="location.mapLink"
            target="_blank"
            rel="noopener"
            class="btn btn-outline mt-3 self-start justify-self-start md:mt-0 md:self-center"
          >
            На карте
            <svg class="size-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9" /></svg>
          </a>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { locations } from '~/data/site';
</script>

<template>
  <!--
    Секция тёмная, и карта в ней тоже: подложка продолжает фон, а не лежит
    на нём светлой плашкой. Карта идёт во всю ширину — в контейнере она
    выглядела бы карточкой, от которых мы уходим.
  -->
  <section
    id="locations"
    class="on-dark bg-neo-900 py-20 md:py-28"
    aria-labelledby="locations-title"
  >
    <div class="container-neo">
      <SectionHeading
        title-id="locations-title"
        eyebrow="Площадки"
        title="Три адреса в Липецке"
        subtitle="Выбирайте ближайший — карта покажет, где это. На манеже занимаемся и зимой, поэтому расписание не зависит от погоды."
      />
    </div>

    <div v-reveal class="mt-12">
      <LocationsMap :locations="locations" />
    </div>
  </section>
</template>

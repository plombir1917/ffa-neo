<script setup lang="ts">
import { locations } from '~/data/site';
</script>

<template>
  <section
    id="locations"
    class="bg-paper-2 py-20 md:py-28"
    aria-labelledby="locations-title"
  >
    <div class="container-neo">
      <SectionHeading
        title-id="locations-title"
        eyebrow="Площадки"
        title="Три адреса в Липецке"
        subtitle="Выбирайте ближайший — карта покажет, где это. Занимаемся на крытых площадках, поэтому расписание не зависит от погоды."
      />

      <div v-reveal class="mt-12">
        <LocationsMap :locations="locations" />
      </div>
    </div>
  </section>
</template>

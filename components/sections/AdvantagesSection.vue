<script setup lang="ts">
import { advantages } from '~/data/advantages';
</script>

<template>
  <section
    id="advantages"
    class="py-20 md:py-28"
    aria-labelledby="advantages-title"
  >
    <div class="container-neo">
      <h2 id="advantages-title" v-reveal class="section-title max-w-[13ch]">
        Почему сюда возвращаются
      </h2>

      <div v-reveal="80" class="mt-12">
        <ReasonsBoard :items="advantages" />
      </div>
    </div>
  </section>
</template>

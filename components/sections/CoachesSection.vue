<script setup lang="ts">
import { coaches } from '~/data/coaches'
</script>

<template>
  <section id="coaches" class="py-20 md:py-28" aria-labelledby="coaches-title">
    <div class="container-neo">
      <SectionHeading
        title-id="coaches-title"
        title="Кто тренирует"
        subtitle="Тренер знает всех в группе по имени и разговаривает не только с детьми, но и с родителями."
      />

      <ul class="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        <li v-for="(coach, i) in coaches" :key="coach.id" v-reveal="i * 70">
          <PhotoSlot
            :photo="coach.photo"
            ratio="3/4"
            :hint="coach.photoHint"
            sizes="xs:92vw sm:45vw lg:22vw hd:22vw"
          />

          <p class="mt-4 text-xs font-bold uppercase tracking-[0.14em] text-neo-600">
            {{ coach.role }}
          </p>

          <template v-if="coach.name">
            <h3 class="mt-1.5 text-xl">{{ coach.name }}</h3>
            <p v-if="coach.bio" class="mt-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
              {{ coach.bio }}
            </p>
          </template>
          <h3 v-else class="mt-1.5 text-xl text-ink-muted">Скоро</h3>
        </li>
      </ul>
    </div>
  </section>
</template>

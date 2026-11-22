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

      <!--
        Четыре карточки — решение владельца (см. 27b0618). На телефоне карточка без
        фото и имени сжимается в строку с маленьким кадром: три пустые плашки во всю
        ширину занимали три экрана подряд.
      -->
      <ul class="mt-12 grid gap-x-6 gap-y-5 sm:grid-cols-2 sm:gap-y-10 lg:grid-cols-4">
        <li
          v-for="(coach, i) in coaches"
          :key="coach.id"
          v-reveal="i * 60"
          :class="!coach.name && 'flex items-center gap-4 sm:block'"
        >
          <div :class="!coach.name && 'w-20 shrink-0 sm:w-auto'">
            <PhotoSlot
              :photo="coach.photo"
              ratio="3/4"
              :hint="coach.photoHint"
              sizes="xs:92vw sm:45vw lg:22vw hd:22vw"
            />
          </div>

          <div :class="coach.name ? 'mb-5 sm:mb-0' : 'sm:mt-0'">
            <p class="text-xs font-bold uppercase tracking-[0.14em] text-neo-600" :class="coach.name ? 'mt-4' : 'sm:mt-4'">
              {{ coach.role }}
            </p>

            <template v-if="coach.name">
              <h3 class="mt-1.5 text-xl">{{ coach.name }}</h3>
              <p v-if="coach.bio" class="mt-2.5 text-base leading-relaxed text-ink-soft">
                {{ coach.bio }}
              </p>
            </template>
            <h3 v-else class="mt-1 text-lg text-ink-muted sm:mt-1.5 sm:text-xl">Скоро</h3>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

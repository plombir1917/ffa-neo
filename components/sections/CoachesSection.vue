<script setup lang="ts">
import { coaches } from '~/data/coaches'
import { photos } from '~/data/photos'
</script>

<template>
  <section id="coaches" class="pt-20 md:pt-32" aria-labelledby="coaches-title">
    <div class="container-neo">
      <div class="grid items-end gap-x-16 gap-y-6 lg:grid-cols-[7fr_5fr]">
        <h2 id="coaches-title" v-wipe class="section-title">Кто тренирует</h2>
        <p v-reveal="120" class="section-sub lg:pb-2">
          Тренер знает всех в группе по имени и разговаривает не только с детьми, но и с родителями.
        </p>
      </div>

      <!--
        Четыре карточки — решение владельца. Главный тренер крупнее: он единственный
        с именем и фото. Остальные заполнятся из data/coaches.ts и вёрстку не сдвинут.
      -->
      <ul class="mt-12 grid grid-cols-3 gap-x-3 gap-y-10 md:gap-x-6 lg:mt-16 lg:grid-cols-[1.75fr_1fr_1fr_1fr]">
        <li
          v-for="(coach, i) in coaches"
          :key="coach.id"
          v-reveal="i * 60"
          :class="coach.lead ? 'col-span-3 lg:col-span-1' : 'flex flex-col justify-end'"
        >
          <div v-if="coach.photo" v-photo class="overflow-hidden rounded-card">
            <NuxtImg
              :src="coach.photo.src"
              :alt="coach.photo.alt"
              sizes="xs:95vw lg:40vw hd:36vw"
              format="webp"
              quality="82"
              loading="eager"
              class="block w-full object-cover object-[50%_20%]"
              :class="coach.lead ? 'aspect-[4/5]' : 'aspect-[3/4]'"
            />
          </div>
          <!-- Пока фото нет: диагонали с первого экрана идут сквозь все три плашки одной линией -->
          <div
            v-else
            class="relative grid aspect-[3/4] place-items-center overflow-hidden rounded-card bg-neo-800"
            aria-hidden="true"
          >
            <svg class="absolute inset-0 size-full" :viewBox="`${(i - 1) * 332} 0 300 400`" preserveAspectRatio="none" fill="none">
              <path d="M-60 400 340 0h150L90 400Z" fill="var(--color-neo-600)" />
              <path d="M150 400 550 0h60L210 400Z" fill="var(--color-neo-500)" />
              <path d="M430 400 830 0h190L620 400Z" fill="var(--color-neo-600)" />
              <path d="M690 400 1090 0h50L740 400Z" fill="var(--color-neo-500)" />
            </svg>
            <img src="/images/logo-mark.png" alt="" class="relative w-3/5" loading="eager">
          </div>

          <!-- одинаковая высота подписи держит нижний край всех фото на одной линии -->
          <div class="mt-4 lg:h-44">
            <h3 v-if="coach.name" class="title-d">{{ coach.name }}</h3>
            <p :class="coach.name ? 'mt-1 font-semibold text-neo-600' : 'text-sm font-semibold leading-snug md:text-base'">
              {{ coach.role }}
            </p>
            <p v-if="coach.bio" class="mt-3 max-w-[46ch] leading-relaxed text-ink-soft">{{ coach.bio }}</p>
            <p v-if="!coach.name" class="mt-1 text-sm text-ink-muted md:text-base">Скоро</p>
          </div>
        </li>
      </ul>
    </div>

    <!-- Во всю ширину: люди академии крупно, а не миниатюрой в сетке -->
    <div v-photo class="mt-14 overflow-hidden bg-paper-2 md:mt-20">
      <NuxtImg
        :src="photos.academyDay.src"
        :alt="photos.academyDay.alt"
        sizes="xs:180vw sm:120vw lg:100vw hd:100vw"
        format="webp"
        quality="80"
        loading="eager"
        class="drift block aspect-[5/4] w-full object-cover object-[50%_62%] sm:aspect-[2/1] lg:aspect-[21/9] lg:max-h-[78dvh] lg:[@media(min-aspect-ratio:11/5)]:object-[50%_42%]"
      />
    </div>
  </section>
</template>

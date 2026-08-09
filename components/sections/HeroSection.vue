<script setup lang="ts">
import { photos } from '~/data/photos';
import { site } from '~/data/site';

const facts = [
  'Три площадки в Липецке',
  'Крытые залы, занимаемся и зимой',
  'Группы по возрасту и уровню',
];
</script>

<template>
  <section id="top" class="on-dark relative overflow-hidden bg-neo-950">
    <PitchPattern class="text-white" :opacity="0.08" />

    <div
      class="container-neo relative grid gap-12 pb-16 pt-28 md:pt-36 lg:grid-cols-[1fr_0.8fr] lg:items-center lg:gap-14 lg:pb-24"
    >
      <div>
        <span class="eyebrow text-neo-200"
          >{{ site.city }}. Академия будущего</span
        >

        <h1
          v-reveal
          class="mt-6 max-w-[12ch] text-[clamp(2.5rem,1.4rem+4.8vw,4.5rem)]"
        >
          Футбол для детей с трёх лет
        </h1>

        <p
          v-reveal="80"
          class="mt-6 max-w-lg text-lg leading-relaxed text-white/70"
        >
          Академия «НЕО» в Липецке. Учим играть по методике, отточенной в
          Барселоне, и подстраиваем её под наших детей. Первое занятие
          бесплатное.
        </p>

        <div v-reveal="140" class="mt-8 flex flex-wrap gap-3">
          <BaseButton href="#zapis" variant="primary" size="lg"
            >Записаться на занятие</BaseButton
          >
          <BaseButton :href="site.phone.href" variant="ghost" size="lg">
            {{ site.phone.display }}
          </BaseButton>
        </div>

        <ul
          v-reveal="200"
          class="mt-10 flex flex-col gap-3 text-sm text-white/60 sm:flex-row sm:flex-wrap sm:gap-x-6 sm:gap-y-2"
        >
          <li
            v-for="(fact, i) in facts"
            :key="fact"
            class="sm:border-l sm:border-white/25 sm:pl-6"
            :class="i === 0 && 'sm:border-l-0 sm:pl-0'"
          >
            {{ fact }}
          </li>
        </ul>
      </div>

      <div v-reveal="120">
        <PhotoSlot
          :photo="photos.heroBall"
          ratio="3/4"
          sizes="xs:92vw lg:38vw hd:38vw"
          priority
        />
      </div>
    </div>
  </section>
</template>

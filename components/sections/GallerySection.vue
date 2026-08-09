<script setup lang="ts">
import { gallery } from '~/data/photos'

/** Полоса кадров во всю ширину экрана: квадратные кропы лежат в data/photos.ts */
const shots = gallery
</script>

<template>
  <section class="pb-20 md:pb-28" aria-label="Фотографии академии">
    <div class="container-neo">
      <p v-reveal class="pb-6 text-xs font-bold uppercase tracking-[0.16em] text-ink-muted">
        Будни академии
      </p>
    </div>

    <div class="grid grid-cols-2 gap-px bg-paper md:grid-cols-4">
      <!-- полоса во всю ширину: две плитки на телефоне, четыре начиная с md -->
      <PhotoSlot
        v-for="shot in shots"
        :key="shot.src"
        :photo="shot"
        ratio="1/1"
        sizes="xs:50vw md:25vw hd:25vw"
      />
    </div>
  </section>
</template>

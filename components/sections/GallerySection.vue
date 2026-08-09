<script setup lang="ts">
/**
 * Галерея жизни академии.
 * TODO: заменить заглушки реальными фото — положить файлы в `public/images/`
 * и проставить `src` у соответствующих элементов ниже.
 */
// Крупный кадр занимает квадрат 2×2, четыре мелких заполняют такой же квадрат справа —
// поэтому блок всегда остаётся ровным прямоугольником.
const shots = [
  { hint: 'фото: тренировка на манеже', span: 'col-span-2 sm:row-span-2' },
  { hint: 'фото: эмоции после гола', span: '' },
  { hint: 'фото: работа с мячом', span: '' },
  { hint: 'фото: команда перед матчем', span: '' },
  { hint: 'фото: тренер и ребёнок', span: '' },
]
</script>

<template>
  <section class="bg-paper-2 py-24 md:py-32" aria-labelledby="gallery-title">
    <div class="container-neo">
      <SectionHeading
        title-id="gallery-title"
        eyebrow="Как это выглядит"
        title="Будни академии"
        subtitle="Тренировки, матчи и то, ради чего всё это — азарт на лицах."
        align="center"
      />

      <div v-reveal class="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
        <PhotoSlot
          v-for="(shot, i) in shots"
          :key="i"
          :class="shot.span"
          ratio="1/1"
          :hint="shot.hint"
          sizes="50vw sm:25vw"
        />
      </div>
    </div>
  </section>
</template>

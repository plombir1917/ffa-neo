<script setup lang="ts">
import { site } from '~/data/site'

/** Показываем, только когда первый экран с кнопками уже прокручен */
const visible = useScrolledPast(700)
</script>

<template>
  <div
    v-show="visible"
    class="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-neo-950 p-3 lg:hidden"
  >
    <div class="flex gap-2">
      <BaseButton :href="site.phone.href" variant="ghost" class="flex-1">Позвонить</BaseButton>
      <BaseButton href="#zapis" variant="primary" class="flex-[1.3]">Записаться</BaseButton>
    </div>
  </div>
</template>

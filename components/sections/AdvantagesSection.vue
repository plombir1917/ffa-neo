<script setup lang="ts">
import { advantages } from '~/data/advantages';
</script>

<template>
  <!--
    Секция — сплошное тёмное полотно во всю ширину: виджет не «карточка на белом»,
    а сам фон секции. Внутренние отступы задаёт сам виджет, потому что поле должно
    доходить до краёв экрана, а текст — стоять по сетке сайта.
  -->
  <section
    id="advantages"
    class="on-dark relative bg-neo-800"
    aria-labelledby="advantages-title"
  >
    <ReasonsBoard
      :items="advantages"
      title="Почему сюда возвращаются"
      title-id="advantages-title"
    />
  </section>
</template>

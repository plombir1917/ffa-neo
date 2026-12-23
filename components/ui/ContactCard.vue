<script setup lang="ts">
import { site } from '~/data/site'

const socials = site.socials.filter((s) => s.url)
</script>

<template>
  <div class="bg-white p-6 text-ink md:p-10">
    <p class="title-d">Записаться на пробное занятие</p>
    <p class="mt-2 text-ink-soft">Назовите возраст ребёнка, подскажем группу и время.</p>

    <a
      :href="site.phone.href"
      class="phone-d mt-7 inline-block whitespace-nowrap hover:text-neo-600"
      @click="reachGoal('phone')"
    >{{ site.phone.display }}</a>

    <div class="mt-5 flex flex-col gap-3">
      <BaseButton :href="site.phone.href" variant="primary" size="lg" class="w-full" @click="reachGoal('phone')">
        Позвонить
      </BaseButton>
      <BaseButton
        v-for="social in socials"
        :key="social.id"
        :href="social.url"
        target="_blank"
        rel="noopener"
        variant="outline"
        size="lg"
        class="w-full"
        @click="reachGoal(social.id)"
      >
        {{ social.id === 'vk' ? 'Написать ВКонтакте' : `Написать в ${social.label}` }}
      </BaseButton>
    </div>
  </div>
</template>

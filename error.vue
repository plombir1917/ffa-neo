<script setup lang="ts">
import { site } from '~/data/site';

const props = defineProps<{ error: { statusCode: number; message?: string } }>();

const isNotFound = computed(() => props.error?.statusCode === 404);

const title = computed(() =>
  isNotFound.value
    ? `Страница не найдена — ${site.fullName}`
    : `Ошибка на сайте — ${site.fullName}`,
);

// Страницы ошибок в индексе не нужны; follow оставляем, чтобы робот прошёл по ссылке на главную.
useSeoMeta({
  title,
  robots: 'noindex, follow',
});
</script>

<template>
  <div
    class="on-dark flex min-h-dvh items-center justify-center bg-neo-950 px-6 py-24"
  >
    <div class="max-w-lg text-center">
      <p class="text-lg font-semibold text-neo-200">{{ error?.statusCode || 500 }}</p>

      <h1 class="mt-4 text-[clamp(1.75rem,1.1rem+3vw,3.25rem)]">
        {{ isNotFound ? 'Такой страницы нет' : 'Что-то пошло не так' }}
      </h1>

      <p class="mt-5 text-lg leading-relaxed text-white/70">
        <template v-if="isNotFound">
          Возможно, ссылка устарела. Всё о тренировках, площадках и записи —
          на главной странице.
        </template>
        <template v-else>
          Мы уже разбираемся. Если нужна запись на занятие — позвоните, ответим
          и запишем по телефону.
        </template>
      </p>

      <div class="mt-8 flex flex-wrap justify-center gap-3">
        <!-- href, а не to: на странице ошибки NuxtLink оставил бы состояние ошибки,
             полноценная навигация надёжнее и стоит здесь ровно ничего -->
        <BaseButton href="/" variant="primary" size="lg">
          На главную
        </BaseButton>
        <BaseButton :href="site.phone.href" variant="ghost" size="lg">
          {{ site.phone.display }}
        </BaseButton>
      </div>
    </div>
  </div>
</template>

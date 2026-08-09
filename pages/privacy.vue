<script setup lang="ts">
import { site } from '~/data/site'

useSeoMeta({
  title: `Политика обработки персональных данных — ${site.fullName}`,
  description: 'Как футбольная академия «НЕО» обрабатывает персональные данные, оставленные через форму записи на сайте.',
  robots: 'noindex, follow',
})

const updated = '9 августа 2026 года' // TODO: обновлять дату при правках документа
</script>

<template>
  <article class="bg-paper pb-24 pt-32 md:pt-40">
    <div class="container-neo max-w-[46rem]">
      <NuxtLink
        to="/"
        class="inline-flex items-center gap-2 text-sm font-semibold text-ink-soft transition-colors hover:text-neo-600"
      >
        <svg class="h-4 w-4" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M19 12H5M11 18l-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
        На главную
      </NuxtLink>

      <h1 class="mt-6 text-[clamp(1.75rem,1.3rem+2vw,2.75rem)]">
        Политика обработки персональных данных
      </h1>
      <p class="mt-3 text-sm text-ink-muted">Редакция от {{ updated }}</p>

      <!--
        TODO: юридический текст согласовать с заказчиком и внести реквизиты оператора
        (наименование организации/ИП, ИНН, юридический адрес, почта для обращений)
        в data/site.ts → site.legal и site.email.
      -->
      <div class="mt-10 flex flex-col gap-6 text-ink-soft [&_h2]:mt-4 [&_h2]:text-ink [&_li]:leading-relaxed [&_p]:leading-relaxed">
        <p>
          Настоящая политика описывает, как {{ site.legal.entity || 'оператор сайта' }}
          (далее — «Академия») обрабатывает персональные данные посетителей сайта
          футбольной академии «НЕО» в городе {{ site.city }}.
        </p>

        <h2 class="font-display text-xl font-bold">1. Какие данные мы собираем</h2>
        <p>
          Через форму записи на пробное занятие Академия получает: имя ребёнка, возрастную группу
          и контактный телефон родителя или законного представителя. Иные данные сайт не запрашивает
          и не собирает автоматически, за исключением технической информации веб-сервера
          (IP-адрес, дата и время запроса), необходимой для защиты от спама.
        </p>

        <h2 class="font-display text-xl font-bold">2. Зачем мы их используем</h2>
        <p>
          Единственная цель — связаться с вами, согласовать время пробной тренировки и ответить
          на вопросы о занятиях. Данные не используются для рассылок и не передаются третьим лицам
          в рекламных целях.
        </p>

        <h2 class="font-display text-xl font-bold">3. Основание обработки</h2>
        <p>
          Обработка выполняется на основании вашего согласия, которое вы даёте, отмечая
          соответствующий пункт при отправке формы. Согласие можно отозвать в любой момент,
          сообщив об этом по телефону
          <a :href="site.phone.href" class="font-semibold text-neo-600 underline underline-offset-2">
            {{ site.phone.display }}</a>.
        </p>

        <h2 class="font-display text-xl font-bold">4. Как мы храним данные</h2>
        <p>
          Заявка передаётся в закрытый рабочий чат тренеров и хранится не дольше, чем необходимо
          для записи ребёнка на занятие. Доступ к заявкам есть только у сотрудников Академии.
          Мы принимаем разумные организационные и технические меры для защиты данных
          от неправомерного доступа.
        </p>

        <h2 class="font-display text-xl font-bold">5. Файлы cookie</h2>
        <p>
          Сайт не использует рекламные и аналитические cookie-файлы сторонних сервисов.
          <!-- TODO: если позже подключите Яндекс.Метрику или иную аналитику — дополнить этот пункт. -->
        </p>

        <h2 class="font-display text-xl font-bold">6. Ваши права</h2>
        <p>
          Вы вправе запросить сведения об обработке своих данных, потребовать их уточнения,
          блокирования или удаления. Для этого достаточно позвонить по указанному телефону
          <span v-if="site.email">или написать на {{ site.email }}</span>.
        </p>

        <h2 class="font-display text-xl font-bold">7. Изменения политики</h2>
        <p>
          Академия может обновлять эту политику. Актуальная редакция всегда доступна
          на этой странице.
        </p>
      </div>

      <BaseButton to="/" variant="primary" class="mt-12" arrow>Вернуться на сайт</BaseButton>
    </div>
  </article>
</template>

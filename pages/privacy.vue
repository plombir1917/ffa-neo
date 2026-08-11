<script setup lang="ts">
import { site } from '~/data/site'

const { public: { siteUrl, ogImageVersion } } = useRuntimeConfig()
const base = siteUrl.replace(/\/$/, '')

const title = `Политика обработки персональных данных — ${site.fullName}`
const description = 'Как футбольная академия «НЕО» обрабатывает персональные данные, оставленные через форму записи на сайте.'

// Тот же кадр и та же версия, что на главной (см. pages/index.vue) — иначе у страницы
// нет своего og:image вообще, и соцсети при расшаривании ссылки на политику подставляют
// что придётся из содержимого страницы. robots: noindex сюда не относится — соцсети
// его не учитывают, они всё равно читают og-теги на странице.
const ogImage = `${base}/images/og-cover.jpg${ogImageVersion ? `?v=${ogImageVersion}` : ''}`

useSeoMeta({
  title,
  description,
  robots: 'noindex, follow',
  ogTitle: title,
  ogDescription: description,
  ogType: 'website',
  ogUrl: `${base}/privacy`,
  ogSiteName: site.fullName,
  ogLocale: 'ru_RU',
  ogImage,
  ogImageSecureUrl: ogImage,
  ogImageType: 'image/jpeg',
  ogImageWidth: 1200,
  ogImageHeight: 600,
  ogImageAlt: `${site.fullName} — тренировки для детей в ${site.city}е`,
  twitterCard: 'summary_large_image',
  twitterTitle: title,
  twitterDescription: description,
  twitterImage: ogImage,
})

// Канонический адрес нужен даже под noindex: страница доступна и по www, и по http,
// и без него поисковик может выбрать «главной» версией любую из них.
useHead({
  link: [{ rel: 'canonical', href: `${base}/privacy` }],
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
        TODO: юридический текст согласовать с заказчиком. Реквизиты оператора заполнены
        (data/site.ts → site.legal), но e-mail для обращений (site.email) пока не подтверждён.
      -->
      <div class="mt-10 flex flex-col gap-6 text-ink-soft [&_h2]:mt-4 [&_h2]:text-ink [&_li]:leading-relaxed [&_p]:leading-relaxed">
        <p>
          Настоящая политика описывает, как {{ site.legal.entity || 'оператор сайта' }}
          (далее — «Академия») обрабатывает персональные данные посетителей сайта
          футбольной академии «НЕО» в городе {{ site.city }}.
        </p>

        <dl v-if="site.legal.inn" class="grid grid-cols-[8rem_1fr] gap-x-3 gap-y-1.5 text-sm sm:grid-cols-[9rem_1fr]">
          <dt class="font-semibold text-ink">ИНН</dt>
          <dd>{{ site.legal.inn }}</dd>
          <dt class="font-semibold text-ink">КПП</dt>
          <dd>{{ site.legal.kpp }}</dd>
          <dt class="font-semibold text-ink">ОГРН</dt>
          <dd>{{ site.legal.ogrn }}</dd>
          <dt class="font-semibold text-ink">Юридический адрес</dt>
          <dd>{{ site.legal.address }}</dd>
        </dl>

        <h2 class="text-xl font-bold">1. Какие данные мы собираем</h2>
        <p>
          Через форму записи на пробное занятие Академия получает: имя ребёнка, возрастную группу
          и контактный телефон родителя или законного представителя. Иные данные сайт не запрашивает
          и не собирает автоматически, за исключением технической информации веб-сервера
          (IP-адрес, дата и время запроса), необходимой для защиты от спама.
        </p>

        <h2 class="text-xl font-bold">2. Зачем мы их используем</h2>
        <p>
          Единственная цель — связаться с вами, согласовать время пробной тренировки и ответить
          на вопросы о занятиях. Данные не используются для рассылок и не передаются третьим лицам
          в рекламных целях.
        </p>

        <h2 class="text-xl font-bold">3. Основание обработки</h2>
        <p>
          Обработка выполняется на основании вашего согласия, которое вы даёте, отмечая
          соответствующий пункт при отправке формы. Согласие можно отозвать в любой момент,
          сообщив об этом по телефону
          <a :href="site.phone.href" class="font-semibold text-neo-600 underline underline-offset-2">
            {{ site.phone.display }}</a>.
        </p>

        <h2 class="text-xl font-bold">4. Как мы храним данные</h2>
        <p>
          Заявка передаётся в закрытый рабочий чат тренеров и хранится не дольше, чем необходимо
          для записи ребёнка на занятие. Доступ к заявкам есть только у сотрудников Академии.
          Мы принимаем разумные организационные и технические меры для защиты данных
          от неправомерного доступа.
        </p>

        <h2 class="text-xl font-bold">5. Файлы cookie</h2>
        <p>
          Сайт не использует рекламные и аналитические cookie-файлы сторонних сервисов.
          <!-- TODO: если позже подключите Яндекс.Метрику или иную аналитику — дополнить этот пункт. -->
        </p>

        <h2 class="text-xl font-bold">6. Ваши права</h2>
        <p>
          Вы вправе запросить сведения об обработке своих данных, потребовать их уточнения,
          блокирования или удаления. Для этого достаточно позвонить по указанному телефону
          <span v-if="site.email">или написать на {{ site.email }}</span>.
        </p>

        <h2 class="text-xl font-bold">7. Изменения политики</h2>
        <p>
          Академия может обновлять эту политику. Актуальная редакция всегда доступна
          на этой странице.
        </p>
      </div>

      <BaseButton to="/" variant="primary" class="mt-12">Вернуться на сайт</BaseButton>
    </div>
  </article>
</template>

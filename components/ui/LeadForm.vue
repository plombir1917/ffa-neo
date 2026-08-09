<script setup lang="ts">
import { ageOptions, useLeadForm } from '~/composables/useLeadForm'

const props = withDefaults(
  defineProps<{
    /** попадает в уведомление тренеру — видно, из какого блока пришла заявка */
    source: string
    title?: string
    subtitle?: string
  }>(),
  {
    title: 'Бесплатное пробное занятие',
    subtitle: 'Оставьте номер — перезвоним и подберём удобное время',
  },
)

const { form, errors, status, serverError, touched, submit, validate, onPhoneInput }
  = useLeadForm(props.source)

const uid = useId()
const fieldId = (name: string) => `${uid}-${name}`
</script>

<template>
  <div class="rounded-[1.75rem] bg-white p-6 text-ink shadow-[var(--shadow-neo-lg)] md:p-8">
    <!-- Успешная отправка -->
    <div v-if="status === 'success'" class="flex flex-col items-center py-6 text-center">
      <span class="grid h-14 w-14 place-items-center rounded-full bg-neo-600 text-white">
        <svg class="h-7 w-7" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="m5 13 4 4L19 7" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      </span>
      <p class="mt-5 font-display text-xl font-bold">Заявка принята</p>
      <p class="mt-2 max-w-xs text-sm text-ink-soft">
        Мы позвоним по номеру {{ form.phone }} и согласуем время пробной тренировки.
      </p>
    </div>

    <form v-else novalidate @submit.prevent="submit">
      <p class="font-display text-xl font-bold md:text-2xl">{{ title }}</p>
      <p class="mt-2 text-sm text-ink-soft">{{ subtitle }}</p>

      <div class="mt-6 flex flex-col gap-4">
        <div>
          <label class="field-label" :for="fieldId('name')">Имя ребёнка</label>
          <input
            :id="fieldId('name')"
            v-model="form.name"
            class="field-input"
            type="text"
            autocomplete="off"
            placeholder="Например, Артём"
            :aria-invalid="Boolean(errors.name)"
            :aria-describedby="errors.name ? fieldId('name-error') : undefined"
            @blur="touched && validate()"
          >
          <p v-if="errors.name" :id="fieldId('name-error')" class="field-error">{{ errors.name }}</p>
        </div>

        <div>
          <label class="field-label" :for="fieldId('age')">Возраст</label>
          <select
            :id="fieldId('age')"
            v-model="form.age"
            class="field-input appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%237d7889%22%20stroke-width%3D%222%22%20stroke-linecap%3D%22round%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[length:20px] bg-[right_1rem_center] bg-no-repeat pr-11"
            :class="!form.age && 'text-ink-muted'"
            :aria-invalid="Boolean(errors.age)"
            :aria-describedby="errors.age ? fieldId('age-error') : undefined"
          >
            <option value="" disabled>Выберите группу</option>
            <option v-for="option in ageOptions" :key="option.value" :value="option.value">
              {{ option.label }}
            </option>
          </select>
          <p v-if="errors.age" :id="fieldId('age-error')" class="field-error">{{ errors.age }}</p>
        </div>

        <div>
          <label class="field-label" :for="fieldId('phone')">Телефон</label>
          <input
            :id="fieldId('phone')"
            :value="form.phone"
            class="field-input"
            type="tel"
            inputmode="tel"
            autocomplete="tel"
            placeholder="+7 (___) ___-__-__"
            :aria-invalid="Boolean(errors.phone)"
            :aria-describedby="errors.phone ? fieldId('phone-error') : undefined"
            @input="onPhoneInput"
            @blur="touched && validate()"
          >
          <p v-if="errors.phone" :id="fieldId('phone-error')" class="field-error">{{ errors.phone }}</p>
        </div>
      </div>

      <!-- honeypot: скрыт и от глаз, и от табуляции; заполняют только боты -->
      <div class="absolute left-[-9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label :for="fieldId('company')">Компания</label>
        <input :id="fieldId('company')" v-model="form.company" type="text" tabindex="-1" autocomplete="off">
      </div>

      <label class="mt-5 flex cursor-pointer items-start gap-3 text-xs leading-relaxed text-ink-soft">
        <input
          v-model="form.consent"
          type="checkbox"
          class="mt-0.5 h-4 w-4 shrink-0 accent-[var(--color-neo-600)]"
          :aria-invalid="Boolean(errors.consent)"
        >
        <span>
          Согласен с
          <NuxtLink to="/privacy" class="underline underline-offset-2 hover:text-neo-600">
            обработкой персональных данных
          </NuxtLink>
        </span>
      </label>
      <p v-if="errors.consent" class="field-error">{{ errors.consent }}</p>

      <BaseButton
        type="submit"
        variant="primary"
        size="lg"
        class="mt-5 w-full"
        :disabled="status === 'sending'"
        :arrow="status !== 'sending'"
      >
        {{ status === 'sending' ? 'Отправляем…' : 'Записаться на занятие' }}
      </BaseButton>

      <p v-if="status === 'error'" class="mt-3 text-center text-sm text-red-600" role="alert">
        {{ serverError }}
      </p>
    </form>
  </div>
</template>

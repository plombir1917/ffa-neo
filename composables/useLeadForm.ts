import { programs } from '~/data/programs'

export type LeadStatus = 'idle' | 'sending' | 'success' | 'error'

/** Варианты возраста в форме собираются из тех же данных, что и блок «Программы». */
export const ageOptions = programs.map((p) => ({ value: p.id, label: `${p.age} · ${p.name}` }))

/** Буквы (в т.ч. кириллица), пробелы, дефис и апостроф — без цифр и прочих символов. */
const NAME_PATTERN = /^\p{L}[\p{L}\s'-]{1,59}$/u

/** Форматирует ввод в вид +7 (999) 123-45-67, откуда бы пользователь ни начал набирать. */
export function formatRuPhone(input: string): string {
  let digits = input.replace(/\D/g, '')
  if (!digits) return ''

  // 8XXXXXXXXXX и 9XXXXXXXXX приводим к 7XXXXXXXXXX
  if (digits[0] === '8') digits = `7${digits.slice(1)}`
  else if (digits[0] !== '7') digits = `7${digits}`
  digits = digits.slice(0, 11)

  const rest = digits.slice(1)
  let out = '+7'
  if (rest.length) out += ` (${rest.slice(0, 3)}`
  if (rest.length > 3) out += `) ${rest.slice(3, 6)}`
  if (rest.length > 6) out += `-${rest.slice(6, 8)}`
  if (rest.length > 8) out += `-${rest.slice(8, 10)}`
  return out
}

/**
 * Состояние и валидация формы записи на пробное занятие.
 * `source` попадает в уведомление — видно, из какого блока пришла заявка.
 */
export function useLeadForm(source: string) {
  const form = reactive({
    name: '',
    age: '',
    phone: '',
    consent: false,
    /** honeypot: люди это поле не видят и не заполняют */
    company: '',
  })

  const errors = reactive<Record<'name' | 'age' | 'phone' | 'consent', string>>({
    name: '',
    age: '',
    phone: '',
    consent: '',
  })

  const status = ref<LeadStatus>('idle')
  const serverError = ref('')
  const touched = ref(false)

  function validate(): boolean {
    const name = form.name.trim()
    if (!name) errors.name = 'Укажите имя ребёнка'
    else if (name.length < 2) errors.name = 'Имя слишком короткое'
    else if (name.length > 60) errors.name = 'Имя слишком длинное'
    else if (!NAME_PATTERN.test(name)) errors.name = 'Имя может содержать только буквы'
    else errors.name = ''

    errors.age = form.age ? '' : 'Выберите возраст'
    errors.phone = form.phone.replace(/\D/g, '').length === 11 ? '' : 'Введите номер полностью'
    errors.consent = form.consent ? '' : 'Нужно согласие на обработку данных'
    return !errors.name && !errors.age && !errors.phone && !errors.consent
  }

  /** Пока поле не тронуто отправкой — ошибку не показываем, только фиксируем значение. */
  function onNameInput(event: Event) {
    form.name = (event.target as HTMLInputElement).value
    if (touched.value) validate()
  }

  function onPhoneInput(event: Event) {
    const target = event.target as HTMLInputElement
    form.phone = formatRuPhone(target.value)
    if (touched.value) validate()
  }

  /** Общий обработчик для select и чекбокса: значение уже обновил v-model, осталось перевалидировать. */
  function onFieldChange() {
    if (touched.value) validate()
  }

  async function submit() {
    touched.value = true
    if (!validate() || status.value === 'sending') return

    status.value = 'sending'
    serverError.value = ''

    try {
      await $fetch('/api/lead', {
        method: 'POST',
        body: {
          name: form.name.trim(),
          age: form.age,
          phone: form.phone,
          consent: form.consent,
          company: form.company,
          source,
        },
      })
      status.value = 'success'
      // Цель «lead» в Метрике: конверсия считается по факту принятой заявки,
      // а не по нажатию кнопки — иначе в статистику попадут неудачные отправки.
      reachGoal('lead')
    } catch (e) {
      status.value = 'error'
      serverError.value =
        (e as { data?: { message?: string } })?.data?.message
        || 'Не получилось отправить заявку. Позвоните нам — примем запись по телефону.'
    }
  }

  function reset() {
    form.name = ''
    form.age = ''
    form.phone = ''
    form.consent = false
    touched.value = false
    status.value = 'idle'
  }

  return {
    form,
    errors,
    status,
    serverError,
    touched,
    submit,
    validate,
    onNameInput,
    onPhoneInput,
    onFieldChange,
    reset,
  }
}

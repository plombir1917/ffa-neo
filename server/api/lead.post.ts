import { sendLeadToTelegram } from '../utils/telegram'

const AGE_GROUPS = ['start', 'development', 'mastery']

/** Буквы (в т.ч. кириллица), пробелы, дефис и апостроф, 2–60 символов — как на клиенте. */
const NAME_PATTERN = /^\p{L}[\p{L}\s'-]{1,59}$/u

/** Простое ограничение частоты: 5 заявок с одного IP за 10 минут. */
const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map<string, number[]>()

function isRateLimited(ip: string): boolean {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)

  // чтобы карта не росла бесконечно на долгоживущем процессе
  if (hits.size > 5000) {
    for (const [key, times] of hits) {
      if (!times.some((t) => now - t < WINDOW_MS)) hits.delete(key)
    }
  }

  return recent.length > MAX_PER_WINDOW
}

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)

  // Honeypot: поле скрыто от людей, заполняют его только боты.
  // Отвечаем успехом, чтобы не подсказывать спамеру, что он раскрыт.
  if (typeof body?.company === 'string' && body.company.trim() !== '') {
    return { ok: true }
  }

  const ip = getRequestHeader(event, 'x-forwarded-for')?.split(',')[0]?.trim()
    || event.node.req.socket.remoteAddress
    || 'unknown'

  if (isRateLimited(ip)) {
    throw createError({
      statusCode: 429,
      message: 'Слишком много заявок подряд. Позвоните нам — примем запись по телефону.',
    })
  }

  const name = String(body?.name ?? '').trim()
  const age = String(body?.age ?? '')
  const phone = String(body?.phone ?? '')
  const source = String(body?.source ?? 'сайт').slice(0, 60)
  const digits = phone.replace(/\D/g, '')

  if (!NAME_PATTERN.test(name)) {
    throw createError({ statusCode: 400, message: 'Укажите имя ребёнка' })
  }
  if (!AGE_GROUPS.includes(age)) {
    throw createError({ statusCode: 400, message: 'Выберите возраст' })
  }
  if (digits.length !== 11 || !digits.startsWith('7')) {
    throw createError({ statusCode: 400, message: 'Введите корректный номер телефона' })
  }
  if (body?.consent !== true) {
    throw createError({ statusCode: 400, message: 'Нужно согласие на обработку персональных данных' })
  }

  try {
    await sendLeadToTelegram({ name, age, phone: `+${digits}`, source })
  } catch (error) {
    // Заявку не теряем: пишем в лог, чтобы её можно было достать вручную.
    console.error('[lead] не удалось отправить в Telegram:', error, { name, phone, age, source })
    throw createError({
      statusCode: 502,
      message: 'Не получилось отправить заявку. Позвоните нам — примем запись по телефону.',
    })
  }

  return { ok: true }
})

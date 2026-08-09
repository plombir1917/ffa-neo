/** Отправка заявки в Telegram-чат тренеров. */

export type Lead = {
  name: string
  age: string
  phone: string
  source: string
}

const AGE_LABELS: Record<string, string> = {
  start: '3–5 лет · Старт',
  development: '6–9 лет · Развитие',
  mastery: '10+ лет · Мастерство',
}

function escapeHtml(value: string) {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export function formatLeadMessage(lead: Lead) {
  const time = new Date().toLocaleString('ru-RU', { timeZone: 'Europe/Moscow' })

  return [
    '<b>⚽ Новая заявка с сайта</b>',
    '',
    `<b>Имя ребёнка:</b> ${escapeHtml(lead.name)}`,
    `<b>Возраст:</b> ${escapeHtml(AGE_LABELS[lead.age] ?? lead.age)}`,
    `<b>Телефон:</b> ${escapeHtml(lead.phone)}`,
    '',
    `<i>Блок: ${escapeHtml(lead.source)} · ${time} (МСК)</i>`,
  ].join('\n')
}

/**
 * Возвращает `true`, если сообщение ушло в Telegram.
 * Если токен или chat_id не заданы — заявка не теряется, а пишется в лог сервера,
 * чтобы сайт можно было разрабатывать и демонстрировать без секретов.
 */
export async function sendLeadToTelegram(lead: Lead): Promise<boolean> {
  const { telegramBotToken, telegramChatId } = useRuntimeConfig()

  if (!telegramBotToken || !telegramChatId) {
    console.info('[lead] Telegram не настроен, заявка только в логе:', lead)
    return false
  }

  await $fetch(`https://api.telegram.org/bot${telegramBotToken}/sendMessage`, {
    method: 'POST',
    body: {
      chat_id: telegramChatId,
      text: formatLeadMessage(lead),
      parse_mode: 'HTML',
      disable_web_page_preview: true,
    },
  })

  return true
}

import { Capacitor } from '@capacitor/core'
import { LocalNotifications } from '@capacitor/local-notifications'

// Lembretes locais agendados NATIVAMENTE (iOS).
//
// O que veio antes: `new Notification()` da Web Notifications API dentro de um
// setTimeout. Não funcionava no app — o WKWebView não expõe `Notification`, e o
// timer morria junto com o app fechado. Ou seja: quem fechava o app (todo mundo)
// nunca recebia nada.
//
// Como funciona agora: o app agenda uma escada de lembretes FUTUROS e cancela
// tudo a cada abertura, reagendando a partir dali. Se a criança volta, os
// lembretes antigos somem e a escada recomeça. Se ela some, os que já estavam
// agendados disparam sozinhos — sem app aberto, sem servidor.

const REMINDER_HOUR_KEY = 'zapfy_reminder_hour'
const DEFAULT_HOUR = 19

// Dias (a partir de hoje) em que um lembrete é agendado. Diário na primeira
// semana, onde o hábito se forma; espaçado depois, pra não virar barulho.
const LADDER = [0, 1, 2, 3, 5, 7, 10, 14]

const idFor = offset => 100 + offset

export const isNative = () => Capacitor.isNativePlatform()

export function getReminderHour() {
  const raw = parseInt(localStorage.getItem(REMINDER_HOUR_KEY) || '', 10)
  return Number.isInteger(raw) && raw >= 0 && raw <= 23 ? raw : DEFAULT_HOUR
}

export function setReminderHour(hour) {
  if (!Number.isInteger(hour) || hour < 0 || hour > 23) return
  localStorage.setItem(REMINDER_HOUR_KEY, String(hour))
}

export async function hasNotificationPermission() {
  if (!isNative()) return false
  try {
    const { display } = await LocalNotifications.checkPermissions()
    return display === 'granted'
  } catch {
    return false
  }
}

// Só chame a partir de um gesto do usuário (ex.: botão "Quero o lembrete").
// O diálogo do iOS aparece UMA vez na vida do app — queimá-lo sem contexto
// custa a permissão pra sempre.
export async function requestNotificationPermission() {
  if (!isNative()) return false
  try {
    const { display } = await LocalNotifications.checkPermissions()
    if (display === 'granted') return true
    if (display === 'denied') return false
    const res = await LocalNotifications.requestPermissions()
    return res.display === 'granted'
  } catch {
    return false
  }
}

// Voz do Zappy: consequência dita como fato, nunca culpa. Sumir é normal,
// voltar é comemorado — nada aqui cobra ou envergonha.
function contentFor(offset, { companyName, streak }) {
  const name = companyName || 'sua empresa'
  const title = companyName || 'Zapfy'

  if (offset <= 1 && streak > 0) {
    return {
      title,
      body: `Sua sequência de ${streak} ${streak === 1 ? 'dia' : 'dias'} apaga hoje. Dois minutos seguram ela.`,
    }
  }
  if (offset <= 1) {
    return { title, body: `Zappy separou a missão de hoje da ${name}.` }
  }
  if (offset <= 3) {
    return { title, body: `A ${name} tá parada faz ${offset} dias. Bora destravar?` }
  }
  if (offset <= 7) {
    return { title, body: `Zappy guardou a ${name} do jeitinho que você deixou. Abre lá.` }
  }
  return { title, body: `A ${name} continua sua. É só abrir que o Zappy mostra onde você parou.` }
}

/**
 * Cancela os lembretes pendentes e reagenda a escada inteira a partir de agora.
 * Chamado a cada abertura do app: voltar zera o relógio da ausência.
 *
 * @param {object}  opts
 * @param {string}  opts.companyName  nome da empresa da criança
 * @param {number}  opts.streak       ofensiva atual
 * @param {boolean} opts.practicedToday  se já fez lição hoje, pula o lembrete de hoje
 */
export async function refreshReminders({ companyName, streak = 0, practicedToday = false } = {}) {
  if (!isNative()) return false
  if (!(await hasNotificationPermission())) return false

  try {
    await cancelReminders()

    const hour = getReminderHour()
    const now = new Date()
    const notifications = []

    for (const offset of LADDER) {
      const at = new Date(now)
      at.setDate(at.getDate() + offset)
      at.setHours(hour, 0, 0, 0)

      // Hoje só entra se o horário ainda não passou e a criança ainda não praticou.
      if (offset === 0 && (practicedToday || at <= now)) continue

      const { title, body } = contentFor(offset, { companyName, streak })
      notifications.push({
        id: idFor(offset),
        title,
        body,
        schedule: { at, allowWhileIdle: true },
      })
    }

    if (notifications.length) await LocalNotifications.schedule({ notifications })
    return true
  } catch (err) {
    console.warn('[notifications] falha ao agendar', err)
    return false
  }
}

export async function cancelReminders() {
  if (!isNative()) return
  try {
    const pending = await LocalNotifications.getPending()
    const ours = pending.notifications.filter(n => LADDER.some(o => idFor(o) === n.id))
    if (ours.length) await LocalNotifications.cancel({ notifications: ours })
  } catch (err) {
    console.warn('[notifications] falha ao cancelar', err)
  }
}

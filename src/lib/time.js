import { EVENT } from '../config/event'

export const EVENT_TIME = Date.parse(EVENT.startsAtISO)
const ONGOING_WINDOW_MS = 3 * 3600 * 1000

export function getCountdown(now = Date.now(), target = EVENT_TIME) {
  const diff = target - now
  if (diff <= 0) {
    return { passed: true, ongoing: -diff < ONGOING_WINDOW_MS, days: 0, hours: 0, minutes: 0, seconds: 0 }
  }
  const total = Math.floor(diff / 1000)
  return {
    passed: false,
    ongoing: false,
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60
  }
}

export function getEventParts(target = EVENT_TIME, tz = EVENT.tz) {
  const d = new Date(target)
  const f = (opts) => new Intl.DateTimeFormat('en-US', { timeZone: tz, ...opts }).format(d)
  return {
    day: f({ day: '2-digit' }),
    month: f({ month: 'long' }),
    year: f({ year: 'numeric' }),
    weekday: f({ weekday: 'long' }),
    time: f({ hour: 'numeric', minute: '2-digit', hour12: true })
  }
}

import { nameKnown } from './reveal'
import { EVENT } from '../config/event'
import { EVENT_TIME, getEventParts } from './time'

const esc = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\;').replace(/,/g, '\\,').replace(/\n/g, '\\n')
const stamp = (ms) => new Date(ms).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '')

// Downloads a calendar file (.ics). The end time is not part of the invitation, so a 2 hour slot is used.
export function downloadCalendar() {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Baptism Invitation//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:baptism-${stamp(EVENT_TIME)}@invitation`,
    `DTSTAMP:${stamp(Date.now())}`,
    `DTSTART:${stamp(EVENT_TIME)}`,
    `DTEND:${stamp(EVENT_TIME + 2 * 3600 * 1000)}`,
    `SUMMARY:${esc(`Holy Baptism of ${who()}`)}`,
    `LOCATION:${esc(`${EVENT.church.name}, ${EVENT.church.place}`)}`,
    `DESCRIPTION:${esc(`Celebration follows at ${EVENT.hall.name}, ${EVENT.hall.place}. With love, ${EVENT.parents}.`)}`,
    'END:VEVENT',
    'END:VCALENDAR'
  ]
  const blob = new Blob([lines.join('\r\n')], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = 'lyzal-baptism.ics'
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 4000)
}

const who = () => (nameKnown() ? EVENT.childFull : 'our little prince')

export function whatsappLink() {
  const p = getEventParts()
  const text = `You are invited to the Holy Baptism of ${who()}. ${p.weekday}, ${Number(p.day)} ${p.month} ${p.year}, ${p.time} at ${EVENT.church.name}, ${EVENT.church.place}. ${window.location.href}`
  return `https://wa.me/?text=${encodeURIComponent(text)}`
}

import { useEffect, useRef, useState } from 'react'
import { Church, PartyPopper, Timer, MapPin, Heart, CalendarPlus, X } from 'lucide-react'
import { EVENT, SECTIONS } from '../config/event'
import { getCountdown, getEventParts } from '../lib/time'
import { downloadCalendar } from '../lib/invite'

// Scroll companions: a side rail (progress + section dots) and small info pops that appear once per section.
function popFor(id) {
  const p = getEventParts()
  switch (id) {
    case 'ceremony':
      return { Icon: Church, title: 'Holy Baptism', body: `${p.weekday}, ${Number(p.day)} ${p.month} ${p.year} at ${p.time}, ${EVENT.church.name}, ${EVENT.church.place}.`, action: { label: 'Add to calendar', Icon: CalendarPlus, run: downloadCalendar } }
    case 'celebration':
      return { Icon: PartyPopper, title: 'Celebration follows', body: `Join us at ${EVENT.hall.name}, ${EVENT.hall.place}, after the sacrament.` }
    case 'countdown': {
      const c = getCountdown()
      const body = c.passed
        ? (c.ongoing ? 'The celebration is happening now.' : 'Thank you for celebrating with us.')
        : c.days > 0 ? `${c.days} ${c.days === 1 ? 'day' : 'days'} to go until the big day.` : `${c.hours}h ${c.minutes}m to go. It is almost time.`
      return { Icon: Timer, title: 'Counting down', body }
    }
    case 'location':
      return { Icon: MapPin, title: 'Finding the way', body: 'Tap Get Directions on either place to open it in Google Maps.' }
    case 'blessing':
      return { Icon: Heart, title: 'With love', body: `Thank you for being part of this blessed beginning. ${EVENT.parents}.` }
    default:
      return null
  }
}

export default function ScrollExtras({ live }) {
  const [active, setActive] = useState('invitation')
  const [pop, setPop] = useState(null)
  const seen = useRef(new Set(['invitation']))
  const railRef = useRef(null)
  const timer = useRef(0)

  useEffect(() => {
    if (!live) return
    const els = SECTIONS.map((s) => document.getElementById(s.id)).filter(Boolean)
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) setActive(e.target.id) })
    }, { rootMargin: '-45% 0px -45% 0px', threshold: 0 })
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [live])

  useEffect(() => {
    if (!live) return
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      railRef.current?.style.setProperty('--p', p.toFixed(3))
      document.documentElement.style.setProperty('--hs', Math.min(1, window.scrollY / Math.max(1, window.innerHeight * 0.9)).toFixed(3))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [live])

  useEffect(() => {
    if (!live || seen.current.has(active)) return
    const data = popFor(active)
    if (!data) return
    seen.current.add(active)
    clearTimeout(timer.current)
    setPop({ id: active, ...data })
    timer.current = setTimeout(() => setPop(null), 7000)
  }, [active, live])
  useEffect(() => () => clearTimeout(timer.current), [])

  const close = () => { clearTimeout(timer.current); setPop(null) }
  const go = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      <nav ref={railRef} className={`rail ${live ? 'is-on' : ''}`} aria-label="Invitation sections">
        <i className="rail__fill" aria-hidden="true" />
        {SECTIONS.map((s) => (
          <button key={s.id} type="button" className={`rail__dot ${active === s.id ? 'is-active' : ''}`} onClick={() => go(s.id)} aria-label={`Go to ${s.label}`} aria-current={active === s.id ? 'true' : undefined}>
            <i aria-hidden="true" /><span aria-hidden="true">{s.label}</span>
          </button>
        ))}
      </nav>

      <div className={`pop ${pop ? 'is-on' : ''}`} role="status" aria-live="polite">
        {pop && (
          <div className="pop__in" key={pop.id}>
            <span className="pop__ic" aria-hidden="true"><pop.Icon size={18} strokeWidth={1.6} /></span>
            <div className="pop__tx">
              <p className="pop__t">{pop.title}</p>
              <p className="pop__b">{pop.body}</p>
              {pop.action && (
                <button type="button" className="pop__a" onClick={pop.action.run}><pop.action.Icon size={14} strokeWidth={1.8} aria-hidden="true" />{pop.action.label}</button>
              )}
            </div>
            <button type="button" className="pop__x" onClick={close} aria-label="Dismiss"><X size={16} aria-hidden="true" /></button>
          </div>
        )}
      </div>
    </>
  )
}

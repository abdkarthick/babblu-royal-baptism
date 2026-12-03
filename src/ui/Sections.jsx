import { useEffect, useRef, useState } from 'react'
import { Church, Sparkles, Navigation, MapPin, Copy, Check, CalendarPlus, Share2 } from 'lucide-react'
import { Sprig, Drapes, Crown, Wave, Divider } from './Decor'
import { Crown3D, Cross3D } from './Decor3D'
import { FlipCard, Hourglass3D } from './Countdown3D'
import ScratchName from './ScratchName'
import { nameKnown } from '../lib/reveal'
import { burst } from '../lib/confetti'
import { EVENT, mapLinks } from '../config/event'
import { getCountdown, getEventParts } from '../lib/time'
import { downloadCalendar, whatsappLink } from '../lib/invite'

const NAVY = '#17263C'

// A golden thread that links one chapter of the invitation to the next.
function Thread({ next, href }) {
  return (
    <a className="thread" href={href} data-r="up" aria-label={`Continue to ${next}`}>
      <i className="thread__line"><b /></i>
      <i className="thread__node" />
      <span>Next &middot; {next}</span>
    </a>
  )
}

function Arch({ children, className = '', pop = false, shape = 'gothic' }) {
  return (
    <div className={`archw ${className}`} data-shape={shape} {...(pop ? { 'data-r': 'pop' } : {})}>
      <div className="arch"><div className="arch__in">{children}</div></div>
    </div>
  )
}

export function Hero() {
  const e = getEventParts()
  return (
    <section id="invitation" className="sec sec--sky hero" aria-labelledby="hero-title">
      <div className="card card--hero pkgrp pkgrp--hero" data-r="up">
        <Drapes /><Sprig className="sprig--bl" /><Sprig className="sprig--br" />
        <Crown3D size={74} />
        <p className="eyebrow">Together with their families</p>
        <h1 id="hero-title" className="script script--hero">You&rsquo;re Invited</h1>
        <p className="italic">to the Holy Baptism of our little prince</p>
        <ScratchName />
        <Divider />
        <div className="when">
          <div><span className="when__k">{e.weekday}</span></div>
          <div className="when__day"><b>{e.day}</b><span>{e.month} {e.year}</span></div>
          <div><span className="when__k">{e.time}</span></div>
        </div>
        <p className="place"><strong>{EVENT.church.name}</strong><span>{EVENT.church.place}</span></p>
        <p className="tag">Our Little Prince</p>
      </div>
      <Thread next="The Sacrament" href="#ceremony" />
    </section>
  )
}

export function Ceremony() {
  const e = getEventParts()
  const known = nameKnown()
  return (
    <>
      <Wave from="transparent" to={NAVY} />
      <section id="ceremony" className="sec sec--navy" aria-labelledby="cer-title">
        <div className="stars" aria-hidden="true" />
        <p className="eyebrow eyebrow--light" data-r="up">With grateful hearts</p>
        <h2 id="cer-title" className="script script--l light" data-r="up">Holy Baptism</h2>
        <p className="lead light" data-r="up">
          Parents <strong>{EVENT.parents}</strong> joyfully invite you to witness {known ? <>their son, <strong>{EVENT.childFull}</strong>,</> : 'their little prince'} receive the sacrament of baptism.
        </p>
        <Arch className="arch--ivory" shape="gothic" pop>
          <div className="pkgrp">
            <Cross3D size={56} />
            <p className="eyebrow">The Sacrament</p>
            <h3 className="script script--m">{e.weekday}, {Number(e.day)} {e.month}</h3>
            <p className="big-time">{e.time} <small>IST</small></p>
            <Divider />
            <p className="venue-name">{EVENT.church.name}</p>
            <p className="venue-place">{EVENT.church.place}</p>
            <a className="btn btn--gold" href="#location"><MapPin size={16} aria-hidden="true" /> View Location</a>
          </div>
        </Arch>
        <Thread next="The Celebration" href="#celebration" />
      </section>
    </>
  )
}

export function Celebration() {
  return (
    <>
      <Wave from={NAVY} to="transparent" flip />
      <section id="celebration" className="sec sec--sky" aria-labelledby="cel-title">
        <div className="fete pkgrp" data-r="pop">
          <Sprig className="sprig--tl" /><Sprig className="sprig--br" />
          <i className="fete__tag" aria-hidden="true">II</i>
          <p className="eyebrow">After the sacrament</p>
          <h2 id="cel-title" className="script script--l">Celebration</h2>
          <p className="italic">&amp; Reception</p>
          <Divider />
          <p className="venue-name">{EVENT.hall.name}</p>
          <p className="lead">Please join us in joyful celebration, in a hall of ivory, gold and fresh flowers, as we give thanks together with family and friends.</p>
          <a className="btn btn--navy" href="#location"><MapPin size={16} aria-hidden="true" /> View Location</a>
        </div>
        <Thread next="The Countdown" href="#countdown" />
      </section>
    </>
  )
}

export function Countdown() {
  const [now, setNow] = useState(() => Date.now())
  const [ring, setRing] = useState(0)
  const secRef = useRef(null)
  const countRef = useRef(null)
  const lastMin = useRef(null)
  useEffect(() => {
    let t
    const tick = () => { setNow(Date.now()); t = setTimeout(tick, 1000 - (Date.now() % 1000) + 8) }
    tick()
    const vis = () => { if (!document.hidden) { clearTimeout(t); tick() } }
    document.addEventListener('visibilitychange', vis)
    return () => { clearTimeout(t); document.removeEventListener('visibilitychange', vis) }
  }, [])
  const c = getCountdown(now)
  const e = getEventParts()
  const p = (n) => String(n).padStart(2, '0')
  const label = c.passed ? 'The event time has arrived' : `${c.days} days, ${c.hours} hours, ${c.minutes} minutes and ${c.seconds} seconds remain`

  // Turn the hourglass and shake the clock whenever the minute changes.
  useEffect(() => {
    if (lastMin.current !== null && lastMin.current !== c.minutes) {
      setRing((r) => r + 1)
      const el = countRef.current
      if (el) { el.classList.remove('is-shake'); void el.offsetWidth; el.classList.add('is-shake') }
    }
    lastMin.current = c.minutes
  }, [c.minutes])
  // Ring once as the section scrolls into view.
  useEffect(() => {
    const el = secRef.current
    if (!el || !('IntersectionObserver' in window)) return undefined
    let timer
    const io = new IntersectionObserver(([en]) => {
      if (en.isIntersecting) { timer = setTimeout(() => setRing((r) => r + 1), 700); io.disconnect() }
    }, { threshold: 0.35 })
    io.observe(el)
    return () => { clearTimeout(timer); io.disconnect() }
  }, [])
  const shake = () => {
    setRing((r) => r + 1)
    const el = countRef.current
    if (el) { el.classList.remove('is-shake'); void el.offsetWidth; el.classList.add('is-shake') }
  }
  return (
    <>
      <Wave from="transparent" to={NAVY} />
      <section id="countdown" ref={secRef} className="sec sec--navy" aria-labelledby="cnt-title">
        <div className="stars" aria-hidden="true" />
        <p className="eyebrow eyebrow--light" data-r="up">The blessed day draws near</p>
        <h2 id="cnt-title" className="script script--l light" data-r="up">Counting down</h2>
        <p className="italic light" data-r="up">until our little prince is baptised</p>
        <div className="cd" data-r="up">
          <Hourglass3D flip={ring} sec={c.passed ? 0 : c.seconds} onTap={shake} />
          <div ref={countRef} className="count" role="timer" aria-label={label}>
            {[['Days', c.days], ['Hours', c.hours], ['Minutes', c.minutes], ['Seconds', c.seconds]].map(([k, v]) => (
              <FlipCard key={k} value={p(v)} label={k} />
            ))}
          </div>
        </div>
        <p className="note light" data-r="up">
          {c.passed
            ? (c.ongoing ? 'With grateful hearts, we are gathered in prayer and celebration.' : 'Thank you for celebrating this blessed beginning with us.')
            : `${Number(e.day)} ${e.month} ${e.year} \u00b7 ${e.time} India Standard Time`}
        </p>
        <Thread next="Finding Your Way" href="#location" />
      </section>
    </>
  )
}

const VENUES = [
  { v: EVENT.church, Icon: Church, eyebrow: 'The Holy Baptism', shape: 'crest', line: '4 January 2027 · 4:00 PM' },
  { v: EVENT.hall, Icon: Sparkles, eyebrow: 'Celebration & Reception', shape: 'scallop', line: 'After the ceremony' }
]

function Venue({ v, Icon, eyebrow, line, shape }) {
  const [copied, setCopied] = useState(false)
  const links = mapLinks(v)
  const copy = async () => {
    try { await navigator.clipboard.writeText(`${v.name}, ${v.place}`); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* ignore */ }
  }
  return (
    <Arch className="arch--ivory" shape={shape} pop>
      <article className="pkgrp">
        <Icon className="arch__icon" strokeWidth={1.2} aria-hidden="true" />
        <p className="eyebrow">{eyebrow}</p>
        <h3 className="venue-name">{v.name}</h3>
        <p className="venue-place">{v.place}</p>
        <p className="italic small">{line}</p>
        <div className="actions">
          <a className="btn btn--gold" href={links.directions} target="_blank" rel="noopener noreferrer"><Navigation size={16} aria-hidden="true" /> Get Directions</a>
          <a className="btn btn--ghost" href={links.view} target="_blank" rel="noopener noreferrer"><MapPin size={16} aria-hidden="true" /> View Map</a>
        </div>
        <button type="button" className="linkbtn" onClick={copy} aria-live="polite">
          {copied ? <><Check size={14} aria-hidden="true" /> Copied</> : <><Copy size={14} aria-hidden="true" /> Copy name</>}
        </button>
      </article>
    </Arch>
  )
}

export function Locations() {
  return (
    <>
      <Wave from={NAVY} to="transparent" flip />
      <section id="location" className="sec sec--sky" aria-labelledby="loc-title">
        <p className="eyebrow" data-r="up">Finding your way</p>
        <h2 id="loc-title" className="script script--l" data-r="up">Event Details</h2>
        <p className="italic" data-r="up">Two sacred places to gather</p>
        <div className="venues">{VENUES.map((x) => <Venue key={x.v.key} {...x} />)}</div>
        <Thread next="A Blessing" href="#blessing" />
      </section>
    </>
  )
}

export function Blessing() {
  return (
    <>
      <Wave from="transparent" to={NAVY} />
      <section id="blessing" className="sec sec--navy sec--end" aria-labelledby="bl-title">
        <div className="stars" aria-hidden="true" />
        <Crown3D size={90} />
        <p className="eyebrow eyebrow--light" data-r="up">A blessing</p>
        <h2 id="bl-title" className="script script--l light" data-r="up">With grateful hearts</h2>
        <blockquote className="verse" data-r="up">
          &ldquo;Let the little children come to me, and do not hinder them, for to such belongs the kingdom of God.&rdquo;
          <cite>Mark 10:14</cite>
        </blockquote>
        <p className="lead light" data-r="up">May God&rsquo;s grace guide every step of our little prince&rsquo;s journey. Thank you for being part of this blessed beginning.</p>
        <Divider />
        <p className="eyebrow eyebrow--light" data-r="up">With love</p>
        <p className="script script--m light" data-r="up">{EVENT.parents}</p>
        <button type="button" className="btn btn--gold shower" data-r="up" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); burst(r.left + r.width / 2, r.top + r.height / 2, 70) }}><Sparkles size={16} aria-hidden="true" />Shower a blessing</button>
        <div className="share" data-r="up">
          <button type="button" className="btn btn--gold" onClick={downloadCalendar}><CalendarPlus size={16} aria-hidden="true" />Add to calendar</button>
          <a className="btn btn--line" href={whatsappLink()} target="_blank" rel="noopener noreferrer"><Share2 size={16} aria-hidden="true" />Share on WhatsApp</a>
        </div>
        <button type="button" className="linkbtn light" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Return to the beginning</button>
      </section>
    </>
  )
}

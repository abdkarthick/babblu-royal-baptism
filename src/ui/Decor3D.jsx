import { useEffect, useRef, useState } from 'react'

// Lightweight CSS-3D. A richly shaded SVG face sits in front of a stack of flat silhouette layers, which gives
// real thickness when the object turns. Light on the face is synced with the turn, and the animation pauses off screen.
const N = 16
const lerp = (a, b, t) => Math.round(a + (b - a) * t)
const tone = (t) => `rgb(${lerp(112, 200, t)},${lerp(84, 164, t)},${lerp(36, 84, t)})`

/* ---------- Crown ---------- */
const CROWN_BODY = 'M10 56 L8 22 L19 40 L29 12 L40 34 L50 6 L60 34 L71 12 L81 40 L92 22 L90 56 Z'
const PEAKS = [[8, 22, 4.2], [29, 12, 4.2], [50, 6, 5.2], [71, 12, 4.2], [92, 22, 4.2]]
function CrownFace() {
  return (
    <svg viewBox="0 0 100 76" className="x3d__face" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cr-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF4CF" /><stop offset=".22" stopColor="#EBD49A" /><stop offset=".45" stopColor="#C9A55D" />
          <stop offset=".6" stopColor="#F7E3A1" /><stop offset=".8" stopColor="#A9874F" /><stop offset="1" stopColor="#6F5222" />
        </linearGradient>
        <linearGradient id="cr-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#F6E4AC" /><stop offset=".35" stopColor="#C9A55D" /><stop offset=".7" stopColor="#9A7A3B" /><stop offset="1" stopColor="#6F5222" />
        </linearGradient>
        <radialGradient id="cr-p" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#F5EFE2" /><stop offset="1" stopColor="#B9AD92" /></radialGradient>
        <radialGradient id="cr-s" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#D5E6FF" /><stop offset=".35" stopColor="#5A82C0" /><stop offset="1" stopColor="#17263C" /></radialGradient>
      </defs>
      <path d={CROWN_BODY} fill="url(#cr-g)" stroke="#6F5222" strokeWidth=".9" strokeLinejoin="round" />
      <path d="M15 52 L12 29 L20 43 L29 20 L40 39 L50 15 L60 39 L71 20 L80 43 L88 29 L85 52 Z" fill="none" stroke="rgba(255,246,214,.75)" strokeWidth=".8" strokeLinejoin="round" />
      <path d="M17 50 Q26 41 34 50 T50 50 T66 50 T83 50" fill="none" stroke="#8D6F3C" strokeWidth=".9" opacity=".7" />
      <rect x="8" y="55" width="84" height="14" rx="3" fill="url(#cr-b)" stroke="#6F5222" strokeWidth=".9" />
      <path d="M11 58.2 H89" stroke="rgba(255,255,255,.55)" strokeWidth=".9" />
      {[[18, 'p', 2.8], [34, 's', 3.4], [50, 's', 4.4], [66, 's', 3.4], [82, 'p', 2.8]].map(([x, t, r]) => (
        <g key={x}><circle cx={x} cy="62.4" r={r + 1.2} fill="#8D6F3C" /><circle cx={x} cy="62.4" r={r} fill={`url(#cr-${t})`} /><circle cx={x - r * .3} cy={62.4 - r * .35} r={r * .25} fill="#fff" opacity=".85" /></g>
      ))}
      {PEAKS.map(([x, y, r]) => (
        <g key={x}><circle cx={x} cy={y} r={r + 1} fill="#8D6F3C" /><circle cx={x} cy={y} r={r} fill="url(#cr-p)" /><circle cx={x - r * .3} cy={y - r * .35} r={r * .25} fill="#fff" /></g>
      ))}
      <path className="x3d__glint" d="M29 6 L30.2 10.8 L35 12 L30.2 13.2 L29 18 L27.8 13.2 L23 12 L27.8 10.8 Z" fill="#fff" />
    </svg>
  )
}
function CrownSolid({ fill }) {
  return (
    <svg viewBox="0 0 100 76" className="x3d__face" aria-hidden="true" focusable="false" style={{ fill }}>
      <path d={CROWN_BODY} /><rect x="8" y="55" width="84" height="14" rx="3" />
      {PEAKS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r + 1} />)}
    </svg>
  )
}

/* ---------- Cross ---------- */
function arm(len) {
  return `M-3.6 0 L-3.6 ${-(len - 17)} Q-4 ${-(len - 8)} -9 ${-len} L9 ${-len} Q4 ${-(len - 8)} 3.6 ${-(len - 17)} L3.6 0 Z`
}
const ARMS = [[0, 27], [90, 25], [-90, 25], [180, 46]]
function CrossFace() {
  return (
    <svg viewBox="0 0 60 80" className="x3d__face" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="cx-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF4CF" /><stop offset=".25" stopColor="#E6CE8E" /><stop offset=".5" stopColor="#C29C54" />
          <stop offset=".62" stopColor="#F4DF9C" /><stop offset=".85" stopColor="#9A7A3B" /><stop offset="1" stopColor="#6F5222" />
        </linearGradient>
        <linearGradient id="cx-i" x1="1" y1="1" x2="0" y2="0">
          <stop offset="0" stopColor="#FBEBB8" /><stop offset=".5" stopColor="#CFA95F" /><stop offset="1" stopColor="#8D6F3C" />
        </linearGradient>
        <radialGradient id="cx-s" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#D5E6FF" /><stop offset=".35" stopColor="#5A82C0" /><stop offset="1" stopColor="#17263C" /></radialGradient>
        <radialGradient id="cx-p" cx=".35" cy=".3" r=".8"><stop offset="0" stopColor="#fff" /><stop offset=".4" stopColor="#F5EFE2" /><stop offset="1" stopColor="#B9AD92" /></radialGradient>
      </defs>
      <g transform="translate(30 30)">
        {ARMS.map(([r, len]) => (
          <g key={r} transform={`rotate(${r})`}>
            <path d={arm(len)} fill="url(#cx-g)" stroke="#6F5222" strokeWidth=".9" strokeLinejoin="round" />
            <path d={arm(len)} transform="scale(.5 .9)" fill="url(#cx-i)" stroke="rgba(255,246,214,.8)" strokeWidth=".7" strokeLinejoin="round" />
            <circle cy={-(len - 4)} r="2.3" fill="#8D6F3C" /><circle cy={-(len - 4)} r="1.8" fill="url(#cx-p)" />
          </g>
        ))}
        <circle r="9.2" fill="url(#cx-g)" stroke="#6F5222" strokeWidth=".9" />
        <circle r="6.6" fill="#8D6F3C" /><circle r="5.5" fill="url(#cx-s)" />
        <circle cx="-1.8" cy="-2" r="1.5" fill="#fff" opacity=".9" />
      </g>
      <path className="x3d__glint" d="M16 12 L17 16 L21 17 L17 18 L16 22 L15 18 L11 17 L15 16 Z" fill="#fff" />
    </svg>
  )
}
function CrossSolid({ fill }) {
  return (
    <svg viewBox="0 0 60 80" className="x3d__face" aria-hidden="true" focusable="false" style={{ fill }}>
      <g transform="translate(30 30)">{ARMS.map(([r, len]) => <path key={r} transform={`rotate(${r})`} d={arm(len)} />)}<circle r="9.2" /></g>
    </svg>
  )
}

/* ---------- Hourglass (sand level follows the seconds) ---------- */
const TOP_BULB = 'M24 18 L76 18 C76 46 56 58 54 74 L46 74 C44 58 24 46 24 18 Z'
const BOT_BULB = 'M46 78 L54 78 C56 94 76 106 76 134 L24 134 C24 106 44 94 46 78 Z'
function GlassFace({ sec = 0, jump = false }) {
  const left = (60 - sec) / 60
  const done = sec / 60
  const tr = jump ? 'none' : 'transform 1s linear'
  return (
    <svg viewBox="0 0 100 150" className="x3d__face" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="hg-g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FFF4CF" /><stop offset=".3" stopColor="#E6CE8E" /><stop offset=".55" stopColor="#C29C54" /><stop offset=".75" stopColor="#F4DF9C" /><stop offset="1" stopColor="#7A5D2C" />
        </linearGradient>
        <linearGradient id="hg-p" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7A5D2C" /><stop offset=".4" stopColor="#F4DF9C" /><stop offset="1" stopColor="#8D6F3C" /></linearGradient>
        <linearGradient id="hg-s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6E5B0" /><stop offset="1" stopColor="#C7A46A" /></linearGradient>
        <linearGradient id="hg-w" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="rgba(199,215,231,.38)" /><stop offset=".5" stopColor="rgba(199,215,231,.12)" /><stop offset="1" stopColor="rgba(255,255,255,.3)" /></linearGradient>
        <clipPath id="hg-ct"><path d={TOP_BULB} /></clipPath>
        <clipPath id="hg-cb"><path d={BOT_BULB} /></clipPath>
      </defs>
      <rect x="13" y="14" width="6" height="124" rx="3" fill="url(#hg-p)" stroke="#6F5222" strokeWidth=".7" />
      <rect x="81" y="14" width="6" height="124" rx="3" fill="url(#hg-p)" stroke="#6F5222" strokeWidth=".7" />
      <path d={TOP_BULB} fill="url(#hg-w)" /><path d={BOT_BULB} fill="url(#hg-w)" />
      <g clipPath="url(#hg-ct)"><rect className="hg-sand" x="20" y="18" width="60" height="56" fill="url(#hg-s)" style={{ transform: `scaleY(${left})`, transition: tr }} /></g>
      <g clipPath="url(#hg-cb)"><rect className="hg-sand" x="20" y="78" width="60" height="56" fill="url(#hg-s)" style={{ transform: `scaleY(${done})`, transition: tr }} /></g>
      <rect x="49.2" y="74" width="1.6" height="58" fill="#E6CE8E" style={{ opacity: sec > 0 && sec < 60 ? 0.95 : 0 }} />
      <path d={TOP_BULB} fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.3" /><path d={BOT_BULB} fill="none" stroke="rgba(255,255,255,.7)" strokeWidth="1.3" />
      <path d="M29 24 C30 40 38 50 46 62" fill="none" stroke="rgba(255,255,255,.75)" strokeWidth="2" strokeLinecap="round" />
      <rect x="6" y="3" width="88" height="13" rx="5" fill="url(#hg-g)" stroke="#6F5222" strokeWidth=".9" />
      <rect x="6" y="134" width="88" height="13" rx="5" fill="url(#hg-g)" stroke="#6F5222" strokeWidth=".9" />
      <path d="M10 6.5 H90 M10 137.5 H90" stroke="rgba(255,255,255,.65)" strokeWidth=".9" />
      <path d="M10 13 H90 M10 144 H90" stroke="rgba(94,70,28,.5)" strokeWidth=".8" />
      <path className="x3d__glint" d="M30 28 L31 32 L35 33 L31 34 L30 38 L29 34 L25 33 L29 32 Z" fill="#fff" />
    </svg>
  )
}
function GlassSolid({ fill }) {
  return (
    <svg viewBox="0 0 100 150" className="x3d__face" aria-hidden="true" focusable="false" style={{ fill }}>
      <rect x="6" y="3" width="88" height="13" rx="5" /><rect x="6" y="134" width="88" height="13" rx="5" />
      <rect x="13" y="14" width="6" height="124" rx="3" /><rect x="81" y="14" width="6" height="124" rx="3" />
    </svg>
  )
}

const KINDS = {
  crown: { Face: CrownFace, Solid: CrownSolid, ratio: 0.76, depth: 0.26, dur: 7 },
  cross: { Face: CrossFace, Solid: CrossSolid, ratio: 1.333, depth: 0.17, dur: 8 },
  glass: { Face: GlassFace, Solid: GlassSolid, ratio: 1.5, depth: 0.2, dur: 6 }
}

export function Extruded({ kind, size, delay = 0, faceProps }) {
  const { Face, Solid, ratio, depth: dr, dur } = KINDS[kind]
  const ref = useRef(null)
  const [off, setOff] = useState(false)
  useEffect(() => {
    if (!('IntersectionObserver' in window) || !ref.current) return undefined
    const io = new IntersectionObserver(([e]) => setOff(!e.isIntersecting), { rootMargin: '80px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  const depth = size * dr
  const step = depth / (N - 1)
  return (
    <span ref={ref} className={`x3d x3d--${kind} ${off ? 'is-off' : ''}`} style={{ '--w': `${size}px`, '--h': `${size * ratio}px`, '--dur': `${dur}s`, '--dl': `${delay}s` }} aria-hidden="true">
      <span className="x3d__rot">
        {Array.from({ length: N }, (_, i) => (
          <span key={i} className="x3d__s" style={{ transform: `translateZ(${(i - (N - 1)) * step}px)` }}><Solid fill={tone(i / (N - 1))} /></span>
        ))}
        <span className="x3d__s x3d__front" style={{ transform: 'translateZ(.6px)' }}><Face {...faceProps} /></span>
      </span>
      <i className="x3d__sh" />
    </span>
  )
}

export const Crown3D = ({ size = 62 }) => <Extruded kind="crown" size={size} />
export const Cross3D = ({ size = 52 }) => <Extruded kind="cross" size={size} delay={-2} />

// Floating 3D pearls at the screen edges. Each drifts at its own depth when you scroll (bigger = closer = faster).
const SPECS = [
  { x: 3, s: 26, d: 0.9, k: 'gold', y: .1 }, { x: 91, s: 20, d: .7, k: 'pearl', y: .32 }, { x: 5, s: 14, d: .45, k: 'blue', y: .5 },
  { x: 93, s: 30, d: 1, k: 'gold', y: .66 }, { x: 2, s: 18, d: .6, k: 'pearl', y: .8 }, { x: 90, s: 12, d: .35, k: 'gold', y: .9 },
  { x: 6, s: 32, d: 1.05, k: 'blue', y: .25 }, { x: 94, s: 16, d: .5, k: 'blue', y: .05 }
]
export function Orbs({ run, reduced }) {
  const refs = useRef([])
  useEffect(() => {
    if (!run) return undefined
    let raf = 0
    const place = () => {
      raf = 0
      const H = window.innerHeight + 140
      const sy = reduced ? 0 : window.scrollY
      SPECS.forEach((o, i) => {
        const el = refs.current[i]
        if (!el) return
        const y = (((o.y * H - sy * o.d * 0.55) % H) + H) % H - 70
        el.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`
      })
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(place) }
    place()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [run, reduced])
  return (
    <div className={`orbs ${run ? 'is-on' : ''}`} aria-hidden="true">
      {SPECS.map((o, i) => (
        <span key={i} ref={(el) => { refs.current[i] = el }} className="orb-pos" style={{ left: `${o.x}%`, width: o.s, height: o.s }}>
          <i className={`orb orb--${o.k}`} style={{ animationDelay: `${-i * 1.3}s`, animationDuration: `${5 + (i % 4)}s`, opacity: .55 + o.d * .4 }} />
        </span>
      ))}
    </div>
  )
}

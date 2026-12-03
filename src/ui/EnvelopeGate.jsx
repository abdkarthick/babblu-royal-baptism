import { useEffect, useRef, useState } from 'react'
import { Crown } from './Decor'

// The entrance: two embossed pink doors sealed with a 3D gold wax seal.
// Tap the seal, it breaks, the doors swing open, then silk curtains draw apart to reveal the invitation.
// CSS transforms only, so it stays light on phones.
function waxPath() {
  const pts = []
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * Math.PI * 2
    const r = 1 + 0.035 * Math.sin(t * 7 + 0.6) + 0.03 * Math.sin(t * 13) + 0.02 * Math.cos(t * 3)
    pts.push(`${(100 + Math.cos(t) * 86 * r).toFixed(1)} ${(100 + Math.sin(t) * 86 * r).toFixed(1)}`)
  }
  return `M${pts.join(' L')} Z`
}
const WAX = waxPath()

export default function EnvelopeGate({ onOpen, onDone, reduced }) {
  const [state, setState] = useState('closed') // closed | opening | leaving
  const timers = useRef([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const open = () => {
    if (state !== 'closed') return
    onOpen?.()
    if (reduced) { onDone(); return }
    setState('opening')
    timers.current.push(setTimeout(() => setState('leaving'), 3900))
    timers.current.push(setTimeout(onDone, 4600))
  }
  const skip = () => { timers.current.forEach(clearTimeout); onOpen?.(); onDone() }

  return (
    <div className={`gate eg is-${state}`} role="dialog" aria-modal="true" aria-label="Sealed invitation doors">
      <div className="eg__curt eg__curt--l" aria-hidden="true" />
      <div className="eg__curt eg__curt--r" aria-hidden="true" />
      <i className="eg__rod" aria-hidden="true" />
      <div className="eg__glow" aria-hidden="true" />
      <div className="eg__door eg__door--l" aria-hidden="true"><i className="eg__edge" /></div>
      <div className="eg__door eg__door--r" aria-hidden="true"><i className="eg__edge" /></div>

      <div className="eg__top" aria-hidden="true">
        <div className="eg__plate">
          <Crown size={30} />
          <p className="eg__k">A sacred invitation</p>
        </div>
      </div>

      <button type="button" className="eg__seal" onClick={open} aria-label="Break the wax seal to open the invitation">
        <svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="waxG" cx="38%" cy="30%" r="80%">
              <stop offset="0" stopColor="#F6E3A8" /><stop offset=".45" stopColor="#D4AE5E" /><stop offset="1" stopColor="#8F6B26" />
            </radialGradient>
            <filter id="waxF" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2.4" result="b" />
              <feSpecularLighting in="b" surfaceScale="5" specularConstant="1.1" specularExponent="26" lightingColor="#FFF3CF" result="s">
                <fePointLight x="40" y="20" z="130" />
              </feSpecularLighting>
              <feComposite in="s" in2="SourceAlpha" operator="in" result="s2" />
              <feComposite in="SourceGraphic" in2="s2" operator="arithmetic" k1="0" k2="1" k3="1" k4="0" />
            </filter>
          </defs>
          <g filter="url(#waxF)">
            <path d={WAX} fill="url(#waxG)" />
            <circle cx="100" cy="100" r="66" fill="none" stroke="#8F6B26" strokeWidth="3.2" opacity=".75" />
            <circle cx="100" cy="100" r="60" fill="none" stroke="#F6E3A8" strokeWidth="1.4" opacity=".7" />
            <text className="eg__seal-t" x="100" y="97" textAnchor="middle">TAP</text>
            <text className="eg__seal-s" x="100" y="122" textAnchor="middle">TO OPEN</text>
            <path d="M82 138 H118" stroke="#8F6B26" strokeWidth="2" opacity=".7" strokeLinecap="round" />
            <path d="M100 52 v-8 M96 48 h8" stroke="#8F6B26" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
      </button>

      <div className="eg__bottom" aria-hidden="true">
        <div className="eg__plate eg__plate--bottom">
          <p className="eg__line">You are invited to the baptism of</p>
          <p className="eg__name">a little prince</p>
          <p className="eg__date">4 January 2027</p>
        </div>
      </div>
      <button type="button" className="gate__skip" onClick={skip}>Skip</button>
    </div>
  )
}

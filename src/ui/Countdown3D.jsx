import { useEffect, useRef, useState } from 'react'
import { Extruded } from './Decor3D'

// A split-flap card: the top half folds down, the next number folds into place. Transforms only.
export function FlipCard({ value, label }) {
  const [cur, setCur] = useState(value)
  const [prev, setPrev] = useState(value)
  const [key, setKey] = useState(0)
  useEffect(() => {
    if (value !== cur) { setPrev(cur); setCur(value); setKey((k) => k + 1) }
  }, [value, cur])
  return (
    <div className="fc" role="group" aria-label={`${value} ${label}`}>
      <div className="fc__card" aria-hidden="true">
        <i className="fc__glass" />
        <div className="fc__half fc__top"><b>{cur}</b></div>
        <div className="fc__half fc__bot"><b>{prev}</b></div>
        {key > 0 && <div key={`t${key}`} className="fc__half fc__top fc__flipT"><b>{prev}</b></div>}
        {key > 0 && <div key={`b${key}`} className="fc__half fc__bot fc__flipB"><b>{cur}</b></div>}
      </div>
      <span className="fc__l" aria-hidden="true">{label}</span>
    </div>
  )
}

// A gold hourglass. The sand follows the seconds, and it turns over each minute, when the section appears, and when tapped.
export function Hourglass3D({ flip, sec, onTap }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!flip || !el) return undefined
    el.classList.remove('is-flip')
    void el.offsetWidth
    el.classList.add('is-flip')
    const t = setTimeout(() => el.classList.remove('is-flip'), 1300)
    return () => clearTimeout(t)
  }, [flip])
  return (
    <button type="button" ref={ref} className="hg" onClick={onTap} aria-label="Turn the hourglass">
      <span className="hg__turn"><Extruded kind="glass" size={78} faceProps={{ sec, jump: sec === 0 || sec === 59 }} /></span>
      <i className="hg__rip" aria-hidden="true" /><i className="hg__rip hg__rip--2" aria-hidden="true" />
    </button>
  )
}

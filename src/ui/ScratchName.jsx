import { useCallback, useEffect, useRef } from 'react'
import { EVENT } from '../config/event'
import { isRevealed, reveal, useRevealed, nameKnown } from '../lib/reveal'
import { getEventParts } from '../lib/time'
import { burst } from '../lib/confetti'

// The baby's name sits under a gold foil that the guest scratches off. A button does the same for keyboards and screen readers.
function paintFoil(cv, w, h) {
  const dpr = Math.min(2, window.devicePixelRatio || 1)
  cv.width = Math.round(w * dpr)
  cv.height = Math.round(h * dpr)
  const c = cv.getContext('2d')
  c.setTransform(dpr, 0, 0, dpr, 0, 0)
  c.globalCompositeOperation = 'source-over'
  const g = c.createLinearGradient(0, 0, w, h)
  ;[[0, '#E9D49B'], [0.22, '#C7A46A'], [0.45, '#F4E3B0'], [0.68, '#B38F55'], [1, '#E2C98D']].forEach(([o, col]) => g.addColorStop(o, col))
  c.fillStyle = g
  c.fillRect(0, 0, w, h)
  for (let i = 0; i < 700; i += 1) {
    c.fillStyle = Math.random() < 0.5 ? `rgba(255,255,255,${0.06 + Math.random() * 0.2})` : `rgba(90,62,20,${0.05 + Math.random() * 0.15})`
    c.fillRect(Math.random() * w, Math.random() * h, 1 + Math.random() * 1.6, 1 + Math.random() * 1.6)
  }
  for (let i = 0; i < 9; i += 1) {
    const x = Math.random() * w
    const y = Math.random() * h
    const r = 3 + Math.random() * 4
    c.fillStyle = 'rgba(255,255,255,.8)'
    c.beginPath()
    c.moveTo(x, y - r); c.lineTo(x + r * 0.28, y - r * 0.28); c.lineTo(x + r, y); c.lineTo(x + r * 0.28, y + r * 0.28)
    c.lineTo(x, y + r); c.lineTo(x - r * 0.28, y + r * 0.28); c.lineTo(x - r, y); c.lineTo(x - r * 0.28, y - r * 0.28)
    c.closePath(); c.fill()
  }
  c.strokeStyle = 'rgba(111,82,34,.55)'
  c.lineWidth = 1.5
  c.strokeRect(5, 5, w - 10, h - 10)
  c.textAlign = 'center'
  c.textBaseline = 'middle'
  c.font = `500 ${Math.max(11, Math.min(15, w / 26))}px Jost, sans-serif`
  if ('letterSpacing' in c) c.letterSpacing = '4px'
  c.fillStyle = 'rgba(255,255,255,.55)'
  c.fillText('SCRATCH TO REVEAL', w / 2 + 1, h / 2 + 1)
  c.fillStyle = '#5E461C'
  c.fillText('SCRATCH TO REVEAL', w / 2, h / 2)
}

export default function ScratchName() {
  const open = useRevealed()
  const known = nameKnown()
  const e = getEventParts()
  const box = useRef(null)
  const cv = useRef(null)
  const st = useRef({ down: false, last: null, t: 0 })

  const finish = useCallback(() => {
    if (isRevealed()) return
    reveal()
    const r = box.current?.getBoundingClientRect()
    if (r) burst(r.left + r.width / 2, r.top + r.height / 2, 64)
  }, [])

  useEffect(() => {
    const b = box.current
    const c = cv.current
    if (!b || !c) return undefined
    let lw = 0
    const paint = () => {
      const r = b.getBoundingClientRect()
      if (Math.abs(r.width - lw) < 2 || st.current.down) return
      lw = r.width
      paintFoil(c, r.width, r.height)
    }
    paint()
    if (document.fonts?.ready) document.fonts.ready.then(() => { lw = 0; paint() })
    const ro = 'ResizeObserver' in window ? new ResizeObserver(paint) : null
    ro?.observe(b)
    return () => ro?.disconnect()
  }, [])

  const pt = (e) => { const r = cv.current.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top] }
  const cut = (a, b2) => {
    const c = cv.current.getContext('2d')
    const h = cv.current.getBoundingClientRect().height
    c.globalCompositeOperation = 'destination-out'
    c.lineWidth = Math.max(26, h * 0.46)
    c.lineCap = 'round'
    c.lineJoin = 'round'
    c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b2[0], b2[1]); c.stroke()
  }
  const check = (force) => {
    const now = performance.now()
    if (!force && now - st.current.t < 150) return
    st.current.t = now
    const el = cv.current
    const data = el.getContext('2d').getImageData(0, 0, el.width, el.height).data
    let clear = 0
    let tot = 0
    for (let i = 3; i < data.length; i += 40) { tot += 1; if (data[i] < 40) clear += 1 }
    if (clear / tot > 0.5) finish()
  }
  const onDown = (e) => {
    if (open) return
    cv.current.setPointerCapture?.(e.pointerId)
    const p = pt(e)
    st.current.down = true
    st.current.last = p
    cut(p, p)
  }
  const onMove = (e) => {
    if (!st.current.down || open) return
    const p = pt(e)
    cut(st.current.last, p)
    st.current.last = p
    check(false)
  }
  const onUp = () => { if (st.current.down) { st.current.down = false; if (!open) check(true) } }

  return (
    <div className="scrw">
      <div ref={box} className={`scr ${open ? 'is-open' : ''}`}>
        {known
          ? <p className="name-big">{EVENT.childFull}</p>
          : (
            <div className="scr__msg" aria-hidden={!open}>
              <span>The name will be revealed on</span>
              <b>{Number(e.day)} {e.month} {e.year}</b>
            </div>
          )}
        <canvas ref={cv} className="scr__cv" onPointerDown={onDown} onPointerMove={onMove} onPointerUp={onUp} onPointerCancel={onUp} aria-hidden="true" />
        <i className="scr__sheen" aria-hidden="true" />
      </div>
      {!open && <button type="button" className="linkbtn scr__btn" onClick={finish}>Scratch the gold, or tap to see</button>}
    </div>
  )
}

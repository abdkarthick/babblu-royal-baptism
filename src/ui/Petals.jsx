import { useEffect, useRef } from 'react'

// A light canvas of drifting petals and gold sparkles. Capped count, pauses when the tab is hidden.
const COLORS = ['#FFFFFF', '#FBF7EE', '#EAF1F8', '#C7D7E7', '#E6CE9B']

export default function Petals({ run, reduced }) {
  const ref = useRef(null)
  useEffect(() => {
    const cv = ref.current
    if (!cv || reduced) return undefined
    const ctx = cv.getContext('2d')
    let w = 0, h = 0, raf = 0, last = 0, alive = true
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    const count = w < 700 ? 22 : 38
    const mk = (init) => ({
      x: Math.random() * w, y: init ? Math.random() * h : -20,
      s: 5 + Math.random() * 8, vy: 22 + Math.random() * 34, vx: -8 + Math.random() * 16,
      a: Math.random() * 6.28, va: -1 + Math.random() * 2, sw: Math.random() * 6.28,
      c: COLORS[(Math.random() * COLORS.length) | 0], o: 0.55 + Math.random() * 0.4,
      gold: Math.random() < 0.12
    })
    const ps = Array.from({ length: count }, () => mk(true))
    const frame = (t) => {
      if (!alive) return
      raf = requestAnimationFrame(frame)
      const dt = Math.min((t - (last || t)) / 1000, 0.05)
      last = t
      ctx.clearRect(0, 0, w, h)
      for (const p of ps) {
        p.sw += dt * 1.1
        p.y += p.vy * dt
        p.x += (p.vx + Math.sin(p.sw) * 16) * dt
        p.a += p.va * dt
        if (p.y > h + 20 || p.x < -30 || p.x > w + 30) Object.assign(p, mk(false))
        ctx.save()
        ctx.translate(p.x, p.y)
        ctx.rotate(p.a)
        ctx.globalAlpha = p.o
        if (p.gold) {
          ctx.fillStyle = '#E6CE9B'
          ctx.beginPath(); ctx.arc(0, 0, 1.8, 0, 6.28); ctx.fill()
        } else {
          ctx.scale(1, 0.62 + Math.abs(Math.sin(p.sw)) * 0.38)
          ctx.fillStyle = p.c
          ctx.beginPath()
          ctx.moveTo(0, -p.s)
          ctx.bezierCurveTo(p.s * 0.9, -p.s * 0.5, p.s * 0.7, p.s * 0.8, 0, p.s)
          ctx.bezierCurveTo(-p.s * 0.7, p.s * 0.8, -p.s * 0.9, -p.s * 0.5, 0, -p.s)
          ctx.fill()
        }
        ctx.restore()
      }
    }
    const start = () => { if (!raf && alive) { last = 0; raf = requestAnimationFrame(frame) } }
    const stop = () => { cancelAnimationFrame(raf); raf = 0 }
    const vis = () => (document.hidden ? stop() : run && start())
    if (run) start()
    document.addEventListener('visibilitychange', vis)
    window.addEventListener('resize', resize)
    return () => { alive = false; stop(); document.removeEventListener('visibilitychange', vis); window.removeEventListener('resize', resize) }
  }, [run, reduced])
  return <canvas ref={ref} className="petals" aria-hidden="true" />
}

const COLORS = ['#C7A46A', '#E6CE9B', '#C7D7E7', '#F6F0E5', '#A9874F', '#FFFFFF']

// A short burst of gold and powder-blue confetti from a screen point. Uses the Web Animations API, transforms only.
export function burst(x, y, count = 48) {
  if (typeof window === 'undefined' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
  for (let i = 0; i < count; i += 1) {
    const el = document.createElement('i')
    const s = 5 + Math.random() * 7
    const kind = i % 3
    el.setAttribute('aria-hidden', 'true')
    el.style.cssText = `position:fixed;left:${x}px;top:${y}px;width:${kind === 2 ? s : s * 1.5}px;height:${s}px;margin:-${s / 2}px 0 0 -${s / 2}px;background:${COLORS[i % COLORS.length]};border-radius:${kind === 0 ? '50%' : kind === 1 ? '2px' : '1px'};pointer-events:none;z-index:80;will-change:transform,opacity;${kind === 2 ? 'transform:rotate(45deg);' : ''}`
    const a = (-0.5 + (Math.random() - 0.5) * 1.5) * Math.PI
    const d = 110 + Math.random() * 240
    const dx = Math.cos(a) * d * (Math.random() < 0.5 ? -1 : 1)
    const dy = Math.sin(a) * d - 40
    const r = (Math.random() - 0.5) * 900
    const anim = el.animate([
      { transform: 'translate(0,0) rotate(0deg) scale(.6)', opacity: 1 },
      { transform: `translate(${dx}px,${dy}px) rotate(${r}deg) scale(1)`, opacity: 1, offset: 0.5 },
      { transform: `translate(${dx * 1.15}px,${dy + 280}px) rotate(${r * 1.6}deg) scale(.9)`, opacity: 0 }
    ], { duration: 1500 + Math.random() * 900, easing: 'cubic-bezier(.2,.7,.35,1)', fill: 'forwards' })
    anim.onfinish = () => el.remove()
    document.body.appendChild(el)
  }
}

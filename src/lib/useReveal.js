import { useEffect } from 'react'

// Adds .in to every [data-r] element as it scrolls into view (one cheap IntersectionObserver).
export function useReveal(active, reduced) {
  useEffect(() => {
    const els = [...document.querySelectorAll('[data-r]')]
    if (!active) return undefined
    if (reduced || !('IntersectionObserver' in window)) { els.forEach((e) => e.classList.add('in')); return undefined }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target) } })
    }, { threshold: 0.14, rootMargin: '0px 0px -6% 0px' })
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [active, reduced])
}

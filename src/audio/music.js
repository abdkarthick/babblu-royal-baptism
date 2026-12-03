// tiny volume fade (replaces a tween library)
const gsap = {
  to(el, { volume, duration, onComplete }) {
    const from = el.volume, t0 = performance.now()
    const step = (t) => {
      const k = Math.min((t - t0) / (duration * 1000), 1)
      el.volume = Math.max(0, Math.min(1, from + (volume - from) * k))
      if (k < 1) requestAnimationFrame(step); else onComplete?.()
    }
    requestAnimationFrame(step)
  }
}
import { EVENT } from '../config/event'

// Original generative hymn-like instrumental (soft pad + distant bells), synthesised with Web Audio.
// No copyrighted material is used. A licensed/own track can be supplied via EVENT.musicFile.
const CHORDS = [
  [73.42, 146.83, 185.0, 220.0, 293.66], // D
  [61.74, 123.47, 146.83, 185.0, 246.94], // Bm
  [98.0, 123.47, 146.83, 196.0, 246.94], // G
  [55.0, 110.0, 138.59, 164.81, 220.0, 277.18] // A
]
const BELLS = [
  [587.33, 739.99, 880.0, 739.99],
  [493.88, 587.33, 739.99, 587.33],
  [587.33, 783.99, 987.77, 783.99],
  [554.37, 659.25, 880.0, 659.25]
]
const CHORD_SECONDS = 8
const LEVEL = 0.85

export function createMusic() {
  let ctx = null
  let master = null
  let bus = null
  let timer = null
  let nextTime = 0
  let step = 0
  let vol = 0.7
  let playing = false
  let muted = false
  let audioEl = null
  let fileFailed = false
  const subs = new Set()
  const emit = () => subs.forEach((fn) => fn({ playing, muted, volume: vol }))

  function ensureCtx() {
    if (ctx) return
    const AC = window.AudioContext || window.webkitAudioContext
    ctx = new AC()
    master = ctx.createGain()
    master.gain.value = 0
    const comp = ctx.createDynamicsCompressor()
    comp.threshold.value = -22
    comp.ratio.value = 3
    master.connect(comp).connect(ctx.destination)

    bus = ctx.createGain()
    bus.gain.value = 1
    const dry = ctx.createGain(); dry.gain.value = 0.6
    const wet = ctx.createGain(); wet.gain.value = 0.55
    const conv = ctx.createConvolver()
    const len = Math.floor(ctx.sampleRate * 3.4)
    const ir = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const d = ir.getChannelData(ch)
      for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.6)
    }
    conv.buffer = ir
    bus.connect(dry).connect(master)
    bus.connect(conv).connect(wet).connect(master)
  }

  function pad(freq, t, dur, vol) {
    const env = ctx.createGain()
    const lp = ctx.createBiquadFilter()
    lp.type = 'lowpass'
    lp.frequency.value = 1100
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(vol, t + 2.6)
    env.gain.setValueAtTime(vol, t + dur - 0.2)
    env.gain.linearRampToValueAtTime(0, t + dur + 2.8)
    env.connect(lp).connect(bus)
    ;[['sine', 1], ['triangle', 1.004]].forEach(([type, mult], i) => {
      const o = ctx.createOscillator()
      o.type = type
      o.frequency.value = freq * mult
      const g = ctx.createGain()
      g.gain.value = i ? 0.35 : 1
      o.connect(g).connect(env)
      o.start(t)
      o.stop(t + dur + 3)
    })
  }

  function bell(freq, t, vol = 0.05) {
    const env = ctx.createGain()
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(vol, t + 0.015)
    env.gain.exponentialRampToValueAtTime(0.0001, t + 3.2)
    env.connect(bus)
    ;[[1, 1], [2.76, 0.25], [5.4, 0.08]].forEach(([m, a]) => {
      const o = ctx.createOscillator()
      o.type = 'sine'
      o.frequency.value = freq * m
      const g = ctx.createGain()
      g.gain.value = a
      o.connect(g).connect(env)
      o.start(t)
      o.stop(t + 3.3)
    })
  }

  function schedule() {
    while (nextTime < ctx.currentTime + 2) {
      const chord = CHORDS[step % CHORDS.length]
      chord.forEach((f, i) => pad(f, nextTime, CHORD_SECONDS, i === 0 ? 0.085 : 0.04))
      const notes = BELLS[step % BELLS.length]
      ;[1.4, 3.1, 4.7, 6.2].forEach((off, i) => bell(notes[i], nextTime + off, 0.035 + (i === 0 ? 0.01 : 0)))
      nextTime += CHORD_SECONDS
      step++
    }
  }

  function target(v, tc = 1.2) {
    if (!master) return
    const now = ctx.currentTime
    master.gain.cancelScheduledValues(now)
    master.gain.setTargetAtTime(v, now, tc)
  }

  function setVolume(v) {
    vol = Math.max(0, Math.min(1, v))
    if (muted && vol > 0) muted = false
    if (audioEl && playing) audioEl.volume = muted ? 0 : vol
    else if (playing && !audioEl) target(muted ? 0 : LEVEL * vol / 0.7, 0.15)
    emit()
  }

  async function start() {
    if (EVENT.musicFile && !fileFailed) {
      if (!audioEl) {
        audioEl = new Audio(EVENT.musicFile); audioEl.loop = true; audioEl.volume = 0
        audioEl.addEventListener('error', () => { fileFailed = true; audioEl = null; playing = false; start() }, { once: true })
      }
      try { await audioEl.play() } catch { return }
      playing = true
      gsap.to(audioEl, { volume: muted ? 0 : vol, duration: 3 })
      emit()
      return
    }
    ensureCtx()
    try { await ctx.resume() } catch { return }
    if (!playing) {
      playing = true
      nextTime = ctx.currentTime + 0.25
      schedule()
      timer = setInterval(schedule, 500)
    }
    target(muted ? 0 : LEVEL * vol / 0.7, 1.4)
    emit()
  }

  function pause() {
    if (!playing) return
    playing = false
    if (audioEl) {
      gsap.to(audioEl, { volume: 0, duration: 1.4, onComplete: () => audioEl.pause() })
    } else {
      target(0, 0.5)
      clearInterval(timer)
      timer = null
      setTimeout(() => { if (!playing && ctx) ctx.suspend() }, 2200)
    }
    emit()
  }

  function setMuted(m) {
    muted = m
    if (audioEl) gsap.to(audioEl, { volume: m ? 0 : vol, duration: 0.8 })
    else if (playing) target(m ? 0 : LEVEL * vol / 0.7, 0.4)
    emit()
  }

  function onVisibility() {
    if (!ctx || audioEl) return
    if (document.hidden) ctx.suspend()
    else if (playing) ctx.resume()
  }
  document.addEventListener('visibilitychange', onVisibility)

  return {
    start,
    pause,
    toggle: () => (playing ? pause() : start()),
    setMuted,
    toggleMute: () => setMuted(!muted),
    setVolume,
    chime() {
      if (ctx && playing && !muted && !audioEl) bell(293.66, ctx.currentTime + 0.05, 0.06)
    },
    getState: () => ({ playing, muted, volume: vol }),
    subscribe(fn) { subs.add(fn); return () => subs.delete(fn) },
    destroy() {
      document.removeEventListener('visibilitychange', onVisibility)
      clearInterval(timer)
      if (audioEl) { audioEl.pause(); audioEl = null }
      if (ctx) { ctx.close(); ctx = null }
    }
  }
}

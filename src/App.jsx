import { useCallback, useEffect, useMemo, useState } from 'react'
import { createMusic } from './audio/music'
import EnvelopeGate from './ui/EnvelopeGate'
import Petals from './ui/Petals'
import MusicController from './ui/MusicController'
import ScrollExtras from './ui/ScrollExtras'
import { Orbs } from './ui/Decor3D'
import { Hero, Ceremony, Celebration, Countdown, Locations, Blessing } from './ui/Sections'
import { useReveal } from './lib/useReveal'
import { nameKnown } from './lib/reveal'
import { EVENT } from './config/event'

export default function App() {
  const reduced = useMemo(() => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches, [])
  const music = useMemo(createMusic, [])
  const [phase, setPhase] = useState('gate') // gate | main
  const [peek, setPeek] = useState(false)
  const live = phase === 'main'

  useEffect(() => {
    document.documentElement.classList.toggle('is-locked', !live)
    if (!live) window.scrollTo(0, 0)
  }, [live])
  useEffect(() => () => music.destroy(), [music])
  useReveal(true, reduced)

  const onOpen = useCallback(() => { setPeek(true); try { music.start() } catch { /* audio blocked: ignore */ } }, [music])
  const onDone = useCallback(() => setPhase('main'), [])

  return (
    <>
      <div className="bg" aria-hidden="true">
        <i className="cloud c1" /><i className="cloud c2" /><i className="cloud c3" />
        <i className="rays" />
      </div>
      <Petals run reduced={reduced} />
      <a className="skip-link" href="#invitation" onClick={() => setPhase('main')}>Skip to the invitation</a>
      <main className={`main ${live ? 'is-live' : ''} ${peek ? 'is-peek' : ''}`} inert={!live}>
        <Hero /><Ceremony /><Celebration /><Countdown /><Locations /><Blessing />
        <footer className="foot">{nameKnown() ? `${EVENT.childFull} \u00b7 ` : 'A little prince \u00b7 '}4 January 2027</footer>
      </main>
      {!live && <EnvelopeGate onOpen={onOpen} onDone={onDone} reduced={reduced} />}
      <Orbs run={live} reduced={reduced} />
      <ScrollExtras live={live} />
      <MusicController music={music} visible={live} />
    </>
  )
}

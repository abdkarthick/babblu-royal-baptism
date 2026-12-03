import { useEffect, useState } from 'react'
import { Pause, Play, Volume2, VolumeX } from 'lucide-react'

export default function MusicController({ music, visible }) {
  const [s, setS] = useState(music.getState())
  useEffect(() => music.subscribe(setS), [music])
  return (
    <div className={`music ${visible ? 'is-visible' : ''}`} role="group" aria-label="Background music">
      <label className="music__vol">
        <span className="sr-only">Volume</span>
        <input type="range" min="0" max="100" step="5" value={Math.round((s.muted ? 0 : (s.volume ?? 0.7)) * 100)} onChange={(e) => music.setVolume(Number(e.target.value) / 100)} aria-label="Music volume" />
      </label>
      <button type="button" className="music__btn" onClick={() => music.toggle()} aria-label={s.playing ? 'Pause music' : 'Play music'} aria-pressed={s.playing}>
        {s.playing ? <Pause size={18} strokeWidth={1.5} /> : <Play size={18} strokeWidth={1.5} />}
        <span className={`music__bars ${s.playing && !s.muted ? 'is-on' : ''}`} aria-hidden="true"><i /><i /><i /><i /></span>
      </button>
      <button type="button" className="music__btn" onClick={() => music.toggleMute()} aria-label={s.muted ? 'Unmute music' : 'Mute music'} aria-pressed={s.muted}>
        {s.muted ? <VolumeX size={18} strokeWidth={1.5} /> : <Volume2 size={18} strokeWidth={1.5} />}
      </button>
    </div>
  )
}

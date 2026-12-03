import { EVENT_TIME } from './time'
import { useSyncExternalStore } from 'react'

// Whether the guest has scratched the card and discovered the baby's name. Kept in memory only, so each visit starts hidden.
let revealed = false
const subs = new Set()
export const isRevealed = () => revealed
export function reveal() {
  if (revealed) return
  revealed = true
  subs.forEach((f) => f())
}
export const useRevealed = () => useSyncExternalStore((cb) => { subs.add(cb); return () => subs.delete(cb) }, () => revealed, () => false)

// The name stays hidden until the baptism begins. Scratching the card only reveals when the name will be shown.
export const nameKnown = () => Date.now() >= EVENT_TIME

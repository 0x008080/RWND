// The shareable result of a win: who it was, how many moves, and the answers
// as deck symbols, like a spoiler-free scorecard.

import type { Move } from './engine/engine'
import { SITE_URL } from './links'

const SYMBOL = { yes: '▶', no: '■', unsure: '⏸' } as const
// A guess the player said no to.
const MISS = '✕'

export function shareText(artist: string, history: Move[]): string {
  // Counted like the win screen: every answer and missed guess.
  const moves = history.length
  const tape = history.map((m) => (m.type === 'reject' ? MISS : SYMBOL[m.answer])).join('')
  return [`◀◀ RWND guessed ${artist} in ${moves} ${moves === 1 ? 'move' : 'moves'}`, tape, SITE_URL]
    .filter(Boolean)
    .join('\n')
}

// Share sheet on phones, clipboard elsewhere. Resolves to what happened.
export async function shareResult(text: string): Promise<'shared' | 'copied' | 'failed'> {
  if (navigator.share && matchMedia('(pointer: coarse)').matches) {
    try {
      await navigator.share({ text })
      return 'shared'
    } catch (err) {
      // Closing the share sheet isn't a failure worth falling back from.
      if (err instanceof DOMException && err.name === 'AbortError') return 'shared'
    }
  }
  try {
    await navigator.clipboard.writeText(text)
    return 'copied'
  } catch {
    return 'failed'
  }
}

import { describe, expect, it } from 'vitest'
import type { Move } from './engine/engine'
import { SITE_URL } from './links'
import { shareText } from './share'

describe('shareText', () => {
  it('writes the artist, move count, answers as deck symbols and the link', () => {
    const history: Move[] = [
      { type: 'answer', questionId: 'group', answer: 'no' },
      { type: 'answer', questionId: 'female', answer: 'yes' },
      { type: 'answer', questionId: 'region-uk', answer: 'unsure' },
      { type: 'reject', artist: 'Dua Lipa' },
      { type: 'answer', questionId: 'genre-electronic', answer: 'yes' },
    ]
    expect(shareText('Charli XCX', history)).toBe(
      `◀◀ RWND guessed Charli XCX in 5 moves\n■▶⏸✕▶\n${SITE_URL}`,
    )
  })
  it('handles a one-move game', () => {
    const text = shareText('Taylor Swift', [{ type: 'answer', questionId: 'female', answer: 'yes' }])
    expect(text.split('\n')[0]).toBe('◀◀ RWND guessed Taylor Swift in 1 move')
  })
})

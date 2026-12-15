import { describe, expect, it } from 'vitest'
import { ARTISTS, type Artist } from './artists'
import { MAX_QUESTIONS, nextStep, weigh, type Move } from './engine'
import { QUESTIONS, QUESTIONS_BY_ID } from './questions'

// Play a whole game as someone thinking of `target`. `lie` flips the answer to
// that question number (1-based), to check one mistake doesn't lose the game.
function play(target: Artist, lie?: number) {
  const history: Move[] = []
  for (let turn = 0; turn < 60; turn++) {
    const step = nextStep(ARTISTS, history)
    if (step.kind === 'stumped') return { won: false, history }
    if (step.kind === 'guess') {
      if (step.artist.name === target.name) return { won: true, history }
      history.push({ type: 'reject', artist: step.artist.name })
      continue
    }
    let truth = step.question.test(target)
    if (step.number === lie) truth = !truth
    history.push({ type: 'answer', questionId: step.question.id, answer: truth ? 'yes' : 'no' })
  }
  throw new Error('game never ended')
}

describe('seed data', () => {
  it('has unique names', () => {
    expect(new Set(ARTISTS.map((a) => a.name)).size).toBe(ARTISTS.length)
  })
  it('has unique question ids', () => {
    expect(QUESTIONS_BY_ID.size).toBe(QUESTIONS.length)
  })
})

describe('weigh', () => {
  it('down-weights contradictions instead of ruling them out', () => {
    const w = weigh(ARTISTS, [{ type: 'answer', questionId: 'group', answer: 'yes' }])
    const bts = ARTISTS.findIndex((a) => a.name === 'BTS')
    const adele = ARTISTS.findIndex((a) => a.name === 'Adele')
    expect(w[bts]).toBe(1)
    expect(w[adele]).toBeGreaterThan(0)
    expect(w[adele]).toBeLessThan(1)
  })
  it('ignores "unsure" and zeroes rejected guesses', () => {
    const w = weigh(ARTISTS, [
      { type: 'answer', questionId: 'group', answer: 'unsure' },
      { type: 'reject', artist: 'Adele' },
    ])
    expect(w.filter((x) => x === 1)).toHaveLength(ARTISTS.length - 1)
    expect(w[ARTISTS.findIndex((a) => a.name === 'Adele')]).toBe(0)
  })
})

describe('nextStep', () => {
  it('opens with a question', () => {
    expect(nextStep(ARTISTS, []).kind).toBe('ask')
  })

  it.each(ARTISTS.map((a) => [a.name, a] as const))('finds %s with honest answers', (_, target) => {
    const { won, history } = play(target)
    expect(won).toBe(true)
    expect(history.filter((m) => m.type === 'answer').length).toBeLessThanOrEqual(MAX_QUESTIONS)
  })

  it('usually recovers from one wrong answer', () => {
    const wins = ARTISTS.filter((a) => play(a, 2).won).length
    expect(wins / ARTISTS.length).toBeGreaterThan(0.8)
  })
})

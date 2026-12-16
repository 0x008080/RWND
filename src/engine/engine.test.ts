import { describe, expect, it } from 'vitest'
import { ARTISTS, type Artist } from './artists'
import { MAX_QUESTIONS, MISMATCH, nextStep, weigh, type Move } from './engine'
import { PRIOR_FLOOR, priorWeights } from './popularity'
import { QUESTIONS, QUESTIONS_BY_ID } from './questions'

// Play a whole game as someone thinking of `target`. `lie` flips the answer to
// that question number (1-based), to check one mistake doesn't lose the game.
function play(target: Artist, lie?: number, priors = priorWeights(ARTISTS)) {
  const history: Move[] = []
  for (let turn = 0; turn < 60; turn++) {
    const step = nextStep(ARTISTS, history, priors)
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

const even = ARTISTS.map(() => 1)

// Made-up pageviews spanning a few orders of magnitude, like the real thing.
const skewed: Record<string, number> = Object.fromEntries(
  ARTISTS.map((a, i) => [a.name, Math.round(2_000_000 / (i + 1) ** 1.5)]),
)

describe('priorWeights', () => {
  it('is even when there is no snapshot', () => {
    expect(priorWeights(ARTISTS, {})).toEqual(even)
  })
  it('caps the top 10% at 1 and floors the rest', () => {
    const p = priorWeights(ARTISTS, skewed)
    // Everyone from the 90th-percentile artist up.
    const topTen = ARTISTS.length - Math.floor(0.9 * (ARTISTS.length - 1))
    expect(p.slice(0, topTen).every((x) => x === 1)).toBe(true)
    expect(p[topTen]).toBeLessThan(1)
    expect(Math.min(...p)).toBe(PRIOR_FLOOR)
    // Fame is a tie-breaker: it never outweighs one contradicting answer.
    expect(PRIOR_FLOOR).toBeGreaterThan(MISMATCH)
  })
  it("doesn't let one outlier flatten everyone else", () => {
    const before = priorWeights(ARTISTS, skewed)
    const after = priorWeights(ARTISTS, { ...skewed, [ARTISTS[0].name]: 1e9 })
    expect(after).toEqual(before)
  })
  it('treats artists missing from the snapshot as typical', () => {
    const { [ARTISTS[0].name]: _, ...rest } = skewed
    const p = priorWeights(ARTISTS, rest)
    // Views fall with the index, so the median of the rest sits mid-list.
    const median = 1 + Math.floor((ARTISTS.length - 1) / 2)
    expect(p[0]).toBe(p[median])
  })
})

describe('weigh', () => {
  it('down-weights contradictions instead of ruling them out', () => {
    const w = weigh(ARTISTS, [{ type: 'answer', questionId: 'group', answer: 'yes' }], even)
    const bts = ARTISTS.findIndex((a) => a.name === 'BTS')
    const adele = ARTISTS.findIndex((a) => a.name === 'Adele')
    expect(w[bts]).toBe(1)
    expect(w[adele]).toBeGreaterThan(0)
    expect(w[adele]).toBeLessThan(1)
  })
  it('ignores "unsure" and zeroes rejected guesses', () => {
    const w = weigh(
      ARTISTS,
      [
        { type: 'answer', questionId: 'group', answer: 'unsure' },
        { type: 'reject', artist: 'Adele' },
      ],
      even,
    )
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

  it.each(ARTISTS.map((a) => [a.name, a] as const))(
    'still finds %s when popularity is lopsided',
    (_, target) => {
      expect(play(target, undefined, priorWeights(ARTISTS, skewed)).won).toBe(true)
    },
  )

  it('guesses the more popular of two identical artists first', () => {
    const p = priorWeights(ARTISTS, { ...skewed, 'Luke Combs': 5_000_000, 'Morgan Wallen': 10 })
    const { history } = play(ARTISTS.find((a) => a.name === 'Morgan Wallen')!, undefined, p)
    expect(history).toContainEqual({ type: 'reject', artist: 'Luke Combs' })
  })
})

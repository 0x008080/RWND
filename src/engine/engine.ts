// The guesser. Everything is derived from the history of moves, so rewinding is
// just dropping the last move and recomputing.
//
// Each artist starts with a weight from how popular they are (popularity.ts),
// so the famous one wins a tie. A matching answer keeps it; a contradicting one
// multiplies it by MISMATCH instead of ruling the artist out, so one wrong
// answer doesn't lose the game. The next question is the unasked one whose
// "yes" side holds closest to half the remaining weight: whatever the answer,
// it rules out about half of what's left.

import type { Artist } from './artists'
import { priorWeights } from './popularity'
import { QUESTIONS_BY_ID, type Question } from './questions'

export type Answer = 'yes' | 'no' | 'unsure'

export type Move =
  | { type: 'answer'; questionId: string; answer: Answer }
  // The player said "no" to a guess.
  | { type: 'reject'; artist: string }

export type Step =
  | { kind: 'ask'; question: Question; number: number }
  | { kind: 'guess'; artist: Artist; confidence: number }
  | { kind: 'stumped' }

export const MISMATCH = 0.05
// Guess once the leader holds this share of the remaining weight...
export const CONFIDENT = 0.8
// ...or once no question splits the field better than this (|p - 0.5|)...
const USELESS_SPLIT = 0.47
// ...or after this many questions.
export const MAX_QUESTIONS = 20
// Give up after this many wrong guesses.
export const MAX_MISSES = 4

export function weigh(artists: Artist[], history: Move[], priors = priorWeights(artists)): number[] {
  const rejected = new Set(history.flatMap((m) => (m.type === 'reject' ? [m.artist] : [])))
  return artists.map((a, i) => {
    if (rejected.has(a.name)) return 0
    let w = priors[i]
    for (const m of history) {
      if (m.type !== 'answer' || m.answer === 'unsure') continue
      const q = QUESTIONS_BY_ID.get(m.questionId)
      if (q && q.test(a) !== (m.answer === 'yes')) w *= MISMATCH
    }
    return w
  })
}

// Share of the weight on the "yes" side of a question.
function yesShare(q: Question, artists: Artist[], weights: number[], total: number): number {
  let yes = 0
  artists.forEach((a, i) => {
    if (q.test(a)) yes += weights[i]
  })
  return yes / total
}

export function bestQuestion(
  artists: Artist[],
  weights: number[],
  asked: Set<string>,
): { question: Question; split: number } | null {
  const total = weights.reduce((s, w) => s + w, 0)
  if (total === 0) return null
  let best: { question: Question; split: number } | null = null
  for (const q of QUESTIONS_BY_ID.values()) {
    if (asked.has(q.id)) continue
    const split = Math.abs(yesShare(q, artists, weights, total) - 0.5)
    if (!best || split < best.split) best = { question: q, split }
  }
  return best
}

export function nextStep(artists: Artist[], history: Move[], priors = priorWeights(artists)): Step {
  const misses = history.filter((m) => m.type === 'reject').length
  const weights = weigh(artists, history, priors)
  const total = weights.reduce((s, w) => s + w, 0)
  if (total === 0 || misses >= MAX_MISSES) return { kind: 'stumped' }

  let top = 0
  weights.forEach((w, i) => {
    if (w > weights[top]) top = i
  })
  const confidence = weights[top] / total

  const asked = new Set(history.flatMap((m) => (m.type === 'answer' ? [m.questionId] : [])))
  const answered = history.filter((m) => m.type === 'answer').length
  // Right after a wrong guess, ask at least one more question before guessing
  // again, unless there's nothing useful left to ask.
  const justMissed = history.at(-1)?.type === 'reject'

  const q = bestQuestion(artists, weights, asked)
  const shouldGuess =
    !q ||
    q.split > USELESS_SPLIT ||
    answered >= MAX_QUESTIONS ||
    (confidence >= CONFIDENT && !justMissed)

  if (shouldGuess) return { kind: 'guess', artist: artists[top], confidence }
  return { kind: 'ask', question: q.question, number: answered + 1 }
}

// For the stumped screen: the answers that contradict what RWND knows about
// `artist`. "Not sure" never contradicts anything.
export function mismatches(artist: Artist, history: Move[]): { question: Question; answer: 'yes' | 'no' }[] {
  return history.flatMap((m) => {
    if (m.type !== 'answer' || m.answer === 'unsure') return []
    const question = QUESTIONS_BY_ID.get(m.questionId)
    if (!question || question.test(artist) === (m.answer === 'yes')) return []
    return [{ question, answer: m.answer }]
  })
}

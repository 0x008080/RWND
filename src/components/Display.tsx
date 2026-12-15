import type { Step } from '../engine/engine'

type Props = { phase: 'start' | 'playing' | 'won'; step: Step; tracks: number; musicPlaying: boolean }

// The deck's LCD: counter on the left, fake VU meters on the right, and the
// current question, guess or result in the middle.
export function Display({ phase, step, tracks, musicPlaying }: Props) {
  let label: string
  let main: string
  let sub: string | null = null

  if (phase === 'start') {
    label = 'READY'
    main = 'Think of an artist.'
    sub = 'Press play and RWND will guess who it is.'
  } else if (phase === 'won') {
    label = 'GOT IT'
    main = step.kind === 'guess' ? step.artist.name : 'Got it!'
    sub = `Found in ${tracks} ${tracks === 1 ? 'move' : 'moves'}. Be kind, rewind.`
  } else if (step.kind === 'ask') {
    label = `Q.${String(step.number).padStart(2, '0')}`
    main = step.question.text
  } else if (step.kind === 'guess') {
    label = 'GUESS'
    main = `Is it ${step.artist.name}?`
    sub = `${Math.round(step.confidence * 100)}% sure`
  } else {
    label = 'STUMPED'
    main = 'You got me.'
    sub = 'That artist isn’t on any of my tapes yet. Rewind a step or start over.'
  }

  // Meters bounce while the game runs, and on the reveal while the song plays.
  const metersOn = phase === 'won' ? musicPlaying : phase === 'playing' && step.kind !== 'stumped'

  return (
    <section className="display" aria-live="polite">
      <div className="display-top">
        <span className="display-label">{label}</span>
        <Meters active={metersOn} />
      </div>
      <p className="display-main">{main}</p>
      {sub && <p className="display-sub">{sub}</p>}
    </section>
  )
}

// Faked VU meters: CSS-animated bars, no audio analysis.
function Meters({ active }: { active: boolean }) {
  return (
    <span className={active ? 'meters meters-on' : 'meters'} aria-hidden="true">
      {Array.from({ length: 8 }, (_, i) => (
        <span key={i} className="meter" style={{ animationDelay: `${(i * 137) % 600}ms` }} />
      ))}
    </span>
  )
}

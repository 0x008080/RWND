import type { Step } from '../engine/engine'

type Props = {
  phase: 'start' | 'playing' | 'won'
  step: Step
  tracks: number
  musicPlaying: boolean
  // The latest deck effect. Each new `n` replays its animation.
  fx: Fx
}

export type Fx = { kind: 'rew' | 'win' | null; n: number }

// The deck's LCD: counter on the left, fake VU meters on the right, and the
// current question, guess or result in the middle.
export function Display({ phase, step, tracks, musicPlaying, fx }: Props) {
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
    label = 'PLAY'
    main = step.question.text
  } else if (step.kind === 'guess') {
    label = 'GUESS'
    main = `Is it ${step.artist.name}?`
    sub = `${Math.round(step.confidence * 100)}% sure`
  } else {
    label = 'STUMPED'
    main = 'You got me.'
    sub = 'Tell me who it was, or rewind a step and try again.'
  }

  // Meters bounce while the game runs, and whenever a preview is playing.
  const metersOn = musicPlaying || (phase === 'playing' && step.kind !== 'stumped')

  // The tape counter: the track being recorded while playing, the tracks
  // recorded once it's over. Ends on the same number as "Found in N moves".
  const counter = phase === 'start' ? 0 : phase === 'playing' && step.kind !== 'stumped' ? tracks + 1 : tracks

  // Keying on fx.n remounts these pieces for each effect, which restarts their
  // one-shot CSS animations. Before the first effect they don't animate.
  const fxClass = fx.kind === 'rew' ? ' rewound' : fx.kind === 'win' ? ' won' : ''

  return (
    <section className="display" aria-live="polite">
      {fx.kind === 'rew' && <span key={`streak-${fx.n}`} className="rew-streak" aria-hidden="true" />}
      {fx.kind === 'win' && <span key={`flash-${fx.n}`} className="win-flash" aria-hidden="true" />}
      <div className="display-top">
        <span className="display-status">
          <TapeCounter value={counter} />
          <span key={`label-${fx.n}`} className={`display-labels${fxClass}`}>
            <span className="display-label">{label}</span>
            <span className="display-rew" aria-hidden="true">
              ◀◀ REW
            </span>
          </span>
        </span>
        <TapeReels key={`reels-${fx.n}`} spinning={metersOn} fx={fx.kind} />
        <Meters active={metersOn} />
      </div>
      <p key={`main-${fx.n}`} className={`display-main${fxClass}`}>
        {main}
      </p>
      {sub && <p className="display-sub">{sub}</p>}
    </section>
  )
}

// A mechanical three-digit tape counter. Each digit is a strip of 0-9 that
// slides to the right number, so changes roll like the real thing.
function TapeCounter({ value }: { value: number }) {
  const digits = String(Math.min(value, 999)).padStart(3, '0').split('').map(Number)
  return (
    <span className="tape-counter" role="img" aria-label={`Counter ${value}`}>
      {digits.map((d, i) => (
        <span key={i} className="counter-digit" aria-hidden="true">
          <span className="counter-strip" style={{ transform: `translateY(${-d * 10}%)` }}>
            {'0123456789'.split('').map((n) => (
              <span key={n}>{n}</span>
            ))}
          </span>
        </span>
      ))}
    </span>
  )
}

// The cassette window: two reels that turn while playing, spin back hard on a
// rewind and fast-forward on a win.
function TapeReels({ spinning, fx }: { spinning: boolean; fx: Fx['kind'] }) {
  const cls = ['tape-reels', spinning && 'tape-reels-on', fx === 'rew' && 'rewound', fx === 'win' && 'won']
    .filter(Boolean)
    .join(' ')
  return (
    <span className={cls} aria-hidden="true">
      <span className="tape-reel" />
      <span className="tape-reel" />
    </span>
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

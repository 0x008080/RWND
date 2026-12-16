import type { Step } from '../engine/engine'

type Props = {
  phase: 'start' | 'playing' | 'won'
  step: Step
  tracks: number
  musicPlaying: boolean
  // Counts rewinds: each change replays the rewind animation.
  rewinds: number
}

// The deck's LCD: counter on the left, fake VU meters on the right, and the
// current question, guess or result in the middle.
export function Display({ phase, step, tracks, musicPlaying, rewinds }: Props) {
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
    sub = 'Tell me who it was, or rewind a step and try again.'
  }

  // Meters bounce while the game runs, and whenever a preview is playing.
  const metersOn = musicPlaying || (phase === 'playing' && step.kind !== 'stumped')

  // Keying on `rewinds` remounts these pieces on each rewind, which restarts
  // their one-shot CSS animations. Before the first rewind they don't animate.
  const rew = rewinds > 0 ? ' rewound' : ''

  return (
    <section className="display" aria-live="polite">
      {rewinds > 0 && <span key={`streak-${rewinds}`} className="rew-streak" aria-hidden="true" />}
      <div className="display-top">
        <span key={`label-${rewinds}`} className={`display-labels${rew}`}>
          <span className="display-label">{label}</span>
          <span className="display-rew" aria-hidden="true">
            ◀◀ REW
          </span>
        </span>
        <TapeReels key={`reels-${rewinds}`} spinning={metersOn} rewound={rewinds > 0} />
        <Meters active={metersOn} />
      </div>
      <p key={`main-${rewinds}`} className={`display-main${rew}`}>
        {main}
      </p>
      {sub && <p className="display-sub">{sub}</p>}
    </section>
  )
}

// The cassette window: two reels that turn while playing and spin back hard
// on a rewind.
function TapeReels({ spinning, rewound }: { spinning: boolean; rewound: boolean }) {
  const cls = ['tape-reels', spinning && 'tape-reels-on', rewound && 'rewound'].filter(Boolean).join(' ')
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

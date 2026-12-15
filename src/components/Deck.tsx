import type { Answer, Step } from '../engine/engine'

type Props = {
  phase: 'start' | 'playing' | 'won'
  step: Step
  canRewind: boolean
  onAnswer: (a: Answer) => void
  onRewind: () => void
  onStart: () => void
}

// Tape-deck transport buttons: play = yes, stop = no, pause = not sure,
// rewind = take back the last move.
export function Deck({ phase, step, canRewind, onAnswer, onRewind, onStart }: Props) {
  if (phase !== 'playing') {
    return (
      <div className="deck">
        {phase === 'won' && (
          <DeckButton icon="◀◀" label="Rewind" onClick={onRewind} disabled={!canRewind} />
        )}
        <DeckButton icon="▶" label={phase === 'start' ? 'Play' : 'Play again'} onClick={onStart} />
      </div>
    )
  }

  if (step.kind === 'stumped') {
    return (
      <div className="deck">
        <DeckButton icon="◀◀" label="Rewind" onClick={onRewind} disabled={!canRewind} />
        <DeckButton icon="▶" label="Start over" onClick={onStart} />
      </div>
    )
  }

  const guessing = step.kind === 'guess'
  return (
    <div className="deck">
      <DeckButton icon="◀◀" label="Rewind" onClick={onRewind} disabled={!canRewind} />
      <DeckButton icon="▶" label={guessing ? 'Yes!' : 'Yes'} onClick={() => onAnswer('yes')} />
      <DeckButton icon="■" label="No" onClick={() => onAnswer('no')} />
      {!guessing && <DeckButton icon="❚❚" label="Not sure" onClick={() => onAnswer('unsure')} />}
    </div>
  )
}

function DeckButton({
  icon,
  label,
  onClick,
  disabled,
}: {
  icon: string
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      className="deck-button"
      onClick={onClick}
      disabled={disabled}
    >
      <span className="deck-icon" aria-hidden="true">
        {icon}
      </span>
      <span className="deck-label">{label}</span>
    </button>
  )
}

import { useEffect, useState } from 'react'
import type { Answer, Step } from '../engine/engine'

type Props = {
  phase: 'start' | 'playing' | 'won'
  step: Step
  canRewind: boolean
  onAnswer: (a: Answer) => void
  onRewind: () => void
  onStart: () => void
  onShare: () => Promise<'shared' | 'copied' | 'failed'> | null
}

// Tape-deck transport buttons: play = yes, stop = no, pause = not sure,
// rewind = take back the last move.
export function Deck({ phase, step, canRewind, onAnswer, onRewind, onStart, onShare }: Props) {
  if (phase !== 'playing') {
    return (
      <div className="deck">
        {phase === 'won' && (
          <DeckButton icon="◀◀" label="Rewind" onClick={onRewind} disabled={!canRewind} />
        )}
        <DeckButton icon="▶" label={phase === 'start' ? 'Play' : 'Play again'} onClick={onStart} />
        {phase === 'won' && <ShareButton onShare={onShare} />}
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

// Copies (or, on phones, shares) the result, and says so on the button for a
// couple of seconds.
function ShareButton({ onShare }: { onShare: Props['onShare'] }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'failed'>('idle')
  useEffect(() => {
    if (status === 'idle') return
    const t = setTimeout(() => setStatus('idle'), 2000)
    return () => clearTimeout(t)
  }, [status])
  const label = status === 'copied' ? 'Copied!' : status === 'failed' ? 'Couldn’t copy' : 'Share'
  return (
    <DeckButton
      className="deck-button-apart"
      icon="⏏"
      label={label}
      onClick={async () => {
        const r = await onShare()
        if (r === 'copied' || r === 'failed') setStatus(r)
      }}
    />
  )
}

function DeckButton({
  icon,
  label,
  onClick,
  disabled,
  className,
}: {
  className?: string
  icon: string
  label: string
  onClick: () => void
  disabled?: boolean
}) {
  return (
    <button
      type="button"
      className={className ? `deck-button ${className}` : 'deck-button'}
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

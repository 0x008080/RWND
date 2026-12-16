import type { Answer } from '../engine/engine'

const ANSWER_TEXT: Record<Answer, string> = { yes: 'Yes', no: 'No', unsure: 'Not sure' }

export type Track = { text: string; answer: Answer }

type Props = {
  tracks: Track[]
  // The line just rewound: drawn after the list, sliding out and collapsing.
  ghost?: Track | null
  ghostKey?: number
}

// Your answers so far, written up like the tracklist on a cassette's J-card.
export function TrackList({ tracks, ghost, ghostKey }: Props) {
  return (
    <section className="tracklist">
      <h2 className="tracklist-title">Side A</h2>
      {tracks.length === 0 && !ghost ? (
        <p className="tracklist-empty">Blank tape. Answer a question to start recording.</p>
      ) : (
        <ol>
          {tracks.map((t, i) => (
            <li key={i}>
              <span className="track-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="track-text">{t.text}</span>
              <span className={`track-answer track-${t.answer}`}>{ANSWER_TEXT[t.answer]}</span>
            </li>
          ))}
          {ghost && (
            <li key={`ghost-${ghostKey}`} className="track-ghost" aria-hidden="true">
              <span className="track-num">{String(tracks.length + 1).padStart(2, '0')}</span>
              <span className="track-text">{ghost.text}</span>
              <span className={`track-answer track-${ghost.answer}`}>{ANSWER_TEXT[ghost.answer]}</span>
            </li>
          )}
        </ol>
      )}
    </section>
  )
}

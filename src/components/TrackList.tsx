import type { Answer } from '../engine/engine'

const ANSWER_TEXT: Record<Answer, string> = { yes: 'Yes', no: 'No', unsure: 'Not sure' }

// Your answers so far, written up like the tracklist on a cassette's J-card.
export function TrackList({ tracks }: { tracks: { text: string; answer: Answer }[] }) {
  return (
    <section className="tracklist">
      <h2 className="tracklist-title">Side A</h2>
      {tracks.length === 0 ? (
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
        </ol>
      )}
    </section>
  )
}

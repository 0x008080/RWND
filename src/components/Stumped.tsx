import { useState, type FormEvent } from 'react'
import type { Artist } from '../engine/artists'
import { mismatches, type Move } from '../engine/engine'
import { QUESTIONS_BY_ID } from '../engine/questions'
import { findArtist, suggest } from '../engine/search'
import { newIssueUrl } from '../links'
import { Reveal } from './Reveal'

const SAID = { yes: 'Yes', no: 'No', unsure: 'Not sure' } as const

type Props = {
  artists: Artist[]
  history: Move[]
  onPlayingChange: (p: boolean) => void
}

type Result = { kind: 'found'; artist: Artist } | { kind: 'unknown'; name: string }

// Focus the box straight away only with a mouse: on phones it would throw the
// keyboard up over the panel.
const autoFocus = typeof window !== 'undefined' && window.matchMedia('(pointer: fine)').matches

// Shown when RWND gives up: asks who it was, then either explains where the
// answers and the tapes disagreed, or offers to request the artist.
export function Stumped({ artists, history, onPlayingChange }: Props) {
  const [text, setText] = useState('')
  const [result, setResult] = useState<Result | null>(null)

  const choose = (name: string) => {
    const artist = findArtist(artists, name)
    setResult(artist ? { kind: 'found', artist } : { kind: 'unknown', name: name.trim() })
  }

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (text.trim()) choose(text)
  }

  if (!result) {
    const options = suggest(artists, text)
    return (
      <section className="stumped">
        <form className="stumped-form" onSubmit={submit}>
          <label className="stumped-title" htmlFor="stumped-input">
            Who was it?
          </label>
          <div className="stumped-row">
            <input
              id="stumped-input"
              className="stumped-input"
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Type an artist…"
              autoComplete="off"
              spellCheck={false}
              autoFocus={autoFocus}
            />
            <button type="submit" className="stumped-submit" disabled={!text.trim()}>
              Eject ⏏
            </button>
          </div>
        </form>
        {options.length > 0 && (
          <ul className="stumped-options" aria-label="Matching artists">
            {options.map((a) => (
              <li key={a.name}>
                <button type="button" onClick={() => choose(a.name)}>
                  {a.name}
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    )
  }

  const answers = history
    .flatMap((m) => {
      if (m.type !== 'answer') return []
      const q = QUESTIONS_BY_ID.get(m.questionId)
      return q ? [`- ${q.text} ${SAID[m.answer]}`] : []
    })
    .join('\n')
  const tryAgain = (
    <button type="button" className="stumped-again" onClick={() => setResult(null)}>
      Not who you meant? Try again
    </button>
  )

  if (result.kind === 'unknown') {
    const body = `Please add **${result.name}** to the tape library.\n\nMy answers:\n${answers || '(none)'}\n`
    return (
      <section className="stumped">
        <p className="stumped-title">{result.name} isn’t in the tape library yet.</p>
        <p className="stumped-text">Want them on a future tape? Request them and your answers come along too.</p>
        <p className="stumped-links">
          <a href={newIssueUrl(`Add artist: ${result.name}`, body)} target="_blank" rel="noreferrer">
            Request {result.name} on GitHub
          </a>
        </p>
        {tryAgain}
      </section>
    )
  }

  const { artist } = result
  const rejected = history.some((m) => m.type === 'reject' && m.artist === artist.name)
  const crossed = mismatches(artist, history)
  const report = newIssueUrl(
    `Wrong data: ${artist.name}`,
    `I was thinking of **${artist.name}**, and I think these answers are right:\n` +
      (crossed.map((c) => `- ${c.question.text} ${SAID[c.answer]}`).join('\n') || '(none)') +
      '\n',
  )

  return (
    <>
      <section className="stumped">
        <p className="stumped-title">Ah, {artist.name}!</p>
        {rejected ? (
          <p className="stumped-text">
            I did guess {artist.name}, and you said no. Rewind to that guess if you want to change your answer.
          </p>
        ) : crossed.length === 0 ? (
          <p className="stumped-text">
            Your answers all fit {artist.name}. I just ran out of guesses before I got there.
          </p>
        ) : (
          <>
            <p className="stumped-text">Here’s where we got our tapes crossed:</p>
            <ul className="stumped-crossed">
              {crossed.map((c) => (
                <li key={c.question.id}>
                  <span className="track-text">{c.question.text}</span>
                  <span className="stumped-said">
                    You said <span className={`track-${c.answer}`}>{SAID[c.answer]}</span>, my tapes say{' '}
                    <span className={`track-${c.answer === 'yes' ? 'no' : 'yes'}`}>
                      {c.answer === 'yes' ? 'No' : 'Yes'}
                    </span>
                  </span>
                </li>
              ))}
            </ul>
          </>
        )}
        {crossed.length > 0 && !rejected && (
          <p className="stumped-links">
            <a href={report} target="_blank" rel="noreferrer">
              Think my tapes are wrong? Report it
            </a>
          </p>
        )}
        {tryAgain}
      </section>
      <Reveal key={artist.name} artist={artist.name} onPlayingChange={onPlayingChange} />
    </>
  )
}

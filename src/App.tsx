import { useCallback, useEffect, useMemo, useState } from 'react'
import { ARTISTS } from './engine/artists'
import { nextStep, type Answer, type Move } from './engine/engine'
import { QUESTIONS_BY_ID } from './engine/questions'
import { Deck } from './components/Deck'
import { Display } from './components/Display'
import { Reveal } from './components/Reveal'
import { Stumped } from './components/Stumped'
import { TrackList } from './components/TrackList'
import { PORTFOLIO_URL, REPO_URL } from './links'
import { playRewind } from './sfx'
import type { Track } from './components/TrackList'

type Phase = 'start' | 'playing' | 'won'

// A move as a line on the Side A tracklist.
function toTrack(m: Move): Track {
  return m.type === 'answer'
    ? { text: QUESTIONS_BY_ID.get(m.questionId)?.text ?? m.questionId, answer: m.answer }
    : { text: `Is it ${m.artist}?`, answer: 'no' }
}

export default function App() {
  const [phase, setPhase] = useState<Phase>('start')
  const [history, setHistory] = useState<Move[]>([])
  // Whether the reveal's preview is playing (drives the VU meters).
  const [musicPlaying, setMusicPlaying] = useState(false)
  // Counts rewinds; each new value replays the rewind animation.
  const [rewinds, setRewinds] = useState(0)
  // The tracklist line just rewound, shown sliding out.
  const [ghost, setGhost] = useState<Track | null>(null)
  const step = useMemo(() => nextStep(ARTISTS, history), [history])

  const answer = useCallback(
    (a: Answer) => {
      if (phase !== 'playing') return
      setGhost(null)
      if (step.kind === 'ask') {
        setHistory((h) => [...h, { type: 'answer', questionId: step.question.id, answer: a }])
      } else if (step.kind === 'guess') {
        if (a === 'yes') setPhase('won')
        else if (a === 'no') setHistory((h) => [...h, { type: 'reject', artist: step.artist.name }])
      }
    },
    [phase, step],
  )

  const rewind = useCallback(() => {
    if (phase === 'won') setPhase('playing')
    else if (history.length > 0) {
      setGhost(toTrack(history[history.length - 1]))
      setHistory(history.slice(0, -1))
    } else return
    setRewinds((n) => n + 1)
    playRewind()
  }, [phase, history])

  const restart = useCallback(() => {
    setHistory([])
    setGhost(null)
    setPhase('playing')
  }, [])

  // Keyboard: Y / N / U (or ?) to answer, Backspace or ← to rewind, Enter to start.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      // Leave typing alone (the stumped screen's "Who was it?" box).
      if (e.target instanceof HTMLInputElement) return
      const k = e.key.toLowerCase()
      if (phase !== 'playing') {
        if (k === 'enter' || k === ' ') {
          e.preventDefault()
          restart()
        } else if (phase === 'won' && (k === 'backspace' || k === 'arrowleft')) rewind()
        return
      }
      if (k === 'y') answer('yes')
      else if (k === 'n') answer('no')
      else if (k === 'u' || k === '?') answer('unsure')
      else if (k === 'backspace' || k === 'arrowleft') {
        e.preventDefault()
        rewind()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [phase, answer, rewind, restart])

  const log = history.map(toTrack)

  return (
    <>
      <div className="backdrop" aria-hidden="true">
        <div className="grid-flat" />
        <div className="grid-floor" />
      </div>

      <header className="site-header">
        <a className="logo" href="./" aria-label="RWND home">
          <span className="logo-rw" aria-hidden="true">
            ◀◀
          </span>
          RWND
        </a>
        <nav className="header-links">
          <a href={PORTFOLIO_URL}>Beyond Bytecode</a>
          <a href={REPO_URL}>GitHub</a>
        </nav>
      </header>

      <main className="stage">
        <Display phase={phase} step={step} tracks={history.length} musicPlaying={musicPlaying} rewinds={rewinds} />
        {phase === 'won' && step.kind === 'guess' && (
          <Reveal key={step.artist.name} artist={step.artist.name} onPlayingChange={setMusicPlaying} />
        )}
        {phase === 'playing' && step.kind === 'stumped' && (
          <Stumped key={history.length} artists={ARTISTS} history={history} onPlayingChange={setMusicPlaying} />
        )}
        <Deck
          phase={phase}
          step={step}
          canRewind={phase === 'won' || history.length > 0}
          onAnswer={answer}
          onRewind={rewind}
          onStart={restart}
        />
        {phase !== 'start' && <TrackList tracks={log} ghost={ghost} ghostKey={rewinds} />}
      </main>

      <footer className="site-footer">
        <span className="tagline">Be kind, rewind.</span>
        <span className="footer-info">
          {ARTISTS.length} artists in the tape library so far · Keys: Y / N / U, Backspace to rewind
        </span>
      </footer>
    </>
  )
}

import { useCallback, useEffect, useMemo, useState } from 'react'
import { ARTISTS } from './engine/artists'
import { nextStep, type Answer, type Move } from './engine/engine'
import { QUESTIONS_BY_ID } from './engine/questions'
import { Deck } from './components/Deck'
import { Display, type Fx } from './components/Display'
import { Reveal } from './components/Reveal'
import { Stumped } from './components/Stumped'
import { TrackList } from './components/TrackList'
import { PORTFOLIO_URL, REPO_URL } from './links'
import { isMuted, playClack, playFastForward, playRewind, setMuted } from './sfx'
import { shareResult, shareText } from './share'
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
  // The latest deck effect (rewind or win); each new n replays its animation.
  const [fx, setFx] = useState<Fx>({ kind: null, n: 0 })
  const [muted, setMutedState] = useState(isMuted)
  // The tracklist line just rewound, shown sliding out.
  const [ghost, setGhost] = useState<Track | null>(null)
  const step = useMemo(() => nextStep(ARTISTS, history), [history])

  const answer = useCallback(
    (a: Answer) => {
      if (phase !== 'playing') return
      setGhost(null)
      if (step.kind === 'ask') {
        playClack()
        setHistory((h) => [...h, { type: 'answer', questionId: step.question.id, answer: a }])
      } else if (step.kind === 'guess') {
        if (a === 'yes') {
          playFastForward()
          setPhase('won')
          setFx((f) => ({ kind: 'win', n: f.n + 1 }))
        } else if (a === 'no') {
          playClack()
          setHistory((h) => [...h, { type: 'reject', artist: step.artist.name }])
        }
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
    setFx((f) => ({ kind: 'rew', n: f.n + 1 }))
    playRewind()
  }, [phase, history])

  const restart = useCallback(() => {
    playClack()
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
  // Changes on each win (and resets after), to replay the logo's neon pulse.
  const wins = fx.kind === 'win' ? fx.n : 0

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
          {/* Remounted on each win so the neon pulse replays. */}
          <span key={wins} className={wins > 0 ? 'logo-word logo-win' : 'logo-word'}>
            RWND
          </span>
        </a>
        <nav className="header-links">
          <button
            type="button"
            className="sound-toggle"
            aria-pressed={!muted}
            onClick={() => {
              setMuted(!muted)
              setMutedState(!muted)
            }}
          >
            {muted ? 'SFX off' : 'SFX on'}
          </button>
          <a href={PORTFOLIO_URL}>Beyond Bytecode</a>
          <a href={REPO_URL}>GitHub</a>
        </nav>
      </header>

      <main className="stage">
        <Display phase={phase} step={step} tracks={history.length} musicPlaying={musicPlaying} fx={fx} />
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
          onShare={() => (step.kind === 'guess' ? shareResult(shareText(step.artist.name, history)) : null)}
        />
        {phase !== 'start' && <TrackList tracks={log} ghost={ghost} ghostKey={fx.n} />}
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

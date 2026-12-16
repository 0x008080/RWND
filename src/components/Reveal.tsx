import { useEffect, useRef, useState } from 'react'
import { findTrack, type Track } from '../itunes'

// Previews are mastered loud; play them at a quarter volume.
const PREVIEW_VOLUME = 0.25

type State =
  | { kind: 'loading' }
  | { kind: 'ready'; track: Track }
  | { kind: 'none' } // no preview found, or the request failed

// Shown once RWND guesses right: album art, a 30-second preview and a link to
// Apple Music. Reports play/pause up so the display's VU meters can follow.
export function Reveal({ artist, onPlayingChange }: { artist: string; onPlayingChange: (p: boolean) => void }) {
  const [state, setState] = useState<State>({ kind: 'loading' })
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const audio = useRef<HTMLAudioElement>(null)

  useEffect(() => {
    const ctrl = new AbortController()
    findTrack(artist, ctrl.signal).then(
      (track) => setState(track ? { kind: 'ready', track } : { kind: 'none' }),
      () => {
        if (!ctrl.signal.aborted) setState({ kind: 'none' })
      },
    )
    return () => ctrl.abort()
  }, [artist])

  useEffect(() => onPlayingChange(playing), [playing, onPlayingChange])
  // Unmounting (rewind, play again) removes the audio element, which stops it.
  useEffect(() => () => onPlayingChange(false), [onPlayingChange])

  // Try to start playing as soon as the preview is ready. Browsers may block
  // sound that doesn't follow a click closely enough; then the play button
  // is there to start it.
  useEffect(() => {
    const a = audio.current
    if (state.kind !== 'ready' || !a) return
    a.volume = PREVIEW_VOLUME
    a.play().catch(() => {})
  }, [state])

  const toggle = () => {
    const a = audio.current
    if (!a) return
    if (a.paused) a.play().catch(() => {})
    else a.pause()
  }

  if (state.kind === 'loading') {
    return (
      <section className="reveal reveal-loading" aria-live="polite">
        <span className="reels" aria-hidden="true">
          <span className="reel" />
          <span className="reel" />
        </span>
        Cueing up a track…
      </section>
    )
  }

  if (state.kind === 'none') {
    return (
      <section className="reveal reveal-none">
        Couldn’t cue up a track for {artist}.{' '}
        <a href={`https://music.apple.com/us/search?term=${encodeURIComponent(artist)}`} target="_blank" rel="noreferrer">
          Find them on Apple Music
        </a>
      </section>
    )
  }

  const { track } = state
  return (
    <section className="reveal">
      {track.artwork && <img className="reveal-art" src={track.artwork} alt={`${track.album} cover art`} />}
      <div className="reveal-body">
        <p className="reveal-now">Now playing</p>
        <p className="reveal-title">{track.title}</p>
        <p className="reveal-meta">
          {track.artist}
          {track.album && ` · ${track.album}`}
        </p>

        <div className="reveal-controls">
          <button
            type="button"
            className="reveal-play"
            onClick={toggle}
            aria-label={playing ? 'Pause preview' : 'Play preview'}
          >
            {playing ? '❚❚' : '▶'}
          </button>
          <span className="reveal-progress" aria-hidden="true">
            <span style={{ width: `${progress * 100}%` }} />
          </span>
        </div>

        <a className="reveal-link" href={track.appleMusicUrl} target="_blank" rel="noreferrer">
          Listen on Apple Music
        </a>
      </div>

      <audio
        ref={audio}
        src={track.previewUrl}
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => {
          setPlaying(false)
          setProgress(0)
        }}
        onTimeUpdate={(e) => {
          const a = e.currentTarget
          setProgress(a.duration ? a.currentTime / a.duration : 0)
        }}
      />
    </section>
  )
}

// Synthesized sound effects (Web Audio), so there are no files to load.
// Song previews aren't effects: muting here leaves them alone.

const MUTE_KEY = 'rwnd-muted'

let ctx: AudioContext | null = null
let muted = readMuted()

function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

export function isMuted(): boolean {
  return muted
}

export function setMuted(m: boolean): void {
  muted = m
  try {
    localStorage.setItem(MUTE_KEY, m ? '1' : '0')
  } catch {
    // Private mode etc.: the setting just won't stick.
  }
}

// The audio context and a master gain, or null when muted or unsupported.
function output(volume: number): { ctx: AudioContext; out: GainNode; t: number } | null {
  if (muted) return null
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    const out = ctx.createGain()
    out.gain.value = volume
    out.connect(ctx.destination)
    return { ctx, out, t: ctx.currentTime }
  } catch {
    return null
  }
}

// A tape winding: a band-passed sawtooth sweeping up in pitch with a little
// wow and flutter. Rewind starts low and climbs; fast-forward starts higher.
function whirr(ctx: AudioContext, out: AudioNode, t: number, from: number, to: number, length: number) {
  const osc = ctx.createOscillator()
  osc.type = 'sawtooth'
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + length * 0.9)
  const flutter = ctx.createOscillator()
  flutter.frequency.value = 28
  const depth = ctx.createGain()
  depth.gain.value = 35
  flutter.connect(depth).connect(osc.frequency)
  const band = ctx.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.setValueAtTime(from * 4, t)
  band.frequency.exponentialRampToValueAtTime(to * 2, t + length * 0.9)
  band.Q.value = 1.2
  const env = ctx.createGain()
  env.gain.setValueAtTime(0.0001, t)
  env.gain.exponentialRampToValueAtTime(0.08, t + 0.05)
  env.gain.setValueAtTime(0.08, t + length * 0.8)
  env.gain.exponentialRampToValueAtTime(0.0001, t + length * 0.95)
  osc.connect(band).connect(env).connect(out)
  osc.start(t)
  flutter.start(t)
  osc.stop(t + length)
  flutter.stop(t + length)
}

// A low thump: the transport stopping, or the body of a button press.
function thump(ctx: AudioContext, out: AudioNode, t: number, from: number, to: number, level: number) {
  const osc = ctx.createOscillator()
  osc.type = 'sine'
  osc.frequency.setValueAtTime(from, t)
  osc.frequency.exponentialRampToValueAtTime(to, t + 0.08)
  const env = ctx.createGain()
  env.gain.setValueAtTime(0.0001, t)
  env.gain.exponentialRampToValueAtTime(level, t + 0.005)
  env.gain.exponentialRampToValueAtTime(0.0001, t + 0.09)
  osc.connect(env).connect(out)
  osc.start(t)
  osc.stop(t + 0.1)
}

// A short burst of high-passed noise: the click of plastic on plastic.
function click(ctx: AudioContext, out: AudioNode, t: number, level: number) {
  const length = 0.025
  const buf = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * length), ctx.sampleRate)
  const data = buf.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / data.length) ** 3
  const src = ctx.createBufferSource()
  src.buffer = buf
  const hp = ctx.createBiquadFilter()
  hp.type = 'highpass'
  hp.frequency.value = 1800
  const env = ctx.createGain()
  env.gain.value = level
  src.connect(hp).connect(env).connect(out)
  src.start(t)
}

// Rewinding: the whirr, then the clunk of the reels stopping. About 0.45s.
export function playRewind(): void {
  const o = output(0.5)
  if (!o) return
  whirr(o.ctx, o.out, o.t, 160, 1100, 0.4)
  thump(o.ctx, o.out, o.t + 0.37, 140, 55, 0.18)
}

// Pressing a deck key: a click with a little thump behind it.
export function playClack(): void {
  const o = output(0.5)
  if (!o) return
  click(o.ctx, o.out, o.t, 0.35)
  thump(o.ctx, o.out, o.t, 220, 90, 0.12)
}

// A win: the key goes down and the tape fast-forwards to the song.
export function playFastForward(): void {
  const o = output(0.45)
  if (!o) return
  click(o.ctx, o.out, o.t, 0.35)
  thump(o.ctx, o.out, o.t, 220, 90, 0.12)
  whirr(o.ctx, o.out, o.t + 0.04, 420, 1800, 0.5)
}

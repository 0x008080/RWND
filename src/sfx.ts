// Synthesized sound effects (Web Audio), so there are no files to load.

let ctx: AudioContext | null = null

// A tape rewinding: a whirr that winds up in pitch with a little wow and
// flutter, then the clunk of the transport stopping. About 0.45s, kept quiet.
export function playRewind(): void {
  try {
    ctx ??= new AudioContext()
    if (ctx.state === 'suspended') void ctx.resume()
    const t = ctx.currentTime
    const out = ctx.createGain()
    out.gain.value = 0.5
    out.connect(ctx.destination)

    // Whirr: a sawtooth sweeping up, band-passed so it sounds like tape, not a synth.
    const whirr = ctx.createOscillator()
    whirr.type = 'sawtooth'
    whirr.frequency.setValueAtTime(160, t)
    whirr.frequency.exponentialRampToValueAtTime(1100, t + 0.36)
    const flutter = ctx.createOscillator()
    flutter.frequency.value = 28
    const flutterDepth = ctx.createGain()
    flutterDepth.gain.value = 35
    flutter.connect(flutterDepth).connect(whirr.frequency)
    const band = ctx.createBiquadFilter()
    band.type = 'bandpass'
    band.frequency.setValueAtTime(700, t)
    band.frequency.exponentialRampToValueAtTime(2200, t + 0.36)
    band.Q.value = 1.2
    const whirrGain = ctx.createGain()
    whirrGain.gain.setValueAtTime(0.0001, t)
    whirrGain.gain.exponentialRampToValueAtTime(0.08, t + 0.05)
    whirrGain.gain.setValueAtTime(0.08, t + 0.32)
    whirrGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.38)
    whirr.connect(band).connect(whirrGain).connect(out)
    whirr.start(t)
    flutter.start(t)
    whirr.stop(t + 0.4)
    flutter.stop(t + 0.4)

    // Clunk: a short low thump as the reels stop.
    const clunk = ctx.createOscillator()
    clunk.type = 'sine'
    clunk.frequency.setValueAtTime(140, t + 0.37)
    clunk.frequency.exponentialRampToValueAtTime(55, t + 0.45)
    const clunkGain = ctx.createGain()
    clunkGain.gain.setValueAtTime(0.0001, t + 0.37)
    clunkGain.gain.exponentialRampToValueAtTime(0.18, t + 0.375)
    clunkGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.46)
    clunk.connect(clunkGain).connect(out)
    clunk.start(t + 0.37)
    clunk.stop(t + 0.47)
  } catch {
    // No Web Audio: the rewind is silent, which is fine.
  }
}

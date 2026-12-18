// Tiny WebAudio synth: no audio files, everything is oscillators.
let ctx = null;
let muted = false;

export function setMuted(value) { muted = value; }
export function isMuted() { return muted; }

function tone(freq, dur = 0.14, type = 'sine', gain = 0.12, when = 0, slide = 0) {
  if (muted) return;
  try {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    const t = ctx.currentTime + when;
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    if (slide) osc.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), t + dur);
    amp.gain.setValueAtTime(gain, t);
    amp.gain.exponentialRampToValueAtTime(0.001, t + dur);
    osc.connect(amp).connect(ctx.destination);
    osc.start(t); osc.stop(t + dur + 0.02);
  } catch { /* sound is decoration; never break the game for it */ }
}

export const sfx = {
  draw: () => tone(660, 0.08, 'triangle', 0.07, 0, 220),
  play: (chain = 0) => { tone(523 + chain * 90, 0.16, 'triangle', 0.13); tone(784 + chain * 90, 0.2, 'sine', 0.1, 0.06); },
  hit: () => tone(180, 0.18, 'sawtooth', 0.1, 0, -90),
  shield: () => tone(392, 0.22, 'sine', 0.11, 0, 160),
  heal: () => { tone(587, 0.18, 'sine', 0.1); tone(880, 0.24, 'sine', 0.1, 0.1); },
  hurt: () => tone(140, 0.25, 'square', 0.08, 0, -60),
  win: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.3, 'triangle', 0.13, i * 0.13)),
  lose: () => [392, 330, 262, 196].forEach((f, i) => tone(f, 0.34, 'sine', 0.11, i * 0.16)),
  click: () => tone(740, 0.06, 'triangle', 0.06),
};

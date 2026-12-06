// All sound is synthesized with the Web Audio API — no audio files ship in
// the game. A soft sea wash loops under everything, and each action answers
// with its own small sound: a chime for picking something up, a purr for Pip,
// a warm swell when the lamp lights. Audio starts on the first click, as
// browsers require, and never blocks play if it cannot start.

let audio = null;
let seaGain = null;

export function ensureAudio() {
  if (audio) {
    if (audio.state === 'suspended') audio.resume().catch(() => {});
    return;
  }
  try {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return;
    audio = new Ctx();
    startSea(audio);
    startPad(audio);
  } catch {
    audio = null;
  }
}

function startSea(ctx) {
  // Filtered noise, slow-breathing: the sea against the rocks.
  const len = ctx.sampleRate * 3;
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buf.getChannelData(0);
  for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
  const src = ctx.createBufferSource();
  src.buffer = buf;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  seaGain = ctx.createGain();
  seaGain.gain.value = 0.035;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.02;
  lfo.connect(lfoGain);
  lfoGain.connect(seaGain.gain);
  src.connect(filter);
  filter.connect(seaGain);
  seaGain.connect(ctx.destination);
  src.start();
  lfo.start();
}

function startPad(ctx) {
  // Two slow sine voices a fifth apart: the dusk chord, barely there.
  const padGain = ctx.createGain();
  padGain.gain.value = 0.018;
  padGain.connect(ctx.destination);
  for (const freq of [220, 330, 277.18]) {
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.connect(padGain);
    osc.start();
  }
}

function blip(freq, dur, type, vol, when = 0) {
  if (!audio) return;
  try {
    const t0 = audio.currentTime + when;
    const osc = audio.createOscillator();
    osc.type = type;
    osc.frequency.value = freq;
    const g = audio.createGain();
    g.gain.setValueAtTime(0, t0);
    g.gain.linearRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    osc.connect(g);
    g.connect(audio.destination);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  } catch {
    // A sound that cannot play is never a reason to stop the game.
  }
}

export function playPickup() {
  blip(660, 0.18, 'sine', 0.12);
  blip(990, 0.25, 'sine', 0.09, 0.07);
}

export function playPurr() {
  blip(180, 0.3, 'triangle', 0.1);
  blip(180, 0.3, 'triangle', 0.08, 0.18);
  blip(240, 0.4, 'triangle', 0.07, 0.36);
}

export function playUnlock() {
  blip(320, 0.12, 'square', 0.06);
  blip(480, 0.2, 'square', 0.06, 0.1);
}

export function playStep() {
  blip(140, 0.06, 'sine', 0.03);
}

export function playIgnite() {
  blip(523, 0.4, 'sine', 0.12);
  blip(659, 0.5, 'sine', 0.12, 0.12);
  blip(784, 0.8, 'sine', 0.14, 0.24);
  blip(1046, 1.1, 'sine', 0.1, 0.36);
}

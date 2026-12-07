// Emberwick Light — sound from nothing: WebAudio bleeps for clicks, keys, and
// matches, a two-tone meow, and a loop of filtered noise for the sea. No audio
// files; everything is synthesized when first needed.

let ctx = null;
let master = null;
let seaGain = null;
let muted = false;

function ensureAudio() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  ctx = new AC();
  master = ctx.createGain();
  master.gain.value = muted ? 0 : 0.5;
  master.connect(ctx.destination);
  startSea();
  return true;
}

function startSea() {
  const len = ctx.sampleRate * 2;
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  let last = 0;
  for (let i = 0; i < len; i += 1) {
    const white = Math.random() * 2 - 1;
    last = last * 0.94 + white * 0.06;
    data[i] = last * 3.2;
  }
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  src.loop = true;
  const filter = ctx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.value = 420;
  seaGain = ctx.createGain();
  seaGain.gain.value = 0.05;
  const lfo = ctx.createOscillator();
  lfo.frequency.value = 0.09;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 0.025;
  lfo.connect(lfoGain);
  lfoGain.connect(seaGain.gain);
  src.connect(filter);
  filter.connect(seaGain);
  seaGain.connect(master);
  src.start();
  lfo.start();
}

function tone(freq, dur, type, vol, slideTo, delay) {
  if (!ensureAudio()) return;
  const t0 = ctx.currentTime + (delay || 0);
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type || 'sine';
  osc.frequency.setValueAtTime(freq, t0);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t0 + dur);
  gain.gain.setValueAtTime(0.0001, t0);
  gain.gain.exponentialRampToValueAtTime(vol || 0.16, t0 + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t0);
  osc.stop(t0 + dur + 0.05);
}

function noiseBurst(dur, freq, vol, delay) {
  if (!ensureAudio()) return;
  const t0 = ctx.currentTime + (delay || 0);
  const len = Math.floor(ctx.sampleRate * dur);
  const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < len; i += 1) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
  const src = ctx.createBufferSource();
  src.buffer = buffer;
  const filter = ctx.createBiquadFilter();
  filter.type = 'bandpass';
  filter.frequency.value = freq;
  const gain = ctx.createGain();
  gain.gain.value = vol;
  src.connect(filter);
  filter.connect(gain);
  gain.connect(master);
  src.start(t0);
}

/** Play one named effect from the puzzle results. */
export function playSfx(name) {
  switch (name) {
    case 'click':
      tone(660, 0.07, 'triangle', 0.1);
      break;
    case 'pickup':
      tone(520, 0.09, 'triangle', 0.14);
      tone(780, 0.12, 'triangle', 0.12, null, 0.07);
      break;
    case 'page':
      noiseBurst(0.16, 1800, 0.1);
      break;
    case 'unlock':
      tone(220, 0.08, 'square', 0.08);
      tone(440, 0.14, 'triangle', 0.16, null, 0.08);
      noiseBurst(0.08, 900, 0.12, 0.02);
      break;
    case 'rattle':
      noiseBurst(0.07, 2400, 0.14);
      noiseBurst(0.07, 2000, 0.12, 0.1);
      noiseBurst(0.09, 2600, 0.1, 0.2);
      break;
    case 'knot':
      tone(300, 0.1, 'triangle', 0.12, 210);
      tone(420, 0.12, 'triangle', 0.1, null, 0.1);
      break;
    case 'pour':
      noiseBurst(0.5, 700, 0.12);
      tone(180, 0.4, 'sine', 0.05, 120);
      break;
    case 'match':
      noiseBurst(0.12, 3200, 0.16);
      tone(900, 0.3, 'sine', 0.06, 1400, 0.1);
      break;
    case 'meow':
      tone(620, 0.28, 'sine', 0.14, 380);
      tone(620, 0.1, 'sine', 0.08, 840);
      break;
    case 'gull':
      tone(1500, 0.18, 'sawtooth', 0.05, 900);
      tone(1400, 0.14, 'sawtooth', 0.04, 800, 0.2);
      break;
    case 'tick':
      tone(1200, 0.04, 'square', 0.06);
      tone(900, 0.04, 'square', 0.05, null, 0.09);
      break;
    case 'door':
      noiseBurst(0.14, 500, 0.12);
      tone(140, 0.12, 'triangle', 0.1, 90, 0.05);
      break;
    case 'win':
      [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.34, 'triangle', 0.14, null, i * 0.13));
      tone(262, 0.8, 'sine', 0.08, null, 0.1);
      break;
    default:
      tone(560, 0.06, 'triangle', 0.08);
  }
}

/** A soft footstep tick while Mara walks. */
export function playStep() {
  noiseBurst(0.05, 300, 0.05);
}

export function setMuted(value) {
  muted = value;
  if (master) master.gain.value = muted ? 0 : 0.5;
}

export function isMuted() {
  return muted;
}

/** Resume the context on a user gesture (browsers require one). */
export function wakeAudio() {
  if (ensureAudio() && ctx.state === 'suspended') ctx.resume();
}

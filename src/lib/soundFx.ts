// Lightweight Web Audio sound effects system
// All sounds are synthesized — no external files needed

let ctx: AudioContext | null = null;
let muted = false;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!ctx) {
    try {
      ctx = new AudioContext();
    } catch {
      return null;
    }
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function tone(freq: number, duration: number, gain: number, type: OscillatorType = "sine") {
  const c = getCtx();
  if (!c || muted) return;
  const osc = c.createOscillator();
  osc.type = type;
  osc.frequency.value = freq;
  const g = c.createGain();
  g.gain.setValueAtTime(gain, c.currentTime);
  g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + duration);
  osc.connect(g).connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + duration);
}

export function playHover() {
  tone(1200, 0.05, 0.04);
}

export function playClick() {
  tone(800, 0.08, 0.06);
}

export function playReveal() {
  const c = getCtx();
  if (!c || muted) return;
  // C5 + E5 + G5 chord burst
  [523.25, 659.25, 783.99].forEach((freq, i) => {
    setTimeout(() => tone(freq, 0.15, 0.04), i * 15);
  });
}

export function playWin() {
  // Ascending arpeggio C5→E5→G5→C6
  [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
    setTimeout(() => tone(freq, 0.2, 0.05), i * 80);
  });
}

export function playSwoosh() {
  const c = getCtx();
  if (!c || muted) return;
  const bufferSize = c.sampleRate * 0.15;
  const buffer = c.createBuffer(1, bufferSize, c.sampleRate);
  const data = buffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = (Math.random() * 2 - 1) * (1 - i / bufferSize);
  }
  const src = c.createBufferSource();
  src.buffer = buffer;
  const filter = c.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.value = 2000;
  filter.Q.value = 1;
  const g = c.createGain();
  g.gain.value = 0.06;
  src.connect(filter).connect(g).connect(c.destination);
  src.start();
}

export function isMuted(): boolean {
  return muted;
}

export function setMuted(m: boolean) {
  muted = m;
  if (typeof window !== "undefined") {
    try {
      localStorage.setItem("luxbet-sfx-muted", m ? "1" : "0");
    } catch {
      // localStorage unavailable
    }
  }
}

// Initialize mute state from localStorage
if (typeof window !== "undefined") {
  try {
    muted = localStorage.getItem("luxbet-sfx-muted") === "1";
  } catch {
    // noop
  }
}

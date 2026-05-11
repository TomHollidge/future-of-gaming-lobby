// Programmatic ambient audio generator using Web Audio API
// Provides lobby background music without needing external audio files

export interface AmbientAudio {
  start: () => void;
  stop: () => void;
  setVolume: (v: number) => void;
}

export function createAmbientAudio(ctx: AudioContext): AmbientAudio {
  const master = ctx.createGain();
  master.gain.value = 0;
  master.connect(ctx.destination);

  // Low drone — sine at ~55Hz
  const drone = ctx.createOscillator();
  drone.type = "sine";
  drone.frequency.value = 55;
  const droneGain = ctx.createGain();
  droneGain.gain.value = 0.12;
  drone.connect(droneGain).connect(master);

  // Slow LFO on drone
  const lfo = ctx.createOscillator();
  lfo.type = "sine";
  lfo.frequency.value = 0.08;
  const lfoGain = ctx.createGain();
  lfoGain.gain.value = 4;
  lfo.connect(lfoGain).connect(drone.frequency);

  // Pad layer — triangle at ~220Hz with filter sweep
  const pad = ctx.createOscillator();
  pad.type = "triangle";
  pad.frequency.value = 220;
  const padFilter = ctx.createBiquadFilter();
  padFilter.type = "lowpass";
  padFilter.frequency.value = 400;
  padFilter.Q.value = 2;
  const padGain = ctx.createGain();
  padGain.gain.value = 0.06;
  pad.connect(padFilter).connect(padGain).connect(master);

  // Slow filter sweep LFO for pad
  const padLfo = ctx.createOscillator();
  padLfo.type = "sine";
  padLfo.frequency.value = 0.05;
  const padLfoGain = ctx.createGain();
  padLfoGain.gain.value = 200;
  padLfo.connect(padLfoGain).connect(padFilter.frequency);

  // Shimmer — filtered white noise, very quiet
  const bufferSize = ctx.sampleRate * 2;
  const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
  const data = noiseBuffer.getChannelData(0);
  for (let i = 0; i < bufferSize; i++) {
    data[i] = Math.random() * 2 - 1;
  }
  const noise = ctx.createBufferSource();
  noise.buffer = noiseBuffer;
  noise.loop = true;
  const noiseFilter = ctx.createBiquadFilter();
  noiseFilter.type = "bandpass";
  noiseFilter.frequency.value = 3000;
  noiseFilter.Q.value = 0.5;
  const noiseGain = ctx.createGain();
  noiseGain.gain.value = 0.015;
  noise.connect(noiseFilter).connect(noiseGain).connect(master);

  // Sub-bass fifth — sine at ~82Hz for fullness
  const sub = ctx.createOscillator();
  sub.type = "sine";
  sub.frequency.value = 82.4;
  const subGain = ctx.createGain();
  subGain.gain.value = 0.05;
  sub.connect(subGain).connect(master);

  let started = false;

  return {
    start() {
      if (started) return;
      started = true;
      drone.start();
      lfo.start();
      pad.start();
      padLfo.start();
      noise.start();
      sub.start();
      // Fade in over 2 seconds
      master.gain.setTargetAtTime(0.3, ctx.currentTime, 0.7);
    },
    stop() {
      // Fade out over 1 second
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.3);
      setTimeout(() => {
        try {
          drone.stop();
          lfo.stop();
          pad.stop();
          padLfo.stop();
          noise.stop();
          sub.stop();
        } catch {
          // Already stopped
        }
      }, 2000);
    },
    setVolume(v: number) {
      master.gain.setTargetAtTime(Math.max(0, Math.min(1, v)), ctx.currentTime, 0.1);
    },
  };
}

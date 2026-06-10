// Synthesized cinematic "Ta-Dum" using Web Audio API.
let audioCtx: AudioContext | null = null;

function getCtx() {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctor = (window.AudioContext || (window as any).webkitAudioContext) as typeof AudioContext;
    audioCtx = new Ctor();
  }
  return audioCtx;
}

export function playTaDum() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const master = ctx.createGain();
  master.gain.value = 0.6;
  master.connect(ctx.destination);

  const hit = (start: number, freq: number, dur: number, gain: number) => {
    const osc = ctx.createOscillator();
    const sub = ctx.createOscillator();
    const g = ctx.createGain();
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1200;
    osc.type = "sawtooth";
    sub.type = "sine";
    osc.frequency.value = freq;
    sub.frequency.value = freq / 2;
    g.gain.setValueAtTime(0, start);
    g.gain.linearRampToValueAtTime(gain, start + 0.02);
    g.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(filter);
    sub.connect(filter);
    filter.connect(g);
    g.connect(master);
    osc.start(start);
    sub.start(start);
    osc.stop(start + dur);
    sub.stop(start + dur);
  };

  hit(now, 110, 0.35, 0.8);
  hit(now + 0.32, 82.4, 1.2, 0.9);
}

export function playHover() {
  const ctx = getCtx();
  if (!ctx) return;
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const g = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = 720;
  g.gain.setValueAtTime(0, now);
  g.gain.linearRampToValueAtTime(0.05, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
  osc.connect(g);
  g.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + 0.13);
}

export function resumeAudio() {
  const ctx = getCtx();
  if (ctx && ctx.state === "suspended") void ctx.resume();
}
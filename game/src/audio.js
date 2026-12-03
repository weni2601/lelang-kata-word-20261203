// LELANG KATA — suara bip sederhana via WebAudio (1 tugas: semua bunyi).
let ctx = null;
let muted = false;

export function setMuted(value) {
  muted = value;
}

export function isMuted() {
  return muted;
}

// Bunyi singkat; diam total bila audio tidak tersedia (mis. headless).
export function beep(freq = 440, dur = 0.09, type = 'sine', gain = 0.08) {
  if (muted) return;
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    const osc = ctx.createOscillator();
    const amp = ctx.createGain();
    osc.type = type;
    osc.frequency.value = freq;
    amp.gain.value = gain;
    osc.connect(amp);
    amp.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
  } catch {
    // Audio tidak tersedia: game tetap jalan tanpa suara.
  }
}

export const sfx = {
  bid: () => beep(520, 0.08, 'square', 0.05),
  win: () => { beep(660, 0.1); setTimeout(() => beep(880, 0.14), 90); },
  error: () => beep(180, 0.15, 'sawtooth', 0.05),
  submit: () => { beep(440, 0.08); setTimeout(() => beep(660, 0.08), 80); setTimeout(() => beep(880, 0.16), 160); },
  click: () => beep(700, 0.05, 'sine', 0.04),
};

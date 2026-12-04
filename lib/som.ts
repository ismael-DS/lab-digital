'use client';

// Sons curtos gerados pelo próprio navegador (sem arquivos). A pessoa pode desligar.
const CHAVE = 'lab-digital-som';

let ctx: AudioContext | null = null;
function audio(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  try {
    if (!ctx) ctx = new (window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext)();
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

export function somLigado(): boolean {
  try {
    return localStorage.getItem(CHAVE) !== 'off';
  } catch {
    return true;
  }
}

export function definirSom(ligado: boolean) {
  try {
    localStorage.setItem(CHAVE, ligado ? 'on' : 'off');
  } catch {
    // sem armazenamento: vale só nesta visita
  }
}

function tom(freq: number, ini: number, dur: number, tipo: OscillatorType = 'sine', vol = 0.08) {
  const a = audio();
  if (!a) return;
  const o = a.createOscillator();
  const g = a.createGain();
  o.type = tipo;
  o.frequency.setValueAtTime(freq, a.currentTime + ini);
  g.gain.setValueAtTime(0.0001, a.currentTime + ini);
  g.gain.exponentialRampToValueAtTime(vol, a.currentTime + ini + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, a.currentTime + ini + dur);
  o.connect(g).connect(a.destination);
  o.start(a.currentTime + ini);
  o.stop(a.currentTime + ini + dur + 0.02);
}

function chiado(dur = 0.12, vol = 0.05) {
  const a = audio();
  if (!a) return;
  const n = Math.floor(a.sampleRate * dur);
  const buf = a.createBuffer(1, n, a.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = a.createBufferSource();
  src.buffer = buf;
  const f = a.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(3200, a.currentTime);
  f.frequency.exponentialRampToValueAtTime(900, a.currentTime + dur);
  const g = a.createGain();
  g.gain.value = vol;
  src.connect(f).connect(g).connect(a.destination);
  src.start();
}

function vibrar(p: number | number[]) {
  try {
    navigator.vibrate?.(p);
  } catch {
    // sem vibração
  }
}

export const som = {
  passar() {
    if (somLigado()) chiado(0.09, 0.035);
  },
  rec() {
    if (!somLigado()) return;
    tom(880, 0, 0.09, 'square', 0.04);
    tom(880, 0.14, 0.09, 'square', 0.04);
  },
  acerto() {
    vibrar(30);
    if (!somLigado()) return;
    tom(660, 0, 0.12, 'triangle', 0.09);
    tom(990, 0.09, 0.18, 'triangle', 0.09);
  },
  erro() {
    vibrar([40, 50, 40]);
    if (!somLigado()) return;
    tom(220, 0, 0.16, 'sawtooth', 0.045);
    tom(180, 0.12, 0.2, 'sawtooth', 0.045);
  },
  revelar() {
    if (somLigado()) tom(520, 0, 0.07, 'sine', 0.05);
  },
  final() {
    vibrar([30, 40, 30, 40, 60]);
    if (!somLigado()) return;
    [523, 659, 784, 1047].forEach((f, i) => tom(f, i * 0.11, 0.22, 'triangle', 0.08));
  },
};

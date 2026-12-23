// Sonido y música generados en el momento. Melodías propias.
let A, master, mus, on = true, track = null, step = 0, next = 0, timer = 0;
const mt = n => 440 * 2 ** ((n - 69) / 12);
export const isOn = () => on;
export function setOn(v) { on = v; if (master) master.gain.setTargetAtTime(v ? .8 : 0, A.currentTime, .05); }
export function unlock() {
  if (A) { if (A.state != 'running') A.resume(); return; }
  try { A = new (window.AudioContext || webkitAudioContext)(); } catch { return; }
  master = A.createGain(); master.gain.value = on ? .8 : 0; const cp = A.createDynamicsCompressor(); master.connect(cp); cp.connect(A.destination);
  mus = A.createGain(); mus.gain.value = .32; mus.connect(master); next = A.currentTime + .1; timer = setInterval(sched, 90);
}
document.addEventListener('visibilitychange', () => { if (A) document.hidden ? A.suspend() : A.resume(); });
function tone(f, t, d, type = 'triangle', v = .2, out = master, o = {}) {
  const s = A.createOscillator(), g = A.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); if (o.to) s.frequency.exponentialRampToValueAtTime(o.to, t + d);
  g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + (o.a ?? .008)); g.gain.exponentialRampToValueAtTime(.0008, t + d);
  if (o.lp) { const l = A.createBiquadFilter(); l.type = 'lowpass'; l.frequency.value = o.lp; s.connect(l); l.connect(g); } else s.connect(g); g.connect(out); s.start(t); s.stop(t + d + .02);
}
let nb; function noise(t, d, v, out = master, f = 1200, type = 'lowpass', to) {
  if (!nb) { nb = A.createBuffer(1, A.sampleRate, A.sampleRate); const c = nb.getChannelData(0); for (let i = 0; i < c.length; i++) c[i] = Math.random() * 2 - 1; }
  const s = A.createBufferSource(), g = A.createGain(), l = A.createBiquadFilter(); s.buffer = nb; s.loop = true; l.type = type; l.frequency.setValueAtTime(f, t); if (to) l.frequency.exponentialRampToValueAtTime(to, t + d); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + d); s.connect(l); l.connect(g); g.connect(out); s.start(t, Math.random()); s.stop(t + d);
}
export function sfx(k, a = 0) {
  if (!A || !on) return; const t = A.currentTime;
  ({
    tap() { tone(520, t, .07, 'triangle', .16, master, { to: 760 }); },
    back() { tone(500, t, .09, 'triangle', .13, master, { to: 300 }); },
    sangre() { [0, .06].forEach((d, i) => tone(300 + i * 160, t + d, .16, 'sine', .3, master, { to: 560 + i * 200 })); },
    chips() { [880, 1320, 1760].forEach((f, i) => tone(f, t + i * .045, .12, 'square', .06)); },
    berilo() { [1047, 1319, 1568, 2093].forEach((f, i) => tone(f, t + i * .06, .4, 'sine', .16)); },
    build() { for (let i = 0; i < 3; i++) { noise(t + i * .13, .09, .4, master, 900); tone(170 + i * 30, t + i * .13, .09, 'square', .1, master, { lp: 900 }); } },
    done() { [60, 64, 67, 72].forEach((n, i) => tone(mt(n + 12), t + i * .09, .32, 'triangle', .22)); },
    fan() { [60, 60, 67, 72, 76, 79, 84].forEach((n, i) => { tone(mt(n), t + i * .11, .5, 'sawtooth', .1, master, { lp: 2400 }); tone(mt(n + 7), t + i * .11, .5, 'triangle', .1); }); },
    err() { tone(190, t, .16, 'square', .1, master, { lp: 800 }); tone(150, t + .1, .2, 'square', .1, master, { lp: 800 }); },
    hit() { noise(t, .07, .2, master, 1500); }, throw() { noise(t, .12, .1, master, 600, 'bandpass', 1800); },
    zap() { tone(1200, t, .14, 'sawtooth', .07, master, { to: 180, lp: 3000 }); }, boom() { noise(t, .6, .7, master, 900, 'lowpass', 90); tone(120, t, .5, 'sine', .5, master, { to: 38 }); },
    clic() { tone(1900, t, .03, 'square', .25 * a); noise(t, .025, .5 * a, master, 3500, 'highpass'); }, note() { tone(mt(a), t, .7, 'triangle', .35); tone(mt(a + 12), t, .4, 'sine', .12); },
    beat() { tone(70, t, .14, 'sine', .55, master, { to: 45 }); tone(60, t + .17, .16, 'sine', .4, master, { to: 40 }); }, talk() { for (let i = 0; i < 3; i++) tone(a * (1 + Math.random() * .3), t + i * .07, .06, 'triangle', .13); },
    ring() { tone(3100, t, 3.2, 'sine', .07, master, { a: .02 }); }, whoosh() { noise(t, .7, .3, master, 300, 'bandpass', 2600); }, fw() { tone(500, t, .5, 'sine', .06, master, { to: 1500 }); }, pop() { noise(t, .35, .3, master, 2600, 'lowpass', 300); tone(220, t, .2, 'sine', .2, master, { to: 60 }); },
    horn() { [50, 57, 62].forEach(n => tone(mt(n), t, 1.4, 'sawtooth', .1, master, { lp: 1300, a: .08 })); }, gavel() { [0, .28, .56].forEach(d => { noise(t + d, .1, .7, master, 700); tone(160, t + d, .12, 'square', .25, master, { lp: 700, to: 90 }); }); },
    level() { [60, 64, 67, 72, 76].forEach((n, i) => { tone(mt(n + 12), t + i * .07, .5, 'triangle', .24); tone(mt(n), t + i * .07, .5, 'sawtooth', .06, master, { lp: 2000 }); }); }, crit() { noise(t, .25, .6, master, 2400, 'lowpass', 200); tone(900, t, .22, 'square', .12, master, { to: 120, lp: 2500 }); }, heal() { [72, 76, 79, 84].forEach((n, i) => tone(mt(n), t + i * .06, .4, 'sine', .18)); }, tren() { [0, .5].forEach(d => { tone(587, t + d, .42, 'sawtooth', .09, master, { lp: 1600, a: .04 }); tone(740, t + d, .42, 'sawtooth', .09, master, { lp: 1600, a: .04 }); }); for (let i = 0; i < 6; i++) noise(t + 1.1 + i * .16, .1, .2, master, 700); }, alarma() { for (let i = 0; i < 4; i++) tone(i % 2 ? 660 : 880, t + i * .22, .2, 'square', .13, master, { lp: 2200 }); }, reto() { [57, 57, 60, 64, 69].forEach((n, i) => tone(mt(n), t + i * .1, .28, 'sawtooth', .14, master, { lp: 2400 })); },
    star() { tone(1047 * (1 + a * .25), t, .35, 'triangle', .25); tone(2093 * (1 + a * .25), t, .3, 'sine', .12); }, cloud() { noise(t, .5, .3, master, 900, 'lowpass', 200); tone(700, t, .3, 'sine', .15, master, { to: 1300 }); },
  })[k]?.();
}
// Cada tema: acordes (semitonos), arpegio, melodía por grados y percusión
const TR = {
  roslyn: { bpm: 84, key: 60, ch: [[0, 4, 7], [9, 12, 16], [5, 9, 12], [7, 11, 14]], arp: [0, 1, 2, 1, 2, 1, 0, 1], w: 'triangle', lead: [7, , 9, , 12, , , 9, 7, , 4, , 7, , , , 9, , 7, , 4, , , 2, 4, , 2, , 0, , , ,], dr: 0 },
  ciudad: { bpm: 96, key: 57, ch: [[0, 3, 7], [5, 8, 12], [10, 14, 17], [3, 7, 10]], arp: [0, 2, 1, 2, 0, 2, 1, 2], w: 'triangle', lead: [12, , , 10, , 7, , , 8, , 7, , 3, , , , 5, , , 7, , 10, , , 7, , , , 3, , 2, ,], dr: 1 },
  noche: { bpm: 72, key: 53, ch: [[0, 3, 7], [8, 12, 15], [3, 7, 10], [7, 10, 14]], arp: [0, , 1, , 2, , 1, ,], w: 'sine', lead: [, , 19, , , , 15, , , , 14, , , , , , , , 12, , , , 15, , 14, , , , , , , ,], dr: 0 },
  desierto: { bpm: 100, key: 52, ch: [[0, 4, 7], [1, 5, 8], [0, 4, 7], [10, 14, 17]], arp: [0, 2, 1, 2, 0, 1, 2, 1], w: 'triangle', lead: [12, 13, 12, , 10, 8, 7, , 8, 7, 5, , 4, , , , 7, , 8, 10, 8, 7, 5, 4, 5, , 4, , 1, , 0, ,], dr: 1 },
  beryl: { bpm: 88, key: 50, ch: [[0, 3, 7], [3, 7, 10], [8, 12, 15], [10, 14, 17]], arp: [0, 1, 2, 3, 2, 1, 2, 1], w: 'sawtooth', lead: [19, , , , 15, , 17, , 14, , , , 12, , , , 15, , , , 12, , 14, , 10, , , , 12, , , ,], dr: 1 },
  rock: { bpm: 132, key: 52, ch: [[0, 7, 12], [0, 7, 12], [3, 10, 15], [5, 12, 17]], arp: [0, 0, 1, 0, 2, 0, 1, 0], w: 'sawtooth', lead: [12, , 15, , 17, 15, 12, , 10, , 12, , , , , , 12, , 15, , 17, 18, 17, 15, 12, , 10, , 7, , , ,], dr: 2 },
  batalla: { bpm: 138, key: 50, ch: [[0, 3, 7], [8, 12, 15], [10, 14, 17], [0, 3, 7]], arp: [0, 1, 2, 1, 0, 2, 1, 2], w: 'square', lead: [12, , 12, 14, 15, , 14, , 12, , 10, , 12, , , , 15, , 15, 17, 19, , 17, , 15, , 14, , 12, , , ,], dr: 2 },
  duelo: { bpm: 150, key: 57, ch: [[0, 3, 7], [0, 3, 7], [8, 12, 15], [7, 11, 14]], arp: [0, 1, 2, 1, 0, 1, 2, 1], w: 'square', lead: [12, , 12, , 15, , 12, 10, 12, , 7, , 10, , , , 12, , 14, , 15, , 17, 15, 14, , 11, , 14, , , ,], dr: 2 },
  cine: { bpm: 66, key: 55, ch: [[0, 3, 7], [8, 12, 15], [5, 8, 12], [7, 11, 14]], arp: [0, , , 1, , , 2, ,], w: 'sine', lead: [], dr: 0 },
};
export const JUKE = [['', 'La de la aldea'], ['rock', 'Rock de la morgue'], ['noche', 'Nocturno'], ['roslyn', 'Verano en Roslyn'], ['desierto', 'Carretera al sur']];
export function music(k) { if (k == track) return; track = k; step = 0; if (A) next = Math.max(next, A.currentTime + .15); }
function sched() {
  if (A.state != 'running') return; if (next < A.currentTime) next = A.currentTime + .05;
  while (next < A.currentTime + .28) { const T = TR[track]; if (T) { play(T, step, next); next += 30 / T.bpm; } else next += .2; step++; }
}
function play(T, s, t) {
  const bar = (s >> 3) % T.ch.length, c = T.ch[bar], i = s & 7, soft = T.dr < 2;
  const a = T.arp[i]; if (a != null) tone(mt(T.key + 12 + (c[a % 3] + (a > 2 ? 12 : 0))), t, soft ? .5 : .16, T.w, T.w == 'sine' ? .2 : T.w == 'triangle' ? .17 : .06, mus, { lp: 2200 });
  if (i == 0 || (T.dr && i == 4) || (T.dr > 1 && i % 2 == 0)) tone(mt(T.key - 12 + c[0] % 12), t, T.dr > 1 ? .2 : .8, T.dr > 1 ? 'sawtooth' : 'triangle', T.dr > 1 ? .22 : .34, mus, { lp: 500 });
  if (i == 0) for (const n of c) tone(mt(T.key + n), t, 60 / T.bpm * 4, 'sine', .07, mus, { a: .3 });
  const L = T.lead.length ? T.lead[(s + (s >> 6) % 2 * 0) % T.lead.length] : null; if (L != null && ((s >> 5) % 4) != 3) tone(mt(T.key + 12 + L), t, soft ? .7 : .28, T.dr > 1 ? 'square' : 'triangle', T.dr > 1 ? .1 : .22, mus, { lp: 3000, a: .015 });
  if (T.dr) { if (i == 0 || i == 5 && T.dr == 1 || T.dr > 1 && i == 4 - 0 * i) tone(110, t, .13, 'sine', .6, mus, { to: 42 }); if (i == 4 || T.dr > 1 && i == 4) noise(t, .12, T.dr > 1 ? .4 : .16, mus, 2200, 'bandpass'); if (T.dr > 1 || i % 2) noise(t, .03, T.dr > 1 ? .13 : .07, mus, 7000, 'highpass'); }
}

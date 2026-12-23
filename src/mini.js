// Minijuegos: bisturí, el clic del 307, la melodía y la mina
import { sfx } from './audio.js';
import { svg } from './data.js';
import * as st from './state.js';

const box = document.getElementById('mini');
let raf = 0, sid = 0; // sid evita que un minijuego cerrado dispare sus temporizadores en el siguiente
function open(title, sub, body, done) { sid++; box.innerHTML = `<div class="mh"><div><h2>${title}</h2><p id="msub">${sub}</p></div><button class="rb" id="mx" aria-label="Salir">${svg('equis')}</button></div><div class="mb">${body}</div>`; box.hidden = false; document.getElementById('mx').onclick = () => { sfx('back'); close(); done(null); }; }
function close() { sid++; box.hidden = true; box.innerHTML = ''; cancelAnimationFrame(raf); }
const sub = t => { const e = document.getElementById('msub'); if (e) e.textContent = t; };
const later = (f, ms) => { const s = sid; setTimeout(() => { if (s == sid) f(); }, ms); };
export const mini = { open: false };

// ---------- Cirugía ----------
export function surgery(o, done) {
  open(o.title, 'Sigue la línea con el dedo, de oreja a oreja.', '<canvas id="sc"></canvas><div class="meter"><i id="pm"></i><b id="pt">100 %</b></div>', done);
  const cv = document.getElementById('sc'), x = cv.getContext('2d'), W = 360, H = 430, dpr = Math.min(2, devicePixelRatio || 1); cv.width = W * dpr; cv.height = H * dpr;
  const hard = o.hard || 1, firm = st.has('anatomista') ? 1.35 : 1, N = 90, path = [], cut = []; for (let i = 0; i <= N; i++) { const a = Math.PI - i / N * Math.PI, w = Math.sin(i / N * Math.PI * (3 + hard * 2)) * (5 + hard * 3); path.push([180 + Math.cos(a) * (128 + w), 232 - Math.sin(a) * (150 + w)]); }
  let ph = 0, idx = 0, down = false, px = 0, py = 0, dev = 0, nd = 0, t = 0, last = performance.now(), beats = [], ring = 0, tries = 0, end = 0, bt = 0; const tol = 26 * firm; const pts = [];
  const prec = () => { const a = nd ? Math.max(0, 1 - dev / nd / (tol * 1.05)) : 1; const b = tries ? beats.reduce((s, v) => s + v, 0) / tries : a; return Math.round((tries ? a * .65 + b * .35 : a) * 100); };
  const pos = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) / r.width * W, (e.clientY - r.top) / r.height * H]; };
  const upd = () => { const p = prec(), m = document.getElementById('pm'); if (!m) return; m.style.width = p + '%'; m.style.background = p >= 85 ? '#5fd06a' : p >= 60 ? '#ffc545' : '#ff4a5a'; document.getElementById('pt').textContent = p + ' %'; };
  const mv = e => { if (!down || ph) return; [px, py] = pos(e); step(); };
  function step() { let best = -1, bd = 1e9; for (let i = idx; i < Math.min(N + 1, idx + 16); i++) { const d = Math.hypot(path[i][0] - px, path[i][1] - py); if (d < bd) { bd = d; best = i; } } if (bd < 48) { const adv = best - idx; if (adv > 0) { dev += Math.max(0, bd - 4) * adv; nd += adv; idx = best; cut.push([px, py]); if (Math.random() < .5) pts.push({ x: px, y: py, vx: (Math.random() - .5) * 60, vy: -40 * Math.random(), t: 0 }); } } if (idx >= N) { ph = 1; ring = 0; sub('Ahora el pulso: toca cuando el círculo encaje.'); sfx('done'); } upd(); }
  cv.onpointerdown = e => { e.preventDefault(); try { cv.setPointerCapture(e.pointerId); } catch { } [px, py] = pos(e); if (ph == 0) { down = true; step(); } else if (ph == 1) { const d = Math.abs(ring - 1); tries++; beats.push(Math.max(0, 1 - d * 2.1 / firm)); sfx('note', d < .16 ? 76 : 62); ring = 0; upd(); if (tries >= 3) fin(); } }; cv.onpointermove = mv; cv.onpointerup = cv.onpointercancel = () => down = false;
  function fin() { ph = 2; const p = prec(); sub(p >= 85 ? 'Cirugía impecable.' : p >= 60 ? 'Sale adelante.' : 'Por los pelos.'); sfx(p >= 60 ? 'fan' : 'err'); later(() => { close(); done(p); }, 1500); }
  function draw(n) {
    const dt = Math.max(0, Math.min(.05, (n - last) / 1000)); last = n; t += dt; bt += dt; if (ph < 2 && bt > 1.05) { bt = 0; sfx('beat'); } const hb = Math.exp(-bt * 5); if (ph == 1) { ring += dt * .8; if (ring > 1.55) { ring = 0; tries++; beats.push(0); upd(); if (tries >= 3) fin(); } }
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, W, H); const sk = o.skin || '#f3c6a0', dk = '#4a1420';
    x.fillStyle = '#1f8a86'; rr(14, 300, 332, 122, 26); x.fill(); x.fillStyle = '#2fb0a8'; rr(14, 286, 332, 118, 26); x.fill();
    x.lineWidth = 5; x.strokeStyle = dk; x.fillStyle = sk; for (const s of [-1, 1]) { x.beginPath(); x.ellipse(180 + s * 132, 236, 20, 28, 0, 0, 7); x.fill(); x.stroke(); }
    x.beginPath(); x.moveTo(52, 232); x.bezierCurveTo(48, 20, 312, 20, 308, 232); x.bezierCurveTo(306, 340, 236, 384, 180, 384); x.bezierCurveTo(124, 384, 54, 340, 52, 232); x.fill(); x.stroke();
    x.save(); x.clip(); x.fillStyle = 'rgba(255,255,255,.22)'; x.beginPath(); x.ellipse(130, 120, 60, 44, -.5, 0, 7); x.fill(); x.fillStyle = 'rgba(180,60,60,.18)'; for (const s of [-1, 1]) { x.beginPath(); x.arc(180 + s * 74, 304, 24, 0, 7); x.fill(); } x.restore();
    x.lineCap = 'round'; for (const s of [-1, 1]) { x.beginPath(); x.arc(180 + s * 52, 262, 17, .15 * Math.PI, .85 * Math.PI); x.stroke(); x.beginPath(); x.moveTo(180 + s * 34, 236); x.quadraticCurveTo(180 + s * 54, 226, 180 + s * 74, 238); x.stroke(); }
    x.beginPath(); x.arc(180, 292, 11, .1 * Math.PI, .9 * Math.PI); x.stroke(); x.beginPath(); x.arc(180, 316, 26, .2 * Math.PI, .8 * Math.PI); x.stroke();
    if (o.gem || ph == 2) { x.save(); x.globalAlpha = o.gem ? .55 + hb * .45 : 1; for (const s of o.gem ? [-1, 0, 1] : []) gem(180 + s * 44, 140 - (s ? 0 : 18), 13 + hb * 3); x.restore(); }
    x.setLineDash([3, 13]); x.lineWidth = 6; x.strokeStyle = '#8a4a54'; pathTo(path, idx, N); x.setLineDash([]);
    if (ph < 1) { const g = path[Math.min(N, idx)]; x.fillStyle = 'rgba(47,182,163,.35)'; x.beginPath(); x.arc(g[0], g[1], 20 + hb * 9, 0, 7); x.fill(); x.fillStyle = '#2fb6a3'; x.beginPath(); x.arc(g[0], g[1], 9, 0, 7); x.fill(); }
    if (cut.length > 1) { x.lineWidth = 10; x.strokeStyle = '#7d0a20'; pathTo(cut, 0, cut.length - 1); x.lineWidth = 6; x.strokeStyle = '#ff3355'; pathTo(cut, 0, cut.length - 1); if (ph == 2) { x.lineWidth = 3; x.strokeStyle = '#1c1822'; for (let i = 3; i < cut.length - 1; i += Math.max(3, cut.length / 16 | 0)) { const c = cut[i], a = Math.atan2(c[1] - 232, c[0] - 180); x.beginPath(); x.moveTo(c[0] - Math.cos(a) * 9, c[1] - Math.sin(a) * 9); x.lineTo(c[0] + Math.cos(a) * 9, c[1] + Math.sin(a) * 9); x.stroke(); } } }
    for (let i = pts.length - 1; i >= 0; i--) { const p = pts[i]; p.t += dt; p.vy += 260 * dt; p.x += p.vx * dt; p.y += p.vy * dt; if (p.t > .6) pts.splice(i, 1); x.fillStyle = '#ff5a76'; x.beginPath(); x.arc(p.x, p.y, Math.max(0, 3.5 * (1 - p.t / .6)), 0, 7); x.fill(); }
    if (ph == 1) { x.lineWidth = 7; x.strokeStyle = '#fff'; x.beginPath(); x.arc(180, 180, 56, 0, 7); x.stroke(); x.strokeStyle = Math.abs(ring - 1) < .16 ? '#5fd06a' : '#ff2e63'; x.beginPath(); x.arc(180, 180, Math.max(1, 56 * ring), 0, 7); x.stroke(); heart(180, 180, 17 + hb * 5); for (let i = 0; i < 3; i++) { x.fillStyle = i < tries ? (beats[i] > .6 ? '#5fd06a' : '#ff8a5a') : 'rgba(255,255,255,.6)'; x.beginPath(); x.arc(156 + i * 24, 262 - 8, 7, 0, 7); x.fill(); } }
    if (down && ph == 0) { x.save(); x.translate(px, py); x.rotate(.7); x.lineWidth = 3.5; x.strokeStyle = '#23343c'; x.fillStyle = '#eef4f6'; x.beginPath(); x.moveTo(0, 0); x.quadraticCurveTo(-12, -16, -7, -38); x.lineTo(7, -38); x.closePath(); x.fill(); x.stroke(); x.fillStyle = '#2fb6a3'; rr(-8, -118, 16, 80, 7); x.fill(); x.stroke(); x.restore(); }
    raf = requestAnimationFrame(draw);
  }
  const rr = (a, b, w, h, r) => { x.beginPath(); x.roundRect(a, b, w, h, r); }, pathTo = (p, a, b) => { x.beginPath(); for (let i = a; i <= b; i++) i == a ? x.moveTo(p[i][0], p[i][1]) : x.lineTo(p[i][0], p[i][1]); x.stroke(); };
  const heart = (a, b, s) => { x.fillStyle = '#ff2e63'; x.beginPath(); x.moveTo(a, b + s); x.bezierCurveTo(a - s * 2, b - s * .3, a - s, b - s * 1.4, a, b - s * .4); x.bezierCurveTo(a + s, b - s * 1.4, a + s * 2, b - s * .3, a, b + s); x.fill(); }, gem = (a, b, s) => { x.fillStyle = '#ff2450'; x.beginPath(); for (let i = 0; i < 6; i++) x.lineTo(a + Math.sin(i * Math.PI / 3) * s, b - Math.cos(i * Math.PI / 3) * s); x.fill(); };
  mini.auto = () => { for (let i = 0; i <= N; i++) { [px, py] = path[i]; step(); } tries = 3; beats = [1, 1, 1]; fin(); };
  raf = requestAnimationFrame(draw);
}

// ---------- El 307 ----------
export function clic(done) {
  let cells = ''; for (let r = 1; r <= 15; r++) for (let p = 1; p <= 3; p++) { const n = p * 100 + r; cells += `<button class="dr" data-n="${n}">${n}</button>`; }
  open('El 307', 'Toca un cajón para acercar el oído. Cuanto más fuerte el clic, más cerca.', `<div class="drs">${cells}</div><div class="ear"><div id="wave"></div><b id="et">Silencio…</b></div>`, done);
  let n = 0, cur = null; const me = sid, t = setInterval(() => { if (sid != me) return clearInterval(t); if (cur) { sfx('clic', cur); const w = document.getElementById('wave'); w.style.transition = 'none'; w.style.transform = `scale(${.15 + cur})`; w.style.opacity = 1; requestAnimationFrame(() => { w.style.transition = '.9s ease-out'; w.style.transform = 'scale(.1)'; w.style.opacity = .3; }); } }, 1000);
  const hit = b => { const v = +b.dataset.n, d = Math.hypot((v / 100 | 0) - 3, ((v % 100) - 7) * .55), s = Math.max(.06, 1 - d / 5); n++; cur = s; sfx('clic', s); box.querySelectorAll('.dr.on').forEach(e => e.classList.remove('on')); b.classList.add('on'); const c = s * s, mx = (p, q) => Math.round(p * c + q * (1 - c)); b.style.background = `rgb(${mx(255, 185)},${mx(46, 200)},${mx(99, 207)})`; document.getElementById('et').textContent = v == 307 ? '¡Clic! ¡Clic! Suena a hueco.' : s > .8 ? 'Muy cerca. Casi vibra.' : s > .55 ? 'Más fuerte.' : s > .3 ? 'Un clic lejano.' : 'Apenas se oye.'; if (v == 307) { clearInterval(t); b.classList.add('win'); sfx('boom'); later(() => { sfx('fan'); }, 500); later(() => { close(); done(100); }, 1700); } };
  box.querySelectorAll('.dr').forEach(b => b.onclick = () => hit(b)); mini.auto = () => hit(box.querySelector('[data-n="307"]'));
}

// ---------- Melodía / transferencia ----------
export function melody(o, done) {
  const C = ['#e8243f', '#ffc545', '#2fb6a3', '#6fa8ff', '#ff8fd0', '#9adf5a', '#c69aff'].slice(0, o.keys), notes = [60, 64, 67, 72, 74, 76, 79];
  open(o.title, 'Escucha…', `<div class="keys ${o.kind}">${C.map((c, i) => `<button class="key" data-i="${i}" style="--k:${c}"><i></i></button>`).join('')}</div><div class="dots" id="dots"></div>`, done);
  const seq = o.seq, K = [...box.querySelectorAll('.key')]; let len = o.start, at = 0, play = true; const flash = (i, ms = 300) => { K[i].classList.add('lit'); sfx('note', notes[i]); setTimeout(() => K[i]?.classList.remove('lit'), ms); };
  const dots = () => { const d = document.getElementById('dots'); if (d) d.innerHTML = seq.map((_, i) => `<i class="${i < at ? 'ok' : i < len ? 'cur' : ''}"></i>`).join(''); };
  function show() { play = true; at = 0; dots(); sub('Escucha…'); for (let i = 0; i < len; i++) later(() => flash(seq[i]), 600 + i * (o.gap || 480)); later(() => { play = false; sub('Ahora tú.'); }, 700 + len * (o.gap || 480)); }
  const press = i => { if (play) return; flash(i, 180); if (i != seq[at]) { play = true; sub('Casi. Otra vez desde el principio.'); later(() => sfx('err'), 120); later(show, 900); return; } at++; dots(); if (at == len) { play = true; if (len >= seq.length) { sub(o.win); later(() => sfx('fan'), 250); later(() => { close(); done(100); }, 1700); } else { len = Math.min(seq.length, len + o.add); sub('¡Bien!'); later(show, 800); } } };
  K.forEach((k, i) => k.onpointerdown = e => { e.preventDefault(); press(i); }); show(); mini.auto = () => { close(); done(100); };
}

// ---------- Mina ----------
export function mine(done) {
  const W = 6, H = 7, G = new Set(); while (G.size < 4) G.add(Math.random() * W * H | 0); let left = 4, n = 0;
  open('Taylor Creek', 'Pica la roca. El dolor de cabeza sube cuanto más cerca está el berilo.', `<div class="rocks">${Array.from({ length: W * H }, (_, i) => `<button class="rk" data-i="${i}" style="--r:${(i * 37) % 9 - 4}deg"></button>`).join('')}</div><div class="ear"><b id="et">Quedan 4 piedras</b></div>`, done);
  const near = i => Math.min(...[...G].map(g => Math.max(Math.abs(g % W - i % W), Math.abs((g / W | 0) - (i / W | 0))))); const B = [...box.querySelectorAll('.rk')];
  const hit = i => { const b = B[i]; if (b.classList.contains('op') || !left) return; b.classList.add('op'); n++; if (G.has(i)) { G.delete(i); left--; b.classList.add('gm'); b.innerHTML = svg('gema'); sfx('berilo'); document.getElementById('et').textContent = left ? `Quedan ${left} piedra${left > 1 ? 's' : ''}` : 'Cuarenta y cuatro, contando las de José.'; if (!left) { later(() => sfx('fan'), 300); later(() => { close(); done(100); }, 1700); } else B.forEach((q, j) => { if (q.classList.contains('op') && !q.classList.contains('gm')) mark(q, near(j)); }); } else { sfx('hit'); mark(b, near(i)); } };
  const mark = (b, d) => { b.textContent = d == 1 ? '¡Au!' : d; b.style.background = ['', '#ff2e63', '#ff8a5a', '#ffc98a', '#f3e0c0', '#f3e0c0', '#f3e0c0'][d]; }; B.forEach((b, i) => b.onclick = () => hit(i)); mini.auto = () => [...G].forEach(hit);
}

// Arranque y flujo: capítulos, cinemáticas, batallas y minijuegos
import { CH, RI, ERAS, svg } from './data.js';
import * as st from './state.js';
import { resize, canvas, quality, view } from './engine.js';
import { Village } from './village.js';
import { Battle } from './battle.js';
import { Cine, SCENES, NEED } from './cine.js';
import { UI, hyd, bImg, pImg } from './ui.js';
import { Duel, heroLook } from './duelo.js';
import { roster, HERO, MV, ITEM, hero, need, xp, xpTeam, team, giveItem, stats } from './heroes.js';
import { NODE, rivDone, tribute, won } from './mundo.js';
import { preload, loads, bname } from './models.js';
import * as M from './mini.js';
import * as au from './audio.js';

const $ = id => document.getElementById(id); resize(); const S0 = st.load(), ui = new UI(), V = new Village(ui); ui.V = V;
let mode = 'load', D = null, B = null, C = null, queue = false; const setMode = m => { mode = m; ui.mode(m); };
const dark = (o, d = .35) => new Promise(r => { const f = $('flash'); f.style.transition = `opacity ${d}s`; f.style.background = '#14060c'; f.style.opacity = o; setTimeout(r, d * 1000); });

const app = ui.app = {
  async cine(k) { if (C) return; ui.close(); if (V.place) V.endPlace(false); const back = mode; await dark(1); await Promise.race([preload(NEED[k] || []), new Promise(r => setTimeout(r, 12000))]); C = new Cine(); setMode('cine'); $('skip').hidden = k == 'gift'; dark(0, .8); await SCENES[k](C); C.end(); C = null; $('sub').className = ''; $('big').className = ''; $('gift').hidden = $('dedica').hidden = true; st.S.seen[k] = 1; setMode(back == 'title' ? 'title' : 'village'); ui.tune(); dark(0, .7); },
  mini(k, o, cb) { ui.close(); setMode('mini'); const done = v => { M.mini.auto = null; setMode('village'); cb(v); st.save(); app.check(); }; k == 'surgery' ? M.surgery(o, done) : k == 'clic' ? M.clic(done) : k == 'mine' ? M.mine(done) : M.melody(o, done); },
  story(id) { const ok = v => { if (v != null) { st.ev('mini', id); if (id == 'mina') st.gain('berilo', 10); } }; ({
    piano: () => app.mini('melody', { title: 'La pianista', kind: 'pno', keys: 4, start: 2, add: 1, seq: [0, 2, 1, 3, 2], win: 'Qué bien se lo debió pasar tocando el piano.' }, ok), clic: () => app.mini('clic', {}, ok),
    uber: () => app.mini('melody', { title: 'Übermitteln', kind: 'son', keys: 7, start: 3, add: 2, gap: 420, seq: [3, 0, 5, 1, 6, 2, 4], win: 'Transferencia completada: 100 %' }, ok), mont: () => app.mini('surgery', { title: 'El primer cirujano: Mont', hard: 1.6 }, v => ok(v != null && v < 50 ? (ui.toast('Mont merece otro intento'), null) : v)),
    mina: () => app.mini('mine', {}, ok), final: () => app.mini('surgery', { title: 'Ante el espejo', hard: 1.8, gem: 1 }, v => ok(v != null && v < 50 ? (ui.toast('Laura no te deja rendirte'), null) : v)) })[id](); },
  zoom(k) { const W = mode == 'battle' ? B : V, a = W.stage.dist; W.zoom(k); const b = W.stage.dist; W.stage.dist = a; W.stage.fly(W.stage.tx, W.stage.tz, b, .28); au.sfx('tap'); },
  // experiencia: una fracción del nivel de cada uno
  xpAll(f) { const U = team().map((k, i) => xp(k, need(hero(k).l) * f * (i ? .9 : 1))); app.lv(U); return U; },
  lv(U) { const L = U.filter(u => u.up.length); if (!L.length) return; au.sfx('level'); const l = L[0]; setTimeout(() => ui.toast(L.map(u => `${HERO[u.k].n} sube a nivel ${hero(u.k).l}${u.learn.length ? ` y aprende ${MV[u.learn[0]].n}` : ''}`).join('. ')), 600); },
  xpH(U) { return `<div class="xps">${U.map(u => `<div><img ${pImg(heroLook(u.k))} alt=""><b>Nv ${hero(u.k).l}${u.up.length ? ' ▲' : ''}</b><i class="xb"><u style="width:${hero(u.k).x / need(hero(u.k).l) * 100}%"></u></i>${u.learn.length ? `<small>Aprende ${MV[u.learn[0]].n}</small>` : ''}</div>`).join('')}</div>`; },
  async duel(id, def) {
    const F = def.boss || def.foes, env = def.env || def.r || 1; await dark(1); D = new Duel(F, env, w => app.duelEnd(id, def, F, w), { n: def.n }); setMode('duel'); au.music('duelo'); dark(0, .5);
  },
  async duelEnd(id, def, F, w) {
    const S = st.S, again = S.won[id], lost = F.reduce((a, f) => a + need(f.l), 0), U = team().map((k, i) => xp(k, lost * (w ? again ? .35 : .8 : .16) * (i ? .9 : 1))), k = w ? again ? .35 : 1 : .06, rw = { sangre: st.gain('sangre', def.loot[0] * k | 0), chips: st.gain('chips', def.loot[1] * k | 0), berilo: w ? st.gain('berilo', again ? 1 : def.loot[2]) : 0 }; if (w) st.ev('duelo'); const it = w && def.item && giveItem(def.item) ? def.item : 0; if (U.some(u => u.up.length)) au.sfx('level');
    if (w && id != 'reta') { S.won[id] = 1; if (S.half) delete S.half[id]; st.ev('nodo', id); } st.save();
    await ui.card({ cls: 'rw', top: `<div class="ic">${svg(w ? 'trofeo' : 'reloj')}</div>`, h: w ? '¡Duelo ganado!' : 'Has perdido el duelo', p: w ? '' : 'Entrena al equipo, reparte los puntos de Brand o cambia de compañeros. Y mira los tipos.', x: app.xpH(U) + `<div class="lt">${Object.keys(rw).filter(k => rw[k]).map(k => `<span>${svg(RI[k])}<b>+${rw[k]}</b></span>`).join('')}</div>` + (it ? `<p class="itm">${svg('regalo')}<span><b>${ITEM[it].n}</b><small>${ITEM[it].d}</small></span></p>` : ''), bc: 'green' }); await dark(1); D.free(); D = null; setMode('village'); ui.tune(); dark(0, .5); app.check();
  },
  reward(h, p, rw, ic = 'gema') { const L = Object.keys(rw).filter(k => rw[k] > 0); st.save(); return ui.card({ cls: 'rw', top: `<div class="ic">${svg(ic)}</div>`, h, p, x: `<div class="lt">${L.map(k => `<span>${svg(RI[k])}<b>+${Math.floor(rw[k])}</b></span>`).join('')}</div>`, bc: 'green' }).then(() => app.check()); },
  async battle(id, def, army) { await dark(1); ui.unit = null; B = new Battle(def, army, ui, (s, p) => app.fight(id, def, s, p)); setMode('battle'); ui.battleBar(B); $('bname').textContent = def.n; au.music('batalla'); dark(0, .6); if (!st.S.seen.asalto) { st.S.seen.asalto = 1; setTimeout(() => ui.toast('Despliega fuera de las murallas. Luego toca un edificio y tus héroes irán a por él.'), 900); } },
  async fight(id, def, stars, pct) {
    const S = st.S, again = S.won[id], k = (stars ? .6 + stars * .2 : pct / 250) * (st.has('marinero') ? 1.3 : 1) * (1 + .05 * st.lvl('muelle') + team().reduce((a, h) => a + stats(h).bot, 0)) * (again ? .35 : 1), L = Math.max(2, def.lv * 3.6 - 1), U = team().map((h, i) => xp(h, need(L) * (stars ? (again ? .25 : def.riv ? .38 : .6) * (.7 + stars * .15) : .08) * (i ? .9 : 1))), boss = stars && def.boss && !again, rw = { sangre: st.gain('sangre', def.loot[0] * k | 0), chips: st.gain('chips', def.loot[1] * k | 0), berilo: stars ? st.gain('berilo', again ? 1 : def.loot[2]) : 0 }; if (stars) { st.ev('saqueo'); if (def.riv) rivDone(id); else if (boss) (S.half ||= {})[id] = 1; else { S.won[id] = 1; if (def.item) giveItem(def.item); st.ev('nodo', id); } } else (st.S.lost ||= {})[def.n] = (st.S.lost?.[def.n] || 0) + 1;
    await ui.card({ cls: 'rw', top: `<div class="ss">${[0, 1, 2].map(i => svg('estrella', `class="${stars > i ? '' : 'no'}" style="--i:${i}"`)).join('')}</div>`, h: stars ? '¡Victoria!' : 'Esta vez no', p: stars ? boss ? `Las defensas han caído. ${def.boss[def.boss.length - 1].n} te espera dentro.` : `Has derribado el ${pct} %.` : `Llegaste al ${pct} %. Sube de nivel al equipo, lleva más tropa y vuelve.`, x: app.xpH(U) + `<div class="lt">${Object.keys(rw).filter(k => rw[k]).map(k => `<span>${svg(RI[k])}<b>+${rw[k]}</b></span>`).join('')}</div>`, bc: 'green', b: boss ? 'Entrar' : 'Continuar' }); await dark(1); B.free(); B = null; setMode('village'); st.save(); if (boss) return app.duel(id, def); ui.tune(); dark(0, .5); app.check(); },
  async eraUp(l) { queue = true; ui.close(); au.sfx('fan'); V.stage.shake = .8; const q = st.S.b[0]; V.stage.fly(q.x + 2, q.z + 2, 30); await new Promise(r => setTimeout(r, 1300)); await dark(1, .5); V.make(); ui.tune(); V.stage.tx = 1; V.stage.tz = 1; V.stage.dist = 80; V.stage.fly(.5, 0, 50, 2.6); dark(0, 1); au.sfx('horn'); await ui.card({ cls: 'era', top: `<img ${bImg('quirofano', l)} alt="">`, h: ERAS[l].n, p: `${ERAS[l].y}. ${ERAS[l].d}<br>Tu Quirófano es de nivel ${l}: hay más niveles, más edificios y mejores equipos.`, b: 'Entrar' }); queue = false; app.check(); },
  async check(force) { // ¿capítulo completado?
    if (queue || mode != 'village' || st.S.end) return; const c = CH[st.S.ch]; if (!st.S.card) { queue = true; if (c.cine && !st.S.seen[c.cine]) await app.cine(c.cine); V.syncPeople(); roster().forEach(hero); st.S.card = 1; await ui.chapter(); st.save(); queue = false; return; }
    const G = st.goals(); if (G.some(g => !g.ok) || document.querySelector('#card.in')) return; queue = true; au.sfx('fan'); ui.close(); V.stage.fx.burst(V.stage.tx, 4, V.stage.tz, 90, [0xff2e63, 0xffd05a, 0x7df0dc, 0xffffff], { k: 7, up: 5, s: .16, d: 1.6 });
    const n = st.S.ch, b = 60 * n ** 1.45 + 60 | 0, U = team().map((k, i) => xp(k, Math.max(need(hero(k).l) * .55, need(n * 1.1) * .5))), rw = { sangre: st.gain('sangre', b), chips: st.gain('chips', b), berilo: st.gain('berilo', 3) }; await ui.card({ cls: 'rw', top: `<div class="ic">${svg('libro')}</div>`, h: 'Capítulo completado', p: c.n, x: app.xpH(U) + `<div class="lt">${Object.keys(rw).map(k => `<span>${svg(RI[k])}<b>+${Math.floor(rw[k])}</b></span>`).join('')}</div>`, bc: 'green' });
    if (c.cineOut) await app.cine(c.cineOut); st.S.g = {}; if (n == 30) { st.S.end = 1; V.make(); st.save(); queue = false; await ui.card({ cls: 'era', top: `<div class="ic">${svg('gema')}</div>`, h: 'Fin de la primera parte', p: 'La aldea sigue abierta: hay aldeas que saquear sin límite, visitantes de todo el mundo y dos vecinos nuevos que Naomi ya había imaginado.', b: 'Volver a la aldea' }); return; } st.S.ch++; st.S.card = 0; V.syncPeople(); st.save(); queue = false; app.check();
  },
};

// ---- gestos ----
const P = new Map(); let moved = 0, drag = false, hold = 0, pin = 0;
canvas.addEventListener('pointerdown', e => { au.unlock(); if (mode == 'cine') return C?.tapped(); if (mode == 'duel') return D?.tap(); P.set(e.pointerId, { x: e.clientX, y: e.clientY }); if (P.size == 1) { moved = 0; hold = 0; drag = mode == 'village' && V.dragStart(e.clientX, e.clientY); } else { drag = false; moved = 99; const [a, b] = [...P.values()]; pin = Math.hypot(a.x - b.x, a.y - b.y); } });
addEventListener('pointermove', e => { const p = P.get(e.pointerId); if (!p) return; const dx = e.clientX - p.x, dy = e.clientY - p.y; const W = mode == 'battle' ? B : V; if (P.size == 1) { moved += Math.hypot(dx, dy); p.x = e.clientX; p.y = e.clientY; if (drag) V.drag(p.x, p.y); else if (moved > 9 && !(hold > .3 && mode == 'battle')) W?.pan(dx, dy); } else { p.x = e.clientX; p.y = e.clientY; const [a, b] = [...P.values()], d = Math.hypot(a.x - b.x, a.y - b.y); W?.zoom(pin / d); W?.pan(dx / 2, dy / 2); pin = d; } });
const up = e => { const p = P.get(e.pointerId); if (!p) return; P.delete(e.pointerId); if (e.type == 'pointerup' && moved <= 9 && !P.size && !(hold > .3 && mode == 'battle')) { if (mode == 'village') V.tap(e.clientX, e.clientY); else if (mode == 'battle') B.tap(e.clientX, e.clientY); } drag = false; };
addEventListener('pointerup', up); addEventListener('pointercancel', up); canvas.addEventListener('wheel', e => { e.preventDefault(); (mode == 'battle' ? B : V)?.zoom(1 + e.deltaY * .001); }, { passive: false });
document.addEventListener('gesturestart', e => e.preventDefault()); document.addEventListener('dblclick', e => e.preventDefault());
$('skip').onclick = () => { if (C) { C.skip = true; C.giftOpen?.(); } }; $('gopen').onclick = () => { au.unlock(); C?.giftOpen?.(); }; $('dclose').onclick = () => { au.sfx('tap'); C?.close?.(); }; $('bquit').onclick = () => { if (B && !B.over) B.left = 0, B.started = true; };

// ---- bucle ----
let last = performance.now(), slow = 0, auto = 0, frames = 0, cool = 0;
export function step(dt) {
  st.S.clk += dt; if (mode == 'load') return; if (mode == 'duel') D?.tick(dt); else if (mode == 'battle' && B) { if (P.size == 1 && moved <= 9) { hold += dt; if (hold > .3 && (cool -= dt) < 0) { cool = .13; const p = [...P.values()][0]; B.tap(p.x, p.y); } } B?.tick(dt); } else if (mode == 'cine') C?.tick(dt); else if (mode != 'mini') { V.tick(dt); if (mode == 'title') { V.stage.tx = .5 + Math.sin(V.t * .1) * 2; V.stage.tz = Math.cos(V.t * .13) * 2; } }
  if ((auto += dt) > 1) { auto = 0; const t = tribute() / 60; if (t) { st.gain('sangre', t); st.gain('chips', t); } app.check(); if (++frames % 6 == 0) st.save(); }
}
function render() { if (mode == 'load') return; if (mode == 'duel' && D) return D.render(); if (mode == 'battle' && B) B.render(); else if (mode == 'cine' && C?.stage) C.render(); else if (mode != 'mini') V.render(); ui.hud(); if (mode == 'village') ui.works(V); }
function loop(n) { const raw = (n - last) / 1000; last = n; const dt = Math.max(0, Math.min(.05, raw)); if (raw > .036 && raw < .3) { if (++slow > 80) { slow = 0; quality(true); } } else slow = Math.max(0, slow - .5); step(dt); render(); if (!window.__stop) requestAnimationFrame(loop); }
addEventListener('visibilitychange', () => { if (document.hidden) st.save(); else last = performance.now(); }); addEventListener('pagehide', () => st.save()); window.claude?.hot?.snapshot?.(() => ({ S: st.S }));
if ('serviceWorker' in navigator && location.hostname.endsWith('github.io')) navigator.serviceWorker.register('sw.js').catch(() => { });

// ---- portada ----
au.setOn(!!st.S.snd); ui.mute(); $('play').textContent = st.S.ch > 1 || st.S.card ? 'Continuar' : 'Jugar';
$('dpulse').addEventListener('pointerdown', () => D?.tap());
{ // los modelos imprescindibles antes de enseñar nada; el resto llega mientras juegas
  const L = [...new Set([...st.S.b.map(b => bname(b.t, b.l)), ...(st.S.gift ? [] : ['p_navidad', 'p_regalo', 'p_tapa', 'p_gema'])])], P = preload(L), iv = setInterval(() => { $('lb').style.width = Math.round(loads.ok / Math.max(1, loads.n) * 100) + '%'; }, 80); await P; const t0 = performance.now(); while (loads.ok < loads.n && performance.now() - t0 < 9000) await new Promise(r => setTimeout(r, 80)); clearInterval(iv); setMode('title'); $('load').hidden = true; window.__ready = 1;
}
$('play').onclick = async () => { au.unlock(); au.sfx('tap'); $('title').className = 'out'; V.stage.fly(.5, 0, 46, 1.2); ui.tune(); setMode('village'); setTimeout(() => app.check(), 700); };
window.__g = { st, ui, V, app, step, render, M, get mode() { return mode; }, get B() { return B; }, get C() { return C; }, get D() { return D; }, get queue() { return queue; } };
requestAnimationFrame(loop); if (!st.S.gift) { st.S.gift = 1; $('title').style.visibility = 'hidden'; app.cine('gift').then(() => { $('title').style.visibility = ''; $('title').classList.add('fresh'); st.save(); }); }

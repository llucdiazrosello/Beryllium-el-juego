// La aldea: construir, recoger, y la vida de sus vecinos
import * as T from '../vendor/three.module.min.js';
import { BLD, CHARS, RI, svgURI, eraOf } from './data.js';
import { building, scaffold, person, pose, simple, cloud, MAT } from './models.js';
import { Stage, view } from './engine.js';
import * as st from './state.js';
import { sfx } from './audio.js';

export const HALF = 12;
const tex = {}, sprTex = k => tex[k] ||= (() => { const t = new T.TextureLoader().load(svgURI(k)); t.colorSpace = T.SRGBColorSpace; return t; })();
const bubTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#4a1420'; x.beginPath(); x.arc(64, 58, 56, 0, 7); x.fill(); x.beginPath(); x.moveTo(44, 100); x.lineTo(64, 127); x.lineTo(84, 100); x.fill(); x.fillStyle = '#fff4e2'; x.beginPath(); x.arc(64, 58, 48, 0, 7); x.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();

export class Village {
  constructor(ui) { this.ui = ui; this.t = 0; this.ents = new Map(); this.ppl = new Map(); this.make(); }
  make() {
    const old = this.stage; this.stage?.free(); this.era = st.era(); this.stage = new Stage(this.era, HALF);
    if (old) Object.assign(this.stage, { tx: old.tx, tz: old.tz, dist: old.dist }); else { this.stage.tx = .5; this.stage.tz = 0; }
    this.ents.clear(); this.ppl.clear(); this.clouds = []; this.nextCloud = 40; this.sel = null; this.place = null;
    const g = new T.RingGeometry(.94, 1.06, 4, 1); g.rotateZ(Math.PI / 4); g.rotateX(-Math.PI / 2); this.ring = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9 })); this.ring.visible = false; this.stage.scene.add(this.ring);
    this.tile = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x5fe08a, transparent: true, opacity: .55, depthWrite: false })); this.tile.visible = false; this.stage.scene.add(this.tile);
    for (const b of st.S.b) this.sync(b); this.syncPeople();
  }
  size(b) { return BLD[b.t].s; }
  sync(b, pop) {
    let e = this.ents.get(b.i); if (e) this.stage.scene.remove(e.g); else e = { b, bump: 0 };
    e.g = new T.Group(); e.m = b.e && b.n ? scaffold(this.size(b)) : building(b.t, b.l); e.g.add(e.m); if (b.e && !b.n) { const s = scaffold(this.size(b)); s.scale.set(1.02, .8, 1.02); s.children[0].castShadow = false; e.g.add(s); }
    const s = this.size(b); e.g.position.set(b.x + s / 2, 0, b.z + s / 2); this.stage.scene.add(e.g); if (pop) e.bump = 1;
    e.g.updateMatrixWorld(true); e.box = new T.Box3().setFromObject(e.m); e.h = Math.min(4.2, e.box.max.y); e.box.max.y = Math.min(e.box.max.y, 3); e.bub = null; this.ents.set(b.i, e); this.grid = null; return e;
  }
  bubble(e, icon) { // globo de recogida
    if (e.bic == icon) return; if (e.bub) { e.g.remove(e.bub); e.bub = null; } e.bic = icon; if (!icon) return;
    const G = new T.Group(); for (const [t, s, y] of [[bubTex, 1.5, 0], [sprTex(icon), .92, .07]]) { const p = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true, fog: false })); p.scale.setScalar(s); p.position.y = y; p.renderOrder = 10; G.add(p); } G.position.y = e.h + .55; e.bub = G; e.g.add(G);
  }
  occ() { if (this.grid) return this.grid; const g = this.grid = new Uint8Array(HALF * HALF * 4); for (const b of st.S.b) { const s = this.size(b); for (let x = 0; x < s; x++) for (let z = 0; z < s; z++) g[(b.z + z + HALF) * HALF * 2 + b.x + x + HALF] = b.i; } return g; }
  fits(x, z, s, id = 0) { const N = HALF * 2, g = this.occ(); for (let i = 0; i < s; i++) for (let j = 0; j < s; j++) { const a = x + i + HALF, b = z + j + HALF; if (a < 0 || b < 0 || a >= N || b >= N) return false; const o = g[b * N + a]; if (o && o != id) return false; } return true; }
  spot(s) { // primer hueco libre cerca del centro, dejando paso
    let best = null, bd = 1e9; for (let x = -HALF; x <= HALF - s; x++) for (let z = -HALF; z <= HALF - s; z++) { const cx = x + s / 2 - .5, cz = z + s / 2 + .5, d = Math.hypot(cx, cz) + (Math.abs(cx - .5) < 2.2 && cz > 1 ? 3 : 0); if (d < bd && this.fits(x, z, s) && this.fits(Math.max(-HALF, x - 1), Math.max(-HALF, z - 1), Math.min(s + 2, HALF - Math.max(-HALF, x - 1), HALF - Math.max(-HALF, z - 1)))) { bd = d; best = { x, z }; } } if (best) return best;
    for (let x = -HALF; x <= HALF - s; x++) for (let z = -HALF; z <= HALF - s; z++) if (this.fits(x, z, s)) return { x, z }; return null;
  }
  // colocar / mover
  startPlace(t, id) {
    this.select(null); const s = BLD[t].s, b = id && st.S.b.find(b => b.i == id), p = b ? { x: b.x, z: b.z } : this.spot(s); if (!p) return false;
    const m = b ? this.ents.get(id).g : building(t, 1); if (!b) this.stage.scene.add(m); this.place = { t, s, ...p, m, id, own: !b, ox: b?.x, oz: b?.z }; this.tile.visible = true; this.stage.fly(p.x + s / 2, p.z + s / 2, Math.min(this.stage.dist, 38)); this.upPlace(); return true;
  }
  upPlace() { const p = this.place; p.ok = this.fits(p.x, p.z, p.s, p.id || -1); p.m.position.set(p.x + p.s / 2, .12, p.z + p.s / 2); this.tile.position.set(p.x + p.s / 2, .04, p.z + p.s / 2); this.tile.scale.setScalar(p.s); this.tile.material.color.set(p.ok ? 0x5fe08a : 0xff4a5a); this.ui.placeBar(p); }
  endPlace(ok) {
    const p = this.place; if (!p) return; if (ok && !p.ok) { sfx('err'); return; } this.place = null; this.tile.visible = false; if (p.own) this.stage.scene.remove(p.m);
    if (p.id) { const b = st.S.b.find(b => b.i == p.id); if (ok) { b.x = p.x; b.z = p.z; sfx('build'); } this.sync(b, ok); }
    else if (ok) { const l = 1, c = st.cost(p.t, l); if (!st.pay(c)) { sfx('err'); return; } const b = { i: st.S.nid++, t: p.t, x: p.x, z: p.z, l: 1, s: 0, n: 1, e: st.S.clk + st.btime(p.t, 1), d: st.btime(p.t, 1) }; st.S.b.push(b); this.sync(b, 1); sfx('build'); this.dust(b); }
    this.ui.placeBar(null); st.save();
  }
  dust(b, c = [0xf2e6cc, 0xd9c7a2]) { const s = this.size(b), x = b.x + s / 2, z = b.z + s / 2; for (let i = 0; i < 26; i++) { const a = i / 26 * 6.28; this.stage.fx.add({ x: x + Math.cos(a) * s * .5, y: .2, z: z + Math.sin(a) * s * .5, vx: Math.cos(a) * 2.2, vy: 1 + Math.random(), vz: Math.sin(a) * 2.2, g: 2, c: c[i % c.length], s: .24, d: .7, drag: 3 }); } }
  upgrade(b) { const l = b.l + 1, c = st.cost(b.t, l); if (st.busy() >= st.BUILDERS || !st.pay(c)) return false; b.d = st.btime(b.t, l); b.e = st.S.clk + b.d; this.sync(b, 1); sfx('build'); this.dust(b); st.save(); return true; }
  finish(b) {
    delete b.e; const was = b.n; if (b.n) delete b.n; else b.l++; this.sync(b, 1); this.dust(b, [0xffd05a, 0xff5c7e, 0xffffff]); const s = this.size(b); this.stage.fx.burst(b.x + s / 2, 2, b.z + s / 2, 30, [0xffd05a, 0xff2e63, 0x7df0dc], { k: 4, up: 4 }); sfx('done');
    if (was) st.ev('build', b.t); if (b.t == 'quirofano') this.ui.eraUp(b.l); else this.ui.toast(was ? `${BLD[b.t].n}: ¡listo!` : `${BLD[b.t].n} sube a nivel ${b.l}`); st.save();
  }
  collect(b) {
    const r = BLD[b.t].prod, n = Math.floor(b.s); if (!r || n < 1) return 0; const g = st.gain(r, n); if (!g) { this.ui.toast('No cabe más. Construye o sube la Planta −2.'); sfx('err'); return 0; }
    b.s -= g; const e = this.ents.get(b.i); e.bump = .6; const p = this.stage.screen(e.g.position.x, e.h + .6, e.g.position.z); this.ui.fly(r, p.x, p.y, g); sfx(r); st.ev('collect', r, g); return g;
  }
  collectAll(r) { let n = 0; for (const b of st.S.b) if (!b.n && BLD[b.t].prod == r && b.s >= 1) n += this.collect(b); return n; }

  select(b) { this.sel = b; this.ring.visible = !!b; if (b) { const s = this.size(b); this.ring.position.set(b.x + s / 2, .06, b.z + s / 2); this.ring.scale.setScalar(s / 1.42); this.ents.get(b.i).bump = .5; } }

  // ---- gestos ----
  tap(px, py) {
    if (this.place) { const g = this.stage.ground(px, py), p = this.place; p.x = Math.round(g.x - p.s / 2); p.z = Math.round(g.z - p.s / 2); this.upPlace(); return; }
    for (const c of this.clouds) { const s = this.stage.screen(c.x, 3.4, c.z); if (Math.hypot(s.x - px, s.y - py) < 58) return this.pop(c); }
    for (const e of this.ents.values()) if (e.bub) { const p = e.g.position, s = this.stage.screen(p.x, e.h + .6, p.z); if (Math.hypot(s.x - px, s.y - py) < 30) return e.b.t == 'quirofano' ? this.ui.operate() : this.collect(e.b); }
    let bp = null, bd = 30; for (const [k, p] of this.ppl) { const s = this.stage.screen(p.g.position.x, .6 * p.g.userData.sc, p.g.position.z), d = Math.hypot(s.x - px, s.y - py); if (d < bd) { bd = d; bp = k; } }
    if (bp) { sfx('tap'); this.ui.person(bp); return; }
    const ray = this.stage.rayAt(px, py), v = new T.Vector3(); let be = null, dd = 1e9; for (const e of this.ents.values()) { if (ray.intersectBox(e.box, v)) { const d = v.distanceTo(ray.origin); if (d < dd) { dd = d; be = e; } } }
    if (be) { const b = be.b; if (BLD[b.t].prod && !b.n && b.s >= 1 && be.bub) this.collect(b); sfx('tap'); this.select(b); this.ui.building(b); } else { this.select(null); this.ui.close(); }
  }
  dragStart(px, py) { if (!this.place) return false; const g = this.stage.ground(px, py), p = this.place; if (g.x > p.x - 1 && g.z > p.z - 1 && g.x < p.x + p.s + 1.5 && g.z < p.z + p.s + 1.5) { this.off = { x: g.x - p.x, z: g.z - p.z }; return true; } return false; }
  drag(px, py) { const g = this.stage.ground(px, py), p = this.place, x = Math.max(-HALF, Math.min(HALF - p.s, Math.round(g.x - this.off.x))), z = Math.max(-HALF, Math.min(HALF - p.s, Math.round(g.z - this.off.z))); if (x != p.x || z != p.z) { p.x = x; p.z = z; this.upPlace(); } }

  // ---- nubes bajas ----
  pop(c) { this.clouds.splice(this.clouds.indexOf(c), 1); this.stage.scene.remove(c.g); this.stage.fx.burst(c.x, 3.3, c.z, 40, [0xcfd8ea, 0x9aa6c4, 0xffffff], { k: 4, g: 2, s: .24, drag: 2 }); sfx('cloud'); const n = 40 * st.q() ** 1.5 | 0; const p = this.stage.screen(c.x, 3.3, c.z); this.ui.fly('sangre', p.x - 14, p.y, st.gain('sangre', n)); this.ui.fly('chips', p.x + 14, p.y, st.gain('chips', n)); if (Math.random() < .3) { st.S.res.berilo++; this.ui.fly('berilo', p.x, p.y - 20, 1); } this.ui.toast('¡Ahí os quedáis, nubes!'); }

  // ---- vecinos ----
  syncPeople() {
    const want = new Set(st.people()); if (st.S.end) { want.add('ela'); want.add('luke'); want.add('naomi'); }
    for (const [k, p] of this.ppl) if (!want.has(k)) { this.stage.scene.remove(p.g); this.ppl.delete(k); }
    for (const k of want) if (!this.ppl.has(k)) { const look = k == 'brand' ? (st.S.ch <= 6 ? 'brandkid' : st.S.end ? 'brandr' : 'brand') : CHARS[k]?.look || k, g = person(look); const s = this.walkable(); g.position.set(s.x + .5, 0, s.z + .5); this.stage.scene.add(g); this.ppl.set(k, { g, k, look, path: [], wait: Math.random() * 3, a: 'idle' }); }
    const br = this.ppl.get('brand'); if (br && br.look == 'brandkid' && st.S.ch > 6) { this.stage.scene.remove(br.g); this.ppl.delete('brand'); this.syncPeople(); }
  }
  walkable() { const g = this.occ(), N = HALF * 2; for (let i = 0; i < 90; i++) { const x = (Math.random() * 14 - 7) | 0, z = (Math.random() * 14 - 6) | 0; if (!g[(z + HALF) * N + x + HALF]) return { x, z }; } return { x: 0, z: 6 }; }
  route(p, tx, tz) { // búsqueda en anchura por la cuadrícula
    const N = HALF * 2, g = this.occ(), sx = Math.floor(p.x) + HALF, sz = Math.floor(p.z) + HALF, a = sz * N + sx, b = (tz + HALF) * N + tx + HALF; if (a == b || a < 0 || a >= N * N) return []; const from = new Int16Array(N * N).fill(-1), Q = [a]; from[a] = a;
    for (let h = 0; h < Q.length; h++) { const c = Q[h]; if (c == b) break; const cx = c % N, cz = c / N | 0; for (const [dx, dz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const x = cx + dx, z = cz + dz; if (x < 0 || z < 0 || x >= N || z >= N) continue; const i = z * N + x; if (from[i] >= 0 || (g[i] && i != b)) continue; from[i] = c; Q.push(i); } }
    if (from[b] < 0) return []; const o = []; for (let c = b; c != a; c = from[c]) o.push({ x: c % N - HALF + .5, z: (c / N | 0) - HALF + .5 }); return o.reverse();
  }
  door(t) { const L = st.bs(t); if (!L.length) return null; const b = L[Math.random() * L.length | 0], s = this.size(b), g = this.occ(), N = HALF * 2; for (const [x, z] of [[b.x + (s >> 1), b.z + s], [b.x + s, b.z + (s >> 1)], [b.x - 1, b.z + 1], [b.x + 1, b.z - 1]]) if (x >= -HALF && z >= -HALF && x < HALF && z < HALF && !g[(z + HALF) * N + x + HALF]) return { x, z, b }; return null; }
  think(p) {
    const n = st.need(p.k), job = st.S.job[p.k], low = ['comida', 'descanso', 'alegria'].sort((a, b) => n[a] - n[b])[0], pl = { comida: ['pinky'], descanso: ['resi'], alegria: ['parque', 'musica', 'imagine'] };
    let d = null, a = 'idle'; p.fill = null; p.tgt = null;
    if (n[low] < (job ? 42 : 62)) { const o = pl[low].filter(t => st.bs(t).length); if (o.length) { d = this.door(o[Math.random() * o.length | 0]); if (d) { p.fill = low; a = low == 'descanso' ? 'sit' : low == 'comida' ? 'talk' : 'cheer'; } } }
    if (!d && job) { d = this.door(job == 'sangre' ? 'banco' : 'taller'); a = 'work'; } if (!d && Math.random() < .35) { d = this.door(['quirofano', 'biblio', 'z4', 'muelle', 'parque'][Math.random() * 5 | 0]); a = 'talk'; } if (!d) d = this.walkable();
    p.path = this.route(p.g.position, d.x, d.z); p.act = a; p.tgt = d.b; if (!p.path.length) p.wait = 1.5;
  }
  tick(dt) {
    this.t += dt; const S = st.S, sc = this.stage; let near;
    // producción y obras
    for (const e of this.ents.values()) {
      const b = e.b, r = st.rate(b); if (r) { const c = st.scap(b); b.s = Math.min(c, b.s + r * dt / 60); }
      if (b.e && S.clk >= b.e) { this.finish(b); break; }
      const pr = BLD[b.t].prod; this.bubble(e, b.n || this.place ? null : pr && b.s >= (pr == 'berilo' ? 1 : Math.min(25, st.scap(b) * .12)) ? RI[pr] : b.t == 'quirofano' && S.pat.n > 0 && S.ch >= 9 ? 'bisturi' : null);
      if (e.bub) e.bub.position.y = e.h + .55 + Math.sin(this.t * 3 + b.i) * .08;
      if (e.bump > 0) { e.bump = Math.max(0, e.bump - dt * 2.2); const k = Math.sin(e.bump * 12) * e.bump * .13; e.m.scale.set(1 - k * .6, 1 + k, 1 - k * .6); }
      if (b.e && Math.random() < dt * 5) { const s = this.size(b); sc.fx.add({ x: b.x + Math.random() * s, y: .4 + Math.random(), z: b.z + s * Math.random(), vy: 1.5, c: 0xffe0a0, s: .1, d: .5 }); }
      if (b.t == 'taller' && !b.n && Math.random() < dt * 1.3) sc.fx.add({ x: b.x + 2.2, y: 2.6 + b.l * .2, z: b.z + .7, vy: .8, vx: .2, g: -.2, c: 0xf2f4f4, s: .22, d: 2 });
      if (b.t == 'z4' && !b.n && Math.random() < dt * 3) sc.fx.add({ x: b.x + .6 + Math.random() * 1.8, y: 1, z: b.z + .6 + Math.random() * 1.2, vy: 1, g: -.4, c: 0xff5c86, s: .07, d: 1.8 });
    }
    // pacientes
    if (S.pat.n < 3 && S.clk > S.pat.at) { S.pat.n++; S.pat.at = S.clk + 35; }
    // vecinos
    const have = { comida: st.bs('pinky').length, descanso: st.bs('resi').length, alegria: st.bs('parque').length };
    for (const p of this.ppl.values()) {
      const g = p.g; if (CHARS[p.k]) { const n = st.need(p.k); for (const k in n) { const f = have[k] ? 25 : 55; if (p.wait > 0 && p.fill == k && !p.path.length) n[k] = Math.min(100, n[k] + dt * 11); else if (n[k] > f) n[k] = Math.max(f, n[k] - dt * (k == 'comida' ? .11 : .09)); } }
      if (p.hold) { p.hold -= dt; if (p.hold <= 0) p.hold = 0; pose(g, p.ha || 'talk', this.t); this.face(g, .78, dt * 6); continue; }
      if (p.path.length) { const w = p.path[0], dx = w.x - g.position.x, dz = w.z - g.position.z, d = Math.hypot(dx, dz), v = 1.5 * dt; if (d <= v) { p.path.shift(); if (!p.path.length) { p.wait = p.fill ? 6 : 3 + Math.random() * 5; if (p.tgt) p.look2 = Math.atan2(p.tgt.x + 1.5 - g.position.x, p.tgt.z + 1.5 - g.position.z); } } else { g.position.x += dx / d * v; g.position.z += dz / d * v; this.face(g, Math.atan2(dx, dz), dt * 10); } pose(g, 'walk', this.t); }
      else { p.wait -= dt; pose(g, p.act || 'idle', this.t); if (p.act == 'work' && p.tgt) this.face(g, p.look2, dt * 6); if (p.wait <= 0) this.think(p); }
    }
    const LP = [...this.ppl.values()]; for (let i = 0; i < LP.length; i++) for (let j = i + 1; j < LP.length; j++) { const a = LP[i].g.position, b = LP[j].g.position, dx = a.x - b.x || .01, dz = a.z - b.z, L = Math.hypot(dx, dz); if (L < .62) { const k = dt * .9 / Math.max(L, .1); a.x += dx * k; a.z += dz * k; b.x -= dx * k; b.z -= dz * k; } }
    // nubes
    if (S.ch >= 3 && !this.place) { this.nextCloud -= dt; if (this.nextCloud < 0 && this.clouds.length < 2) { this.nextCloud = 55 + Math.random() * 50; const G = simple(b => { cloud(b, 0, 0, 0, 1.1, 0x9aa6c4); for (const q of [-1, 1]) { b.sph(.09, q * .2, .05, .62, 0xffe14a, { glow: 1, n: 7, m: 5 }); b.box(.22, .06, .06, q * .21, .14, .64, 0x1c1822, { r: 0, rz: q * .4 }); } }); G.rotation.y = .78; const c = { g: G, x: -13, z: -3 + Math.random() * 8, v: .55 }; sc.scene.add(G); this.clouds.push(c); } }
    for (const c of [...this.clouds]) { c.x += c.v * dt; c.g.position.set(c.x, 3.4 + Math.sin(this.t * 1.6 + c.z) * .15, c.z); if (c.x > 14) { sc.scene.remove(c.g); this.clouds.splice(this.clouds.indexOf(c), 1); } }
    if (this.ring.visible) this.ring.material.opacity = .6 + Math.sin(this.t * 5) * .3;
    if (this.era == 6 && Math.random() < dt * 7) sc.fx.add({ x: (Math.random() - .5) * 22, y: .1, z: (Math.random() - .5) * 22, vy: .7, g: -.15, c: 0xff6a8c, s: .06, d: 4 });
    if (this.era == 4 && Math.random() < dt * 26) sc.fx.add({ x: (Math.random() - .5) * 26, y: 9, z: (Math.random() - .5) * 26, vy: -1.6, vx: .3, g: 0, c: 0xf2f7ff, s: .065, d: 5.4 });
    if (this.era == 3 && Math.random() < dt * 4) sc.fx.add({ x: (Math.random() - .5) * 24, y: 5, z: (Math.random() - .5) * 24, vy: -.9, vx: .7, g: 0, c: [0xf08a35, 0xffb63e, 0xd8502f][Math.random() * 3 | 0], s: .09, d: 5 });
    sc.fx.tick(dt); sc.aim(dt);
  }
  face(g, a, k) { let d = a - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, k); }
  pan(dx, dy) { const k = this.stage.dist * .4617 / view.h, s = Math.SQRT1_2, up = dy * k / .624, rt = dx * k; this.stage.go = null; this.stage.tx = Math.max(-10, Math.min(10, this.stage.tx - rt * s - up * s)); this.stage.tz = Math.max(-10, Math.min(10, this.stage.tz + rt * s - up * s)); }
  zoom(k) { this.stage.go = null; this.stage.dist = Math.max(16, Math.min(64, this.stage.dist * k)); }
  render() { this.stage.render(); }
}

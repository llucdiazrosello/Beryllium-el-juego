// La aldea: construir, recoger, y la vida de sus vecinos
import * as T from '../vendor/three.module.min.js';
import { BLD, CHARS, RI, svgURI, eraOf } from './data.js';
import { building, scaffold, person, pose, prop, contact } from './models.js';
import { Stage, view } from './engine.js';
import * as st from './state.js';
import { sfx } from './audio.js';
import { VIS } from './mundo.js';
import { team, stats, xpTeam } from './heroes.js';
import { heroLook } from './duelo.js';

export const HALF = 18;
const tex = {}, sprTex = k => tex[k] ||= (() => { const t = new T.TextureLoader().load(svgURI(k)); t.colorSpace = T.SRGBColorSpace; return t; })();
const bubTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#4a1420'; x.beginPath(); x.arc(64, 58, 56, 0, 7); x.fill(); x.beginPath(); x.moveTo(44, 100); x.lineTo(64, 127); x.lineTo(84, 100); x.fill(); x.fillStyle = '#fff4e2'; x.beginPath(); x.arc(64, 58, 48, 0, 7); x.fill(); const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; return t; })();

export class Village {
  constructor(ui) { this.ui = ui; this.t = 0; this.ents = new Map(); this.ppl = new Map(); this.make(); }
  make() {
    const old = this.stage; this.stage?.free(); this.era = st.era(); this.stage = new Stage(this.era, HALF);
    if (old) Object.assign(this.stage, { tx: old.tx, tz: old.tz, dist: old.dist }); else { this.stage.tx = .5; this.stage.tz = 0; }
    this.ents.clear(); this.ppl.clear(); this.clouds = []; this.nextCloud = 40; this.vis = this.vis ? null : null; this.raid = null; this.sel = null; this.place = null;
    const g = new T.RingGeometry(.94, 1.06, 4, 1); g.rotateZ(Math.PI / 4); g.rotateX(-Math.PI / 2); this.ring = new T.Mesh(g, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .9 })); this.ring.visible = false; this.stage.scene.add(this.ring);
    this.tile = new T.Mesh(new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new T.MeshBasicMaterial({ color: 0x5fe08a, transparent: true, opacity: .55, depthWrite: false })); this.tile.visible = false; this.stage.scene.add(this.tile);
    for (const b of st.S.b) this.sync(b); this.syncPeople();
  }
  size(b) { return BLD[b.t].s; }
  sync(b, pop) {
    let e = this.ents.get(b.i); if (e) this.stage.scene.remove(e.g); else e = { b, bump: 0 };
    e.g = new T.Group(); e.m = b.e && b.n ? scaffold(this.size(b)) : building(b.t, b.l); e.g.add(e.m); if (b.e && !b.n) { const s = scaffold(this.size(b)); s.scale.set(1.02, .8, 1.02); e.g.add(s); }
    const s = this.size(b); e.g.position.set(b.x + s / 2, 0, b.z + s / 2); this.stage.scene.add(e.g); if (pop) e.bump = 1;
    const sh = contact(s * 1.32); e.g.add(sh); e.h = s * .85; e.box = new T.Box3(new T.Vector3(b.x + .15, 0, b.z + .15), new T.Vector3(b.x + s - .15, 2.4, b.z + s - .15)); const at = e.m; at.userData.ready?.then(() => { if (e.m != at) return; const w = at.scale.y, bx = new T.Box3(); at.traverse(o => { if (o.geometry) { o.geometry.boundingBox || o.geometry.computeBoundingBox(); bx.union(o.geometry.boundingBox.clone().applyMatrix4(o.matrix)); } }); if (!bx.isEmpty()) { e.h = Math.min(4.6, bx.max.y); e.box.max.y = Math.min(3.2, bx.max.y); if (e.bub) e.bub.position.y = e.h + .55; } }); e.bub = null; this.ents.set(b.i, e); this.grid = null; return e;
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
    if (was) st.ev('build', b.t); else st.ev('mejora', b.t); if (b.t == 'quirofano') this.ui.eraUp(b.l); else this.ui.toast(was ? `${BLD[b.t].n}: ¡listo!` : `${BLD[b.t].n} sube a nivel ${b.l}`); st.save();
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
    if (this.raid && this.tapRaid(px, py)) return; if (this.vis?.g && !this.vis.out) { const p = this.vis.g.position, s = this.stage.screen(p.x, 1.1, p.z); if (Math.hypot(s.x - px, s.y - py) < 40) return this.tapVis(); }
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
  pop(c) { this.clouds.splice(this.clouds.indexOf(c), 1); this.stage.scene.remove(c.g); this.stage.fx.burst(c.x, 3.3, c.z, 40, [0xcfd8ea, 0x9aa6c4, 0xffffff], { k: 4, g: 2, s: .24, drag: 2 }); sfx('cloud'); const n = 30 * st.q() ** 1.6 | 0; const p = this.stage.screen(c.x, 3.3, c.z); this.ui.fly('sangre', p.x - 14, p.y, st.gain('sangre', n)); this.ui.fly('chips', p.x + 14, p.y, st.gain('chips', n)); if (Math.random() < .2) { st.S.res.berilo++; this.ui.fly('berilo', p.x, p.y - 20, 1); } this.ui.toast('¡Ahí os quedáis, nubes!'); st.ev('nube'); }

  // ---- vecinos ----
  syncPeople() {
    const want = new Set(st.people()); if (st.S.end) { want.add('ela'); want.add('luke'); want.add('naomi'); }
    for (const [k, p] of this.ppl) if (!want.has(k)) { this.stage.scene.remove(p.g); this.ppl.delete(k); }
    for (const k of want) if (!this.ppl.has(k)) { const look = k == 'brand' ? heroLook('brand') : CHARS[k]?.look || k, g = person(look); const s = this.walkable(); g.position.set(s.x + .5, 0, s.z + .5); this.stage.scene.add(g); this.ppl.set(k, { g, k, look, path: [], wait: Math.random() * 3, a: 'idle' }); }
    const br = this.ppl.get('brand'); if (br && br.look != heroLook('brand')) { this.stage.scene.remove(br.g); this.ppl.delete('brand'); this.syncPeople(); }
  }
  walkable() { const g = this.occ(), N = HALF * 2; for (let i = 0; i < 90; i++) { const x = (Math.random() * 18 - 9) | 0, z = (Math.random() * 18 - 7) | 0; if (!g[(z + HALF) * N + x + HALF]) return { x, z }; } return { x: 0, z: 6 }; }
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
    if (!d && job) { d = this.door(job == 'sangre' ? 'banco' : 'taller'); a = 'work'; } if (!d && Math.random() < .35) { d = this.door(['quirofano', 'biblio', 'z4', 'muelle', 'parque', 'estacion'][Math.random() * 6 | 0]); a = 'talk'; } if (!d) d = this.walkable();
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
      if (b.t == 'taller' && !b.n && Math.random() < dt * .7) sc.fx.add({ x: b.x + .6 + Math.random() * 1.8, y: 2.4, z: b.z + .8 + Math.random(), vy: .6, g: -.1, c: [0x8fd8ff, 0xffe08a][Math.random() * 2 | 0], s: .08, d: 2 }); if (b.t == 'estacion' && !b.n && Math.random() < dt * 1.2) sc.fx.add({ x: b.x + 2.2, y: 2, z: b.z + .7, vy: .8, vx: .2, g: -.2, c: 0xf2f4f4, s: .2, d: 2 });
      if (b.t == 'z4' && !b.n && Math.random() < dt * 3) sc.fx.add({ x: b.x + .6 + Math.random() * 1.8, y: 1, z: b.z + .6 + Math.random() * 1.2, vy: 1, g: -.4, c: 0xff5c86, s: .07, d: 1.8 });
    }
    // pacientes
    if (S.pat.n < 3 && S.clk > S.pat.at) { S.pat.n++; S.pat.at = S.clk + 75; }
    // vecinos
    const have = { comida: st.bs('pinky').length, descanso: st.bs('resi').length, alegria: st.bs('parque').length };
    for (const p of this.ppl.values()) {
      const g = p.g; if (CHARS[p.k]) { const n = st.need(p.k); for (const k in n) { const f = have[k] ? 25 : 55; if (p.wait > 0 && p.fill == k && !p.path.length) n[k] = Math.min(100, n[k] + dt * 11); else if (n[k] > f) n[k] = Math.max(f, n[k] - dt * (k == 'comida' ? .11 : .09)); } }
      if (p.hold) { p.hold -= dt; if (p.hold <= 0) p.hold = 0; pose(g, p.ha || 'talk', this.t); this.face(g, .78, dt * 6); continue; }
      if (p.path.length) { const w = p.path[0], dx = w.x - g.position.x, dz = w.z - g.position.z, d = Math.hypot(dx, dz), v = 1.5 * dt; if (d <= v) { p.path.shift(); if (!p.path.length) { p.wait = p.fill ? 6 : 3 + Math.random() * 5; if (p.tgt) p.look2 = Math.atan2(p.tgt.x + 1.5 - g.position.x, p.tgt.z + 1.5 - g.position.z); } } else { g.position.x += dx / d * v; g.position.z += dz / d * v; this.face(g, Math.atan2(dx, dz), dt * 10); } pose(g, 'walk', this.t); }
      else { p.wait -= dt; pose(g, p.act || 'idle', this.t); if (p.act == 'work' && p.tgt) this.face(g, p.look2, dt * 6); if (p.wait <= 0) this.think(p); }
    }
    const LP = [...this.ppl.values()]; for (let i = 0; i < LP.length; i++) for (let j = i + 1; j < LP.length; j++) { const a = LP[i].g.position, b = LP[j].g.position, dx = a.x - b.x || .01, dz = a.z - b.z, L = Math.hypot(dx, dz); if (L < .62) { const k = dt * .9 / Math.max(L, .1); a.x += dx * k; a.z += dz * k; b.x -= dx * k; b.z -= dz * k; } }
    this.tickVis(dt); this.tickRaid(dt);
    // nubes
    if (S.ch >= 3 && !this.place && !this.raid) { this.nextCloud -= dt; if (this.nextCloud < 0 && this.clouds.length < 2) { this.nextCloud = 70 + Math.random() * 60; const G = prop('p_nube'); G.rotation.y = .78; const c = { g: G, x: -19, z: -3 + Math.random() * 8, v: .55 }; sc.scene.add(G); this.clouds.push(c); } }
    for (const c of [...this.clouds]) { c.x += c.v * dt; c.g.position.set(c.x, 3.4 + Math.sin(this.t * 1.6 + c.z) * .15, c.z); if (c.x > 20) { sc.scene.remove(c.g); this.clouds.splice(this.clouds.indexOf(c), 1); } }
    if (this.ring.visible) this.ring.material.opacity = .6 + Math.sin(this.t * 5) * .3;
    if (this.era == 6 && Math.random() < dt * 7) sc.fx.add({ x: (Math.random() - .5) * 34, y: .1, z: (Math.random() - .5) * 34, vy: .7, g: -.15, c: 0xff6a8c, s: .06, d: 4 });
    if (this.era == 4 && Math.random() < dt * 26) sc.fx.add({ x: (Math.random() - .5) * 38, y: 9, z: (Math.random() - .5) * 38, vy: -1.6, vx: .3, g: 0, c: 0xf2f7ff, s: .065, d: 5.4 });
    if (this.era == 3 && Math.random() < dt * 4) sc.fx.add({ x: (Math.random() - .5) * 36, y: 5, z: (Math.random() - .5) * 36, vy: -.9, vx: .7, g: 0, c: [0xf08a35, 0xffb63e, 0xd8502f][Math.random() * 3 | 0], s: .09, d: 5 });
    sc.fx.tick(dt); sc.aim(dt);
  }
  // ---- visitantes ----
  bub2(g, ic, y = 2.1) { const G = new T.Group(); for (const [t, s, q] of [[bubTex, 1.25, 0], [sprTex(ic), .76, .06]]) { const p = new T.Sprite(new T.SpriteMaterial({ map: t, depthTest: false, transparent: true, fog: false })); p.scale.setScalar(s); p.position.y = q; p.renderOrder = 11; G.add(p); } G.position.y = y / g.userData.sc; G.scale.setScalar(1 / g.userData.sc); g.add(G); return G; }
  gate() { const e = st.bs('estacion')[0]; if (e) { const d = this.door('estacion'); if (d) return { x: d.x + .5, z: d.z + .5 }; } return { x: .5, z: HALF - .6 }; }
  callVis(id) { // llega alguien de fuera
    if (this.vis || this.raid) return; const S = st.S, L = VIS.filter(v => v.ch <= S.ch && v.id != S.lastV && !(v.item && v.k == 'regalo' && S.items.includes(v.item) && Math.random() < .6)); const v = id ? VIS.find(x => x.id == id) : L[Math.random() * L.length | 0]; if (!v) return; const g = person(v.look), a = this.gate(), q = this.ents.get(1), e = this.door('quirofano') || { x: 0, z: 5 }; g.position.set(a.x, 0, a.z); this.stage.scene.add(g);
    this.vis = { v, g, path: this.route(g.position, e.x, e.z), t: 0, hits: 0 }; S.lastV = v.id; this.vis.bub = this.bub2(g, v.k == 'ladron' ? 'espada' : v.k == 'reta' ? 'espada' : v.k == 'paciente' ? 'bisturi' : v.k == 'regalo' ? 'regalo' : 'saco'); if (st.bs('estacion').length) sfx('tren'); this.ui.toast(v.k == 'ladron' ? '¡Un ladrón! Tócalo para atraparlo' : `${v.n} llega de ${v.de}`);
    if (v.k == 'ladron') { const P = st.S.b.filter(b => BLD[b.t].prod && !b.n), b = P[Math.random() * P.length | 0]; if (b) { const s = this.size(b); const d = [[b.x + (s >> 1), b.z + s], [b.x + s, b.z + (s >> 1)]].find(([x, z]) => x < HALF && z < HALF && !this.occ()[(z + HALF) * HALF * 2 + x + HALF]); if (d) this.vis.path = this.route(g.position, d[0], d[1]); this.vis.b = b; } }
  }
  tapVis() { const v = this.vis; if (v.v.k == 'ladron') { v.hits++; sfx('hit'); this.stage.shake = .15; this.stage.fx.burst(v.g.position.x, 1, v.g.position.z, 12, [0xffffff, 0xffd05a], { k: 3, s: .1, d: .5 }); v.stun = .35; if (v.hits >= 5) { const n = 60 * st.q() ** 1.7 | 0, p = this.stage.screen(v.g.position.x, 1.5, v.g.position.z); this.ui.fly('sangre', p.x - 20, p.y, st.gain('sangre', n)); this.ui.fly('chips', p.x + 20, p.y, st.gain('chips', n)); this.ui.toast('¡Ladrón atrapado! Deja todo lo que llevaba'); st.ev('visita'); this.endVis(); this.stage.fx.burst(v.g.position.x, 1, v.g.position.z, 30, [0x7df0dc, 0xffd05a], { k: 4 }); } return; } sfx('talk', 300); this.ui.visitor(v.v); }
  endVis(happy) { const v = this.vis; if (!v) return; st.S.vis = st.S.clk + Math.max(55, 170 - st.lvl('estacion') * 16) + Math.random() * 40; if (v.bub) v.g.remove(v.bub); if (v.v.k == 'ladron') { this.stage.scene.remove(v.g); this.vis = null; return; } v.out = 1; v.happy = happy ? 1.6 : 0; const a = this.gate(); v.path = this.route(v.g.position, Math.floor(a.x), Math.floor(a.z)); }
  tickVis(dt) {
    const S = st.S, v = this.vis; if (!v) { if (S.ch >= 2 && S.card && S.clk > S.vis && !this.place && !this.raid && !this.ui.busy()) this.callVis(st.goals().some(g => g.t == 'visita' && !g.ok) ? 'elena' : 0); return; } v.t += dt; const g = v.g; if (v.stun > 0) { v.stun -= dt; pose(g, 'hit', this.t); return; } if (v.happy > 0) { v.happy -= dt; pose(g, 'cheer', this.t); return; }
    if (v.path.length) { const w = v.path[0], dx = w.x - g.position.x, dz = w.z - g.position.z, d = Math.hypot(dx, dz), sp = (v.v.k == 'ladron' ? 1.5 : 1.9) * dt; if (d <= sp) v.path.shift(); else { g.position.x += dx / d * sp; g.position.z += dz / d * sp; this.face(g, Math.atan2(dx, dz), dt * 10); } pose(g, 'walk', this.t); }
    else if (v.out) { this.stage.scene.remove(g); this.vis = null; } else if (v.v.k == 'ladron') { pose(g, 'work', this.t); v.rob = (v.rob || 0) + dt; if (v.rob > 5) { const r = v.b ? BLD[v.b.t].prod : 'sangre', n = S.res[r] * .06 | 0; S.res[r] -= n; if (v.b) v.b.s *= .3; this.ui.toast(`El ladrón se lleva ${n} de ${r == 'chips' ? 'saber' : r}`); sfx('err'); this.endVis(); } } else { pose(g, v.t % 6 < 3 ? 'talk' : 'idle', this.t); this.face(g, .78, dt * 4); if (v.t > 150) this.endVis(); }
    if (v.bub) v.bub.position.y = 2.1 / g.userData.sc + Math.sin(this.t * 4) * .08;
  }

  // ---- asaltos a tu aldea ----
  startRaid() {
    if (this.raid || this.place) return; const S = st.S, q = st.q(), cl = Math.random() < .3 && S.ch != 8, n = 5 + q * 2 + (S.dfn || 0) % 4, k = 1.33 ** (q - 1) * (1 + S.ch * .035); if (this.vis) { this.stage.scene.remove(this.vis.g); this.vis = null; S.vis = S.clk + 90; }
    this.raid = { n, left: n, next: 1.5, F: [], H: [], P: [], lost: { sangre: 0, chips: 0 }, k, t: 0, cl, wave: 0 }; this.select(null); this.ui.close(); this.stage.fly(1, 1.5, innerWidth < innerHeight ? 78 : 56, 1); sfx('alarma'); this.ui.raidStart(this.raid); team().forEach((h, i) => { const q = stats(h), g = person(heroLook(h)); g.scale.multiplyScalar(1.2); const d = this.door('quirofano') || { x: i, z: 5 }; g.position.set(d.x + .5 + i * .9 - .9, 0, d.z + .8); this.stage.scene.add(g); this.raid.H.push({ g, hp: q.hp * 3.4, max: q.hp * 3.4, d: q.f * 1.5, cd: 0, sp: 2.6 }); }); for (const p of this.ppl.values()) p.g.visible = false;
  }
  raidBar(o) { const e = document.createElement('i'); return e; }
  tickRaid(dt) {
    const R = this.raid, S = st.S; if (!R) { if (S.ch >= 8 && !S.raid) S.raid = S.clk + 420; if (S.ch >= 9 && S.raid && S.clk > S.raid && !this.place && !this.ui.busy() && !this.vis) { S.raid = S.clk + 900 + Math.random() * 400; this.startRaid(); } return; }
    const sc = this.stage; R.t += dt; if ((R.next -= dt) < 0 && R.n > 0) { R.next = Math.max(.7, 2.3 - st.q() * .2); R.n--; const a = Math.random() < .5, g = person(R.n % 4 == 0 ? 'maton' : 'ladron'), big = R.n % 4 == 0; const t = Math.random() * 20 - 9; g.position.set(a ? 14.5 : t, 0, a ? t : 14.5); sc.scene.add(g); const hp = (big ? 260 : 95) * R.k; R.F.push({ g, hp, max: hp, sp: big ? 1.05 : 1.6, big, d: (big ? 20 : 9) * R.k, cd: 0 }); }
    const T0 = this.targets(); for (const f of [...R.F]) { const g = f.g, p = g.position; if (f.hit > 0) f.hit -= dt; if (f.away) { const L = Math.hypot(p.x, p.z); p.x += p.x / L * 3.2 * dt; p.z += p.z / L * 3.2 * dt; this.face(g, Math.atan2(p.x, p.z), 1); pose(g, 'walk', this.t); if (Math.max(Math.abs(p.x), Math.abs(p.z)) > HALF + 2) this.gone(f); continue; }
      let b = f.b; if (!b || !this.ents.has(b.b.i)) { let bd = 1e9; for (const e of T0) { const d = Math.hypot(e.g.position.x - p.x, e.g.position.z - p.z); if (d < bd) { bd = d; b = e; } } f.b = b; } let tx = b.g.position.x, tz = b.g.position.z, rg = this.size(b.b) / 2 + .35, h = null; for (const o of R.H) if (o.hp > 0) { const d = Math.hypot(o.g.position.x - p.x, o.g.position.z - p.z); if (d < 1.5) { h = o; tx = o.g.position.x; tz = o.g.position.z; rg = .8; break; } }
      const dx = tx - p.x, dz = tz - p.z, L = Math.hypot(dx, dz); this.face(g, Math.atan2(dx, dz), dt * 9); f.cd -= dt; if (L > rg && Math.max(Math.abs(dx), Math.abs(dz)) > rg) { p.x += dx / L * f.sp * dt; p.z += dz / L * f.sp * dt; pose(g, f.hit > 0 ? 'hit' : 'walk', this.t); } else { pose(g, 'work', this.t); if (h) { if (f.cd <= 0) { f.cd = .8; h.hp -= f.d; if (h.hp <= 0) { h.g.visible = false; sc.fx.burst(h.g.position.x, .7, h.g.position.z, 20, [0xffffff]); } } } else if ((f.st = (f.st || 0) + dt) > 4.5) { const r = Math.random() < .5 ? 'sangre' : 'chips', n = S.res[r] * (f.big ? .035 : .018) | 0; S.res[r] -= n; R.lost[r] += n; f.away = 1; f.loot = [r, n]; const q = sc.screen(p.x, 1.6, p.z); this.ui.pop(q.x, q.y, '−' + n, '#ff4a5a'); sfx('err'); } } }
    for (const o of R.H) if (o.hp > 0) { let b = null, bd = 1e9; for (const f of R.F) { const d = Math.hypot(f.g.position.x - o.g.position.x, f.g.position.z - o.g.position.z); if (d < bd) { bd = d; b = f; } } o.cd -= dt; if (!b) { pose(o.g, R.n ? 'guard' : 'cheer', this.t); continue; } const dx = b.g.position.x - o.g.position.x, dz = b.g.position.z - o.g.position.z; this.face(o.g, Math.atan2(dx, dz), dt * 10); if (bd > 1) { o.g.position.x += dx / bd * o.sp * dt; o.g.position.z += dz / bd * o.sp * dt; pose(o.g, 'walk', this.t); } else { pose(o.g, 'work', this.t); if (o.cd <= 0) { o.cd = .7; this.hurt(b, o.d); if (Math.random() < .5) sfx('hit'); } } }
    for (const b of st.bs('torre')) { const e = this.ents.get(b.i); if ((e.cd = (e.cd || 0) - dt) > 0) continue; let q = null, bd = 9 + b.l * .4; for (const f of R.F) { const d = Math.hypot(f.g.position.x - e.g.position.x, f.g.position.z - e.g.position.z); if (d < bd) { bd = d; q = f; } } if (q) { e.cd = .8; const m = new T.Mesh(ballG, new T.MeshBasicMaterial({ color: 0xff2e63 })); m.scale.setScalar(.17); sc.scene.add(m); R.P.push({ m, a: e.g.position.clone().setY(e.h), f: q, t: 0, d: Math.max(.2, bd / 16), dm: 24 * 1.42 ** (b.l - 1) }); sfx('zap'); } }
    for (const p of [...R.P]) { p.t += dt; const k = Math.min(1, p.t / p.d), q = p.f.g.position; p.m.position.set(p.a.x + (q.x - p.a.x) * k, p.a.y + (.8 - p.a.y) * k + Math.sin(k * 3.14) * .5, p.a.z + (q.z - p.a.z) * k); if (k >= 1) { sc.scene.remove(p.m); R.P.splice(R.P.indexOf(p), 1); this.hurt(p.f, p.dm); } }
    this.ui.raidTick(R); if (!R.n && !R.F.length) { R.end = (R.end || 0) + dt; if (R.end > 1.3) { for (const o of R.H) sc.scene.remove(o.g); for (const p of R.P) sc.scene.remove(p.m); for (const p of this.ppl.values()) p.g.visible = true; this.raid = null; S.dfn = (S.dfn || 0) + 1; S.raid = S.clk + 900 + Math.random() * 400; st.ev('defensa'); this.ui.raidEnd(R); } }
  }
  targets() { const L = [...this.ents.values()].filter(e => BLD[e.b.t].prod && !e.b.n); return L.length ? L : [this.ents.get(1)]; }
  hurt(f, d) { if (f.dead) return; f.hp -= d; f.hit = .2; const p = f.g.position; this.stage.fx.burst(p.x, .9, p.z, 6, [0xffffff, 0xffd05a], { k: 2.4, s: .09, d: .4 }); if (f.hp <= 0) { f.dead = 1; this.raid.kill = (this.raid.kill || 0) + 1; if (f.loot) { st.gain(...f.loot); this.raid.lost[f.loot[0]] -= f.loot[1]; } this.stage.fx.burst(p.x, .7, p.z, 26, [0xcfd8ea, 0xffffff, 0xff8aa4], { k: 3.4, up: 3, s: .15 }); sfx('pop'); this.gone(f); } }
  gone(f) { const R = this.raid; this.stage.scene.remove(f.g); R.F.splice(R.F.indexOf(f), 1); R.left--; }
  tapRaid(px, py) { let b = null, bd = 52; for (const f of this.raid.F) { const s = this.stage.screen(f.g.position.x, .8, f.g.position.z), d = Math.hypot(s.x - px, s.y - py); if (d < bd) { bd = d; b = f; } } if (b) { this.hurt(b, 30 * this.raid.k ** .9); sfx('hit'); } return true; }
  face(g, a, k) { let d = a - g.rotation.y; d = Math.atan2(Math.sin(d), Math.cos(d)); g.rotation.y += d * Math.min(1, k); }
  pan(dx, dy) { const k = this.stage.dist * .4617 / view.h, s = Math.SQRT1_2, up = dy * k / .624, rt = dx * k; this.stage.go = null; this.stage.tx = Math.max(-17, Math.min(17, this.stage.tx - rt * s - up * s)); this.stage.tz = Math.max(-17, Math.min(17, this.stage.tz + rt * s - up * s)); }
  zoom(k) { this.stage.go = null; this.stage.dist = Math.max(13, Math.min(92, this.stage.dist * k)); }
  render() { this.stage.render(); }
}

const ballG = new T.IcosahedronGeometry(1, 1); ballG.userData.shared = 1;

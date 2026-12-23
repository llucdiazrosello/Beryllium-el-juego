// Batallas: despliega el equipo tocando el suelo
import * as T from '../vendor/three.module.min.js';
import { UNITS, HEROES, BATTLES } from './data.js';
import { enemy, person, pose, simple, rnd } from './models.js';
import { Stage, view } from './engine.js';
import * as st from './state.js';
import { sfx } from './audio.js';

const bgM = new T.MeshBasicMaterial({ color: 0x2a1220, depthTest: false, transparent: true }), grn = new T.MeshBasicMaterial({ color: 0x6fe05a, depthTest: false, transparent: true }), rd = new T.MeshBasicMaterial({ color: 0xff4a5a, depthTest: false, transparent: true });
const plane = new T.PlaneGeometry(1, 1);
function bar(par, y, w, ally) { const g = new T.Group(), a = new T.Mesh(plane, bgM), b = new T.Mesh(plane, ally ? grn : rd); a.scale.set(w + .08, .17, 1); b.scale.set(w, .1, 1); a.renderOrder = 8; b.renderOrder = 9; g.add(a, b); g.position.y = y; g.visible = false; par.add(g); g.userData = { b, w }; return g; }

export function skirmish(n) { const th = ['nube', 'nube', 'casino', 'nube', 'parl', 'cristal'][n % 6]; return { n: { nube: 'Nubes bajas', casino: 'Garito clandestino', parl: 'Voces rebeldes', cristal: 'Ecos de la Z4' }[th] + ' · ' + n, th, lv: .6 + n * .55, env: 1 + n % 6, d: 'Una escaramuza para conseguir recursos.', tw: Math.min(9, 2 + (n * .6 | 0)), loot: [220 * 1.3 ** Math.min(n, 13) | 0, 220 * 1.3 ** Math.min(n, 13) | 0, 2 + (n >> 1)], sk: n }; }

export class Battle {
  constructor(def, army, ui, done) {
    this.def = def; this.ui = ui; this.done = done; this.army = { ...army }; this.t = 0; this.left = 120; this.E = []; this.U = []; this.P = []; this.over = 0; this.freeze = 0; this.started = false; this.lootGot = 0; this.stars = 0; this.used = {};
    this.heroes = Object.keys(HEROES).filter(h => st.S.ch >= HEROES[h].ch); this.heroOut = {}; this.abil = {};
    this.stage = new Stage(def.env, 12, { seed: def.lv * 10 | 0 }); this.stage.dist = 56; this.stage.tx = 0; this.stage.tz = 0;
    this.gen(); this.pow = 1 + .24 * (st.q() - 2); this.hpm = this.pow * (st.has('policia') ? 1.2 : 1); this.dm = this.pow * (st.has('darwin') ? 1.2 : 1);
    this.total = this.E.filter(e => e.k != 'wall').length;
  }
  gen() {
    const d = this.def, R = rnd(d.lv * 977 + d.tw * 31 | 0), ez = .85 ** Math.min(4, st.S.lost?.[d.n] || 0), k = 1.7 * 1.3 ** (d.lv - 1) * ez, kd = 1.35 * 1.22 ** (d.lv - 1) * ez; for (let i = 0; i < 5; i++) R();
    const put = (t, x, z, o) => { const m = enemy(t, d.th); m.position.set(x, 0, z); if (t != 'wall') m.rotation.y = .78; this.stage.scene.add(m); const e = { k: t, x, z, m, ...o, max: o.hp }; e.bar = bar(m, o.h, o.r * 1.6); e.bar.rotation.y = 0; this.E.push(e); return e; };
    put('core', 0, 0, { hp: 700 * k, r: 1.45, h: 3.5, dps: 13 * kd, rg: 4.6, cd: 0, rate: 1 });
    const mort = Math.max(0, Math.floor((d.tw - 1) / 3)), n = d.tw, off = R() * 6; for (let i = 0; i < n; i++) { const a = off + i / n * 6.283, r = 3.6 + (i % 2) * 1.5, m = i % 3 == 2 && i / 3 < mort; put(m ? 'mort' : 'tw', Math.cos(a) * r, Math.sin(a) * r, { hp: (m ? 260 : 330) * k, r: .7, h: 2.6, dps: (m ? 17 : 20) * kd, rg: m ? 7 : 5.2, cd: R(), rate: m ? 2.4 : .8, sp: m ? 1.3 : 0 }); }
    const L = 2 + Math.min(3, d.lv / 2 | 0); for (let i = 0; i < L; i++) { const a = off + .4 + i / L * 6.283, r = 6.6; put('loot', Math.cos(a) * r, Math.sin(a) * r, { hp: 200 * k, r: .75, h: 1.4 }); }
    if (d.lv >= 1.5) { const W = 26, gaps = d.lv < 3 ? 6 : 3, w = 6.05; for (let i = -6; i <= 6; i++) for (const s of [-1, 1]) for (const v of [0, 1]) { if (v && Math.abs(i) == 6) continue; const x = v ? s * 6 : i, z = v ? i : s * 6; if ((i + 20 + s * 2 + v * 3) % gaps == 0 || this.E.some(e => Math.hypot(e.x - x, e.z - z) < e.r + .75)) continue; put('wall', x, z, { hp: 150 * k, r: .5, h: 1 }); } }
  }
  get pct() { return Math.round((this.total - this.E.filter(e => e.k != 'wall' && !e.dead).length) / this.total * 100); }
  canDrop(x, z) { return Math.max(Math.abs(x), Math.abs(z)) < 11.8 && !this.E.some(e => !e.dead && Math.hypot(e.x - x, e.z - z) < e.r + 1.5); }
  tap(px, py) {
    if (this.over) return; const k = this.ui.unit; const g = this.stage.ground(px, py); if (!k) return;
    if (!this.canDrop(g.x, g.z)) { if (!this.warn || this.t - this.warn > 1.2) { this.warn = this.t; sfx('err'); this.ui.toast('Despliega más lejos de los edificios'); } return; }
    this.drop(k, g.x, g.z);
  }
  drop(k, x, z) {
    const h = HEROES[k]; if (h ? this.heroOut[k] : !(this.army[k] > 0)) return false; const d = h || UNITS[k]; if (h) this.heroOut[k] = 1; else { this.army[k]--; this.used[k] = (this.used[k] || 0) + 1; }
    const m = person(d.look); m.scale.multiplyScalar(h ? 1.3 : 1); m.position.set(x, 0, z); this.stage.scene.add(m); const u = { k, h: !!h, x, z, m, d, hp: d.hp * this.hpm, max: d.hp * this.hpm, cd: 0, boost: 0 }; u.bar = bar(m, 1.75, .8, 1); this.U.push(u); if (h) this.abil[k] = u; this.started = true; sfx(h ? 'horn' : 'tap'); this.stage.fx.burst(x, .3, z, 10, [0xf2e6cc, 0xffffff], { k: 2, s: .14, d: .5 }); this.ui.battleBar(this); return true;
  }
  ability(k) {
    const u = this.abil[k]; if (!u || u.hp <= 0 || u.usedA) return; u.usedA = 1; sfx('fan'); const C = { brand: 0xff2e63, laura: 0x7df0dc, jose: 0xffd05a }[k]; this.stage.fx.burst(u.x, 1, u.z, 50, [C, 0xffffff], { k: 6, up: 1, g: 3 }); this.stage.shake = .4;
    if (k == 'brand') u.boost = 6; if (k == 'laura') { this.freeze = 5; } if (k == 'jose') { const e = this.near(u, e => e.k == 'tw' || e.k == 'mort') || this.near(u, e => e.k != 'wall'); if (e) this.shoot(u, e, 520 * this.dm, 0, 0xffd05a, .25, .25); } this.ui.battleBar(this);
  }
  near(u, f) { let b = null, bd = 1e9; for (const e of this.E) if (!e.dead && f(e)) { const d = Math.hypot(e.x - u.x, e.z - u.z) - e.r; if (d < bd) { bd = d; b = e; } } return b; }
  shoot(a, b, dmg, sp, c, s = .13, arc = 1, foe) { const m = new T.Mesh(ball, new T.MeshBasicMaterial({ color: c })); m.scale.setScalar(s); this.stage.scene.add(m); const y0 = foe ? (a.k == 'core' ? 2 : 1.6) : .8; this.P.push({ m, x0: a.x, y0, z0: a.z, b, dmg, sp, t: 0, d: Math.max(.16, Math.hypot(a.x - b.x, a.z - b.z) / 11), arc, foe, x1: b.x, z1: b.z, c }); }
  hurtE(e, d) { if (e.dead) return; e.hp -= d; e.bar.visible = true; const b = e.bar.userData; b.b.scale.x = b.w * Math.max(0, e.hp / e.max); b.b.position.x = -(b.w - b.b.scale.x) / 2; e.jit = .15; if (e.hp <= 0) this.kill(e); }
  kill(e) {
    e.dead = 1; this.stage.scene.remove(e.m); const c = { nube: [0xcfd8ea, 0x7f8aa6, 0xffffff], casino: [0xffc545, 0xe8243f, 0x5a1a34], parl: [0xf4f8fa, 0x8fc6e6], cristal: [0xff2450, 0xffa3b8] }[this.def.th]; this.stage.fx.burst(e.x, .8, e.z, e.k == 'core' ? 90 : e.k == 'wall' ? 10 : 34, c, { k: e.k == 'core' ? 8 : 4, up: 4, s: .2 }); this.stage.shake = Math.max(this.stage.shake, e.k == 'core' ? 1 : e.k == 'wall' ? .08 : .35); sfx(e.k == 'wall' ? 'hit' : 'boom');
    if (e.k != 'wall') { const r = simple(b => { for (let i = 0; i < 5; i++) b.box(.4, .18, .3, Math.cos(i * 1.3) * e.r * .6, 0, Math.sin(i * 1.3) * e.r * .6, 0x6b5a62, { ry: i, r: .05 }); }); r.position.set(e.x, 0, e.z); this.stage.scene.add(r); }
    if (e.k == 'core') this.coreDown = 1; const s = (this.coreDown ? 1 : 0) + (this.pct >= 50 ? 1 : 0) + (this.pct >= 100 ? 1 : 0); if (s > this.stars) { for (let i = this.stars; i < s; i++) { const n = i; sfx('star', n); } this.stars = s; } this.ui.battleBar(this);
  }
  hurtU(u, d) { if (u.hp <= 0) return; u.hp -= d; this.barU(u); if (u.hp <= 0) { this.stage.fx.burst(u.x, .6, u.z, 14, [0xffffff, 0x8fd6ff], { k: 1.6, up: 2.5, g: 1, s: .1 }); this.stage.scene.remove(u.m); if (u.h) this.ui.battleBar(this); } }
  barU(u) { u.bar.visible = u.hp < u.max; const b = u.bar.userData; b.b.scale.x = b.w * Math.max(0, u.hp / u.max); b.b.position.x = -(b.w - b.b.scale.x) / 2; }
  tick(dt) {
    this.t += dt; const S = this.stage; if (this.started && !this.over) this.left -= dt; this.freeze = Math.max(0, this.freeze - dt); const live = this.U.filter(u => u.hp > 0), q = S.cam.quaternion;
    for (const u of live) {
      u.cd -= dt; u.boost = Math.max(0, u.boost - dt); const d = u.d, bo = u.boost ? 2 : 1; let tg, heal = d.heal;
      if (heal) { let bd = 1e9; for (const o of live) if (o != u && o.hp < o.max) { const w = Math.hypot(o.x - u.x, o.z - u.z) + o.hp / o.max * 3; if (w < bd) { bd = w; tg = o; } } if (!tg) for (const o of live) if (o != u && !o.d.heal) { const w = Math.hypot(o.x - u.x, o.z - u.z); if (w < bd) { bd = w; tg = o; } } }
      else { if (!u.tg || u.tg.dead || (u.re -= dt) < 0) { u.re = 1.5; u.tg = (d.def && this.near(u, e => e.k == 'tw' || e.k == 'mort')) || this.near(u, e => e.k != 'wall'); u.wall = null; } tg = u.wall && !u.wall.dead ? u.wall : u.tg; }
      if (!tg) { pose(u.m, this.over ? 'cheer' : 'idle', this.t); continue; }
      const dx = tg.x - u.x, dz = tg.z - u.z, L = Math.hypot(dx, dz) || .01, reach = d.r + (tg.r || .3); let a = Math.atan2(dx, dz) - u.m.rotation.y; u.m.rotation.y += Math.atan2(Math.sin(a), Math.cos(a)) * Math.min(1, dt * 10);
      if (L > reach) {
        const v = d.sp * bo * dt, nx = u.x + dx / L * v, nz = u.z + dz / L * v; if (!heal) for (const e of this.E) if (e.k == 'wall' && !e.dead && e != tg && Math.hypot(e.x - nx - dx / L * .35, e.z - nz - dz / L * .35) < .62) { u.wall = e; break; }
        if (!u.wall || u.wall.dead || heal) { u.x = nx; u.z = nz; } pose(u.m, 'walk', this.t, bo);
      } else { pose(u.m, heal ? 'talk' : 'work', this.t * bo); if (u.cd <= 0) { u.cd = .8 / bo; const dm = d.dps * .8 * this.dm; if (heal) { if (tg.hp < tg.max) { tg.hp = Math.min(tg.max, tg.hp + heal * this.pow); this.barU(tg); S.fx.burst(tg.x, 1.2, tg.z, 5, [0x7dffa0], { k: 1, up: 1.5, g: -1, s: .08 }); } } else if (d.r > 2) { this.shoot(u, tg, dm, d.splash || 0, { pirata: 0x3f8f5a, geologo: 0x2fa866, laura: 0x7df0dc, jose: 0xffd05a }[u.k], u.k == 'jose' ? .09 : .15, u.k == 'jose' || u.k == 'laura' ? 0 : 1.4); sfx('throw'); } else { this.hurtE(tg, dm); if (Math.random() < .4) sfx('hit'); S.fx.burst(u.x + dx / L * .6, .7, u.z + dz / L * .6, 2, [0xffffff, 0xffe0a0], { k: 2, s: .08, d: .3 }); } } }
    }
    for (let i = 0; i < live.length; i++) for (let j = i + 1; j < live.length; j++) { const a = live[i], b = live[j], dx = a.x - b.x, dz = a.z - b.z, L = dx * dx + dz * dz; if (L < .2 && L > 1e-5) { const k = .02 / Math.sqrt(L); a.x += dx * k; a.z += dz * k; b.x -= dx * k; b.z -= dz * k; } }
    for (const u of live) { u.m.position.x = u.x; u.m.position.z = u.z; u.bar.quaternion.copy(u.m.quaternion).invert().multiply(q); }
    for (const e of this.E) if (!e.dead) { if (e.jit > 0) { e.jit -= dt; e.m.position.x = e.x + (Math.random() - .5) * .07; } if (e.bar.visible) e.bar.quaternion.copy(e.m.quaternion).invert().multiply(q); if (!e.dps) continue; if (this.freeze) { if (Math.random() < dt * 6) S.fx.add({ x: e.x, y: 2, z: e.z, vy: .5, g: 0, c: 0x7df0dc, s: .1, d: .6 }); continue; } if (e.k != 'core') e.m.scale.y = 1 + Math.sin(this.t * 3 + e.x) * .025; e.cd -= dt; if (e.cd <= 0 && !this.over) { let b = null, bd = e.rg; for (const u of live) if (u.hp > 0) { const d = Math.hypot(u.x - e.x, u.z - e.z); if (d < bd) { bd = d; b = u; } } if (b) { e.cd = e.rate; this.shoot(e, b, e.dps * e.rate, e.sp || 0, { nube: 0xffe14a, casino: 0xffc545, parl: 0x8fe0ff, cristal: 0xff5c86 }[this.def.th], e.sp ? .24 : .13, e.sp ? 3 : .3, 1); if (Math.random() < .5) sfx('zap'); } } }
    for (let i = this.P.length - 1; i >= 0; i--) { const p = this.P[i]; p.t += dt; const k = Math.min(1, p.t / p.d); if (p.b.hp > 0 && !p.b.dead) { p.x1 = p.b.x; p.z1 = p.b.z; } p.m.position.set(p.x0 + (p.x1 - p.x0) * k, p.y0 + (.7 - p.y0) * k + Math.sin(k * Math.PI) * p.arc, p.z0 + (p.z1 - p.z0) * k); if (k >= 1) { this.P.splice(i, 1); S.scene.remove(p.m); if (p.sp) { S.fx.burst(p.x1, .4, p.z1, 14, [p.c, 0xffffff], { k: 3, d: .4 }); if (p.foe) { for (const u of live) if (Math.hypot(u.x - p.x1, u.z - p.z1) < p.sp) this.hurtU(u, p.dmg); } else for (const e of this.E) if (!e.dead && Math.hypot(e.x - p.x1, e.z - p.z1) - e.r < p.sp * .6) this.hurtE(e, p.dmg); } else p.foe ? this.hurtU(p.b, p.dmg) : this.hurtE(p.b, p.dmg); } }
    if (!this.over) { const none = this.started && !this.U.some(u => u.hp > 0 && !u.d.heal) && !Object.keys(this.army).some(k => this.army[k] > 0 && !UNITS[k].heal) && !this.heroes.some(h => !this.heroOut[h]) && !this.P.length; if (this.pct >= 100 || this.left <= 0 || none) { this.over = .001; if (this.stars) sfx('fan'); } }
    else { this.over += dt; if (this.over > 1.8 && !this.fin) { this.fin = 1; this.done(this.stars, this.pct); } }
    this.ui.battleTick(this); S.fx.tick(dt); S.aim(dt);
  }
  pan(dx, dy) { const k = this.stage.dist * .4617 / view.h, s = Math.SQRT1_2, up = dy * k / .624, rt = dx * k; this.stage.tx = Math.max(-8, Math.min(8, this.stage.tx - rt * s - up * s)); this.stage.tz = Math.max(-8, Math.min(8, this.stage.tz + rt * s - up * s)); }
  zoom(k) { this.stage.dist = Math.max(20, Math.min(66, this.stage.dist * k)); }
  render() { this.stage.render(); }
  free() { this.stage.free(); }
}
const ball = new T.IcosahedronGeometry(1, 1);

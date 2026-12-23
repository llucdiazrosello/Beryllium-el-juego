"""Convierte arte/piezas.json en modelos .glb con texturas y luz horneadas en Blender (Cycles).
   uso: python hornear.py <salida> [filtro ...]     (con bpy==5.1.0; la 5.3.1 hornea mal)"""
import bpy, bmesh, json, math, os, sys, time, random
import numpy as np, cv2
from mathutils.bvhtree import BVHTree
from mathutils import Matrix, Vector, Euler, noise
HERE = os.path.dirname(os.path.abspath(__file__)); OUT = sys.argv[1]; FIL = sys.argv[2:]
D = json.load(open(HERE + '/piezas.json')); os.makedirs(OUT, exist_ok=True)
ZUP = Matrix(((1, 0, 0, 0), (0, 0, -1, 0), (0, 1, 0, 0), (0, 0, 0, 1)))
lin = lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4
rgb = lambda c: [lin((c >> s & 255) / 255) for s in (16, 8, 0)]
hexs = lambda *a: set(a)
WOOD = hexs(0xa8683a, 0xb9773f, 0x7a4a2c, 0x7a4630, 0x9a5b3c, 0x9a5b30, 0xb06a38, 0xc67a44, 0xc67a3b, 0xd89a54, 0x8d4a30, 0x5a3c1e, 0x6d3520, 0x7a4426, 0x8a5a30, 0x6b4028, 0xc98a4e, 0x8d3f2c, 0x6d2f22, 0x7a4a28, 0xb98a58, 0x8a5a3c)
METAL = hexs(0xb9c8cf, 0x7d8b90, 0x9fb4b8, 0xaebabd, 0x74888e, 0xc8d4d8, 0xc8d4da, 0x6b6f76, 0x3a3140, 0x2f3a44, 0x2f4a44, 0xe8eef0, 0x4a4652, 0x6a6674, 0x37304a, 0x2a2436)
GOLD = hexs(0xffc545, 0xffd05a, 0xffe08a); STONE = hexs(0xc9c2b4, 0xe4dccb, 0xd8cfbd, 0x8a8f98, 0xcfd6d6, 0xb8ae9e, 0x6b3a52, 0x5a4a5c, 0xa89a88, 0x8a8272)
BRICK = hexs(0xc4573f, 0xb4503c, 0xd2694c)
R = random.Random(7)

def mat_of(o, person):
    if o.get('mat'): return o['mat']
    c, k = o['c'], o['k']
    if o.get('glow'): return 'glow'
    if o.get('glass'): return 'glass'
    if k == 'gem': return 'gem'
    if k == 'leaf' or o.get('frond'): return 'leaf'
    if o.get('rock'): return 'rock'
    if person: return 'eye' if o.get('eye') else 'hair' if o.get('hair') else 'gold' if c in GOLD else 'metal' if c == 0xc8d4d8 else 'cloth'
    if o.get('eye') or o.get('shiny') or c == 0xe8243f and k in ('cyl', 'sph', 'cone'): return 'gloss'
    if c in GOLD: return 'gold'
    if c in BRICK: return 'brick'
    if c in WOOD: return 'wood'
    if c in METAL: return 'metal'
    if c in STONE: return 'stone'
    return 'plaster' if k == 'box' else 'cloth'
CLS = dict(glow='g', glass='l', gem='s', eye='s', gloss='s', gold='o', metal='s')

def material(kind, c):
    n = f'{kind}_{c:06x}'; m = bpy.data.materials.get(n)
    if m: return m
    m = bpy.data.materials.new(n); m.use_nodes = True; t = m.node_tree; N, L = t.nodes, t.links; N.clear()
    out = N.new('ShaderNodeOutputMaterial'); col = rgb(c)
    def mix(a, b, f, mode='MIX'):
        x = N.new('ShaderNodeMix'); x.data_type = 'RGBA'; x.blend_type = mode; x.clamp_result = True
        for s, v in ((x.inputs[0], f), (x.inputs[6], a), (x.inputs[7], b)):
            if hasattr(v, 'links'): L.new(v, s)
            else: s.default_value = v if not isinstance(v, (list, tuple)) else (*v[:3], 1)
        return x.outputs[2]
    def ramp(v, a, b, lo=0., hi=1.):
        x = N.new('ShaderNodeMapRange'); x.interpolation_type = 'SMOOTHSTEP'; L.new(v, x.inputs[0])
        for i, q in enumerate((a, b, lo, hi)): x.inputs[i + 1].default_value = q
        return x.outputs[0]
    def tex(scale, vec=None, det=3., rough=.5):
        x = N.new('ShaderNodeTexNoise'); x.inputs['Scale'].default_value = scale; x.inputs['Detail'].default_value = det; x.inputs['Roughness'].default_value = rough
        if vec: L.new(vec, x.inputs['Vector'])
        return x.outputs[0]
    k = lambda f: [min(1, v * f) for v in col]
    if kind == 'glow':
        e = N.new('ShaderNodeEmission'); e.inputs[0].default_value = (*col, 1); e.inputs[1].default_value = 1.15; L.new(e.outputs[0], out.inputs[0]); return m
    geo = N.new('ShaderNodeNewGeometry'); tc = N.new('ShaderNodeTexCoord'); ob = tc.outputs['Object']
    uv = N.new('ShaderNodeUVMap'); uv.uv_map = 'P'; at = N.new('ShaderNodeAttribute'); at.attribute_name = 'rnd'; rnd = at.outputs['Fac']
    def scaled(sx, sy): q = N.new('ShaderNodeMapping'); q.inputs['Scale'].default_value = (sx, sy, 1); L.new(uv.outputs[0], q.inputs[0]); return q.outputs[0]
    base = mix(k(.84), k(1.12), tex(2.2, ob))
    if kind == 'brick':
        b = N.new('ShaderNodeTexBrick'); L.new(uv.outputs[0], b.inputs['Vector']); b.inputs['Color1'].default_value = (*k(1.1), 1); b.inputs['Color2'].default_value = (*k(.74), 1); b.inputs['Mortar'].default_value = (*[v * .55 + .12 for v in col], 1)
        b.inputs['Scale'].default_value = 1; b.inputs['Brick Width'].default_value = .2; b.inputs['Row Height'].default_value = .088; b.inputs['Mortar Size'].default_value = .011; b.inputs['Mortar Smooth'].default_value = .3; base = mix(b.outputs[0], base, .25)
    elif kind == 'tile':
        b = N.new('ShaderNodeTexBrick'); b.offset = 0; L.new(uv.outputs[0], b.inputs['Vector']); b.inputs['Color1'].default_value = (*k(1.05), 1); b.inputs['Color2'].default_value = (*k(.92), 1); b.inputs['Mortar'].default_value = (*k(.62), 1); b.inputs['Scale'].default_value = 1; b.inputs['Brick Width'].default_value = .28; b.inputs['Row Height'].default_value = .28; b.inputs['Mortar Size'].default_value = .012; base = b.outputs[0]
    elif kind == 'wood':
        g = tex(1, scaled(1.6, 26), 4, .6); base = mix(k(.62), k(1.22), ramp(g, .3, .7)); base = mix(base, k(.5), ramp(tex(1, scaled(.8, 9), 2), .6, .68, 0, .5))
    elif kind in ('stone', 'marble'):
        v = tex(6, ob, 5, .65); base = mix(k(.8), k(1.12), ramp(v, .3, .7)); 
        if kind == 'marble': base = mix(k(1), k(.72), ramp(tex(1.6, ob, 8, .7), .49, .56, 0, .6))
        else: base = mix(base, k(.62), ramp(tex(16, ob, 2), .64, .74, 0, .6))
    elif kind == 'plaster': base = mix(base, k(.72), ramp(tex(4.5, ob, 6, .7), .55, .8, 0, .55))
    elif kind == 'roof': base = mix(k(.66), k(1.3), rnd); base = mix(base, k(.7), ramp(tex(5, ob), .55, .75, 0, .5))
    elif kind == 'leaf':
        v = N.new('ShaderNodeTexVoronoi'); v.inputs['Scale'].default_value = 15; L.new(ob, v.inputs['Vector']); up = N.new('ShaderNodeSeparateXYZ'); L.new(geo.outputs['Normal'], up.inputs[0])
        warm = [min(1, col[0] * 1.5 + .04), min(1, col[1] * 1.35 + .03), col[2] * .8]; base = mix(k(.5), warm, ramp(v.outputs['Distance'], .55, .05)); base = mix(mix(base, k(.42), .5), base, ramp(up.outputs[2], -.6, .5)); base = mix(base, warm, ramp(up.outputs[2], .5, 1, 0, .4))
    elif kind == 'rock': base = mix(k(.6), k(1.25), ramp(tex(3.5, ob, 6, .7), .3, .7)); base = mix(base, k(1.35), rnd)
    elif kind == 'gem':
        up = N.new('ShaderNodeSeparateXYZ'); L.new(uv.outputs[0], up.inputs[0]); base = mix(k(.42), k(1.1), rnd); base = mix(base, [min(1, col[0] + .2), min(1, col[1] + .32), min(1, col[2] + .36)], ramp(up.outputs[1], .45, 1.05, 0, .75))
    elif kind == 'hair': g = tex(1, scaled(30, 2.4), 3); base = mix(k(.62), k(1.4), ramp(g, .32, .68))
    elif kind == 'gold': base = mix(k(.75), [min(1, v * 1.2 + .06) for v in col], ramp(tex(4, ob), .3, .7))
    elif kind == 'metal': base = mix(k(.78), k(1.2), ramp(tex(1, scaled(2, 30), 3), .3, .7))
    elif kind in ('eye', 'soft', 'gloss'): base = mix(k(1), k(1), 0.)
    else: base = mix(k(.92), k(1.07), tex(5, ob))
    if kind not in ('eye', 'leaf', 'gem', 'soft'):  # cantos iluminados y rincones gastados
        bv = N.new('ShaderNodeBevel'); bv.samples = 4; bv.inputs[0].default_value = .022; d = N.new('ShaderNodeVectorMath'); d.operation = 'DOT_PRODUCT'; L.new(bv.outputs[0], d.inputs[0]); L.new(geo.outputs['Normal'], d.inputs[1])
        base = mix(base, [min(1, v * 1.35 + .05) for v in col], ramp(d.outputs['Value'], .985, .86, 0, .7 if kind != 'cloth' else .35))
    p = N.new('ShaderNodeBsdfDiffuse'); L.new(base, p.inputs[0]); sh = p.outputs[0]
    if kind in ('gem', 'eye'):
        e = N.new('ShaderNodeEmission'); L.new(base, e.inputs[0]); e.inputs[1].default_value = .75 if kind == 'gem' else .55; a = N.new('ShaderNodeAddShader'); L.new(sh, a.inputs[0]); L.new(e.outputs[0], a.inputs[1]); sh = a.outputs[0]
    L.new(sh, out.inputs[0]); return m

class Mesh:
    """acumula piezas en una sola malla con sus atributos"""
    def __init__(s, person=False): s.v, s.f, s.uv, s.m, s.r, s.pt, s.mats, s.person, s.blobs = [], [], [], [], [], [], [], person, {}
    def slot(s, mat):
        if mat not in s.mats: s.mats.append(mat)
        return s.mats.index(mat)
    def put(s, bm, M, mat, part, uvf=None, rnd=None):
        b0 = len(s.v); bm.verts.index_update(); bm.normal_update(); i = s.slot(mat); r0 = R.random() if rnd is None else rnd
        if uvf is None: uvf = boxuv(bm)
        for v in bm.verts: s.v.append(M @ v.co)
        flip = M.determinant() < 0
        for f in bm.faces:
            vs = list(f.verts); us = [uvf(v.co, f.normal) for v in vs]
            if flip: vs.reverse(); us.reverse()
            s.f.append([b0 + v.index for v in vs]); s.uv += us; s.m.append(i); s.r.append(r0(f) if callable(r0) else r0); s.pt.append(part)
        bm.free()

def boxuv(bm):
    if not bm.verts: return lambda c, n: (0, 0)
    mn = [min(v.co[i] for v in bm.verts) for i in range(3)]; mx = [max(v.co[i] for v in bm.verts) for i in range(3)]; dim = [b - a for a, b in zip(mn, mx)]
    def f(c, n):
        a = max(range(3), key=lambda i: abs(n[i])); o = [i for i in range(3) if i != a]
        if a != 1: h = o[0] if o[0] != 1 else o[1]; o = [h, 1]
        if dim[1] > dim[o[0]] * 1.4 and f.wood or (a == 1 and dim[2] > dim[0] and f.wood): o = o[::-1]
        return (c[o[0]], c[o[1]])
    f.wood = False; return f
cyluv = lambda r: (lambda c, n: (math.atan2(c.z, c.x) * r, c.y) if abs(n.y) < .8 else (c.x, c.z))

def lathe(bm, prof, n):  # perfil [(r,y)...] girado
    rings = []
    for r, y in prof: rings.append([bm.verts.new((math.cos(i / n * 2 * math.pi) * r, y, math.sin(i / n * 2 * math.pi) * r)) for i in range(n)] if r > 1e-5 else [bm.verts.new((0, y, 0))])
    for a, b in zip(rings, rings[1:]):
        for i in range(n):
            j = (i + 1) % n
            q = [a[i % len(a)], b[i % len(b)], b[j % len(b)], a[j % len(a)]]; q = list(dict.fromkeys(q))
            if len(q) > 2: bm.faces.new(q)
    if len(rings[0]) > 1: bm.faces.new(rings[0])
    if len(rings[-1]) > 1: bm.faces.new(rings[-1][::-1])

def scale_tile(bm, w, l, t, M):  # teja con el borde redondeado
    pts = [(-w / 2, l * .5), (w / 2, l * .5), (w / 2, -l * .18), (w * .3, -l * .43), (0, -l * .5), (-w * .3, -l * .43), (-w / 2, -l * .18)]
    top = [bm.verts.new(M @ Vector((x, t, y))) for x, y in pts]; bot = [bm.verts.new(M @ Vector((x, 0, y))) for x, y in pts]
    return [bm.faces.new(top)] + [bm.faces.new((top[i], bot[i], bot[(i + 1) % 7], top[(i + 1) % 7])) for i in range(2, 6)] + [bm.faces.new((top[1], bot[1], bot[2], top[2])), bm.faces.new((top[6], bot[6], bot[0], top[0]))]

def build(S, ops, part, off, tiles=True):
    T = Matrix.Translation(off); many = len(ops) > 60
    for o in ops:
        k, a, c = o['k'], o['a'], o['c']; mk = mat_of(o, S.person)
        if o.get('blob') and k == 'cyl':
            M = T @ Matrix.Translation(o['p']); q = bmesh.new(); lathe(q, [(0, 0), (a[1], 0), (a[0], a[2]), (0, a[2])], 24); bmesh.ops.recalc_face_normals(q, faces=q.faces); bmesh.ops.transform(q, matrix=M, verts=q.verts); S.blobs.setdefault((part, o['blob'], c, mk), []).append(q); continue
        if o.get('soft'): mk = 'soft'
        M = T @ Matrix.Translation(o['p']) @ Euler((o.get('rx', 0) or 0, o.get('ry', 0) or 0, o.get('rz', 0) or 0), 'ZXY').to_matrix().to_4x4()
        M = M @ Matrix.Diagonal((o.get('sx', 1), o.get('sy', 1), o.get('sz', 1), 1)); bm = bmesh.new(); uvf = None; rnd = None
        if k == 'box':
            w, h, d = a; bmesh.ops.create_cube(bm, size=1); bmesh.ops.transform(bm, matrix=Matrix.Translation((0, h / 2, 0)) @ Matrix.Diagonal((w, h, d, 1)), verts=bm.verts); r = min(o.get('r', .05), w / 2.05, h / 2.05, d / 2.05)
            if r > .004: bmesh.ops.bevel(bm, geom=bm.edges[:], offset=r, segments=2 if max(a) > .5 and r > .02 else 1, affect='EDGES', profile=.5)
            uvf = boxuv(bm); uvf.wood = mk == 'wood'
        elif k == 'cyl':
            r1, r2, h = a; n = o.get('n') or (20 if max(r1, r2) > .15 else 10); e = min(.03, h * .2, max(r1, r2) * .25)
            lathe(bm, [(0, 0), (max(r2 - e, .001), 0), (r2, e), (r1, h - e), (max(r1 - e, .001), h), (0, h)] if n > 6 and max(r1, r2) > .07 and mk != 'glow' else [(r2, 0), (r1, h)], n); uvf = cyluv(max(r1, r2))
        elif k == 'cone' and o.get('frond'):
            r, h = a; n = 11; P = []
            for i in range(n * 2): q = i / n / 2 * 2 * math.pi; rr = r * (1.04 if i % 2 == 0 else .74); P.append(bm.verts.new((math.cos(q) * rr, (-.12 if i % 2 == 0 else .05) * h, math.sin(q) * rr)))
            mid = [bm.verts.new((p.co.x * .52, h * .42, p.co.z * .52)) for p in P]; tip = bm.verts.new((0, h, 0)); bot = bm.verts.new((0, h * .12, 0))
            for i in range(2 * n): j = (i + 1) % (2 * n); bm.faces.new((P[i], mid[i], mid[j], P[j])); bm.faces.new((mid[i], tip, mid[j])); bm.faces.new((P[j], bot, P[i]))
        elif k == 'cone':
            r, h = a
            if tiles and not S.person and r >= .4 and not o.get('solid') and mk not in ('metal', 'gold'):
                lathe(bm, [(0, 0), (r * .97, 0), (0, h * .98)], 16); S.put(bm, M, material('plaster', c), part); bm = bmesh.new(); L = math.hypot(r, h); rows = max(3, round(L / .16)); al = math.atan2(h, r); rn = {}
                for i in range(rows):
                    f = (i + .35) / rows; rr = r * (1 - f); cnt = max(5, round(2 * math.pi * rr / .19)); 
                    for j in range(cnt):
                        q = (j + (i % 2) / 2) / cnt * 2 * math.pi; W = 2 * math.pi * (rr + .03) / cnt * 1.02
                        X = Matrix.Translation((math.cos(q) * rr, h * f, math.sin(q) * rr)) @ Matrix.Rotation(-q + math.pi / 2, 4, 'Y') @ Matrix.Rotation(al - .12, 4, 'X')
                        g = R.random()
                        for fc in scale_tile(bm, W, L / rows * 1.6, .035, X): rn[fc] = g
                mk = 'roof'; rnd = lambda f: rn.get(f, .5)
            else: lathe(bm, [(0, 0), (r, 0), (0, h)], o.get('n') or 14); uvf = cyluv(r)
        elif k in ('sph', 'dome', 'leaf'):
            r = a[0]
            if o.get('blob') or k == 'leaf':
                key = (part, o.get('blob') or 'leaf', c if k != 'leaf' or True else 0, mk); bmesh.ops.create_icosphere(bm, subdivisions=3, radius=r); bmesh.ops.transform(bm, matrix=M, verts=bm.verts); S.blobs.setdefault(key, []).append(bm); continue
            if o.get('rock'):
                bmesh.ops.create_icosphere(bm, subdivisions=2, radius=r); s0 = Vector((R.random() * 9, 0, 0))
                for v in bm.verts: v.co *= 1 + .5 * noise.noise(v.co * (1.4 / r) + s0); v.co.y *= .85
                rr = {f: R.random() for f in bm.faces}; rnd = lambda f: rr[f] * .5
            elif o.get('brain'):
                bmesh.ops.create_icosphere(bm, subdivisions=4, radius=r)
                for v in bm.verts: p = v.co * (1.6 / r); w = noise.noise(p) * 5; v.co *= 1 + .09 * abs(math.sin(p.x * 2.2 + p.y * 1.4 + w)) - .05
            else:
                n = 22 if r > .3 or o.get('eye') else 16 if r > .06 else 9; bmesh.ops.create_uvsphere(bm, u_segments=n, v_segments=max(6, n * 2 // 3), radius=r); bmesh.ops.rotate(bm, cent=(0, 0, 0), matrix=Matrix.Rotation(math.pi / 2, 3, 'X'), verts=bm.verts)
                if k == 'dome': bmesh.ops.delete(bm, geom=[v for v in bm.verts if v.co.y < -.01], context='VERTS')
            uvf = cyluv(r)
        elif k in ('tor', 'arc'):
            r, t = a; n = (22 if k == 'tor' else 9) if r > .05 else 9; m = 7 if t > .03 else 5; full = k == 'tor'; rings = []
            for i in range(n if full else n + 1):
                q = i / n * (2 * math.pi if full else math.pi); rings.append([bm.verts.new(((r + math.cos(p / m * 2 * math.pi) * t) * math.cos(q), (r + math.cos(p / m * 2 * math.pi) * t) * math.sin(q), math.sin(p / m * 2 * math.pi) * t)) for p in range(m)])
            for i in range(n):
                A, Bq = rings[i], rings[(i + 1) % len(rings)]
                for p in range(m): bm.faces.new((A[p], Bq[p], Bq[(p + 1) % m], A[(p + 1) % m]))
            if not full: bm.faces.new(rings[0]); bm.faces.new(rings[-1][::-1])
        elif k == 'gem':
            h, r = a; n = 6; g = {}; pr = [(r * .8, 0), (r, h * .55), (r * .96, h), (r * .4, h + r * .85), (0, h + r * 1.15)]; rings = [[bm.verts.new((math.cos(i / n * 2 * math.pi) * q, y, math.sin(i / n * 2 * math.pi) * q)) for i in range(n)] if q else [bm.verts.new((0, y, 0))] for q, y in pr]
            for A, Bq in zip(rings, rings[1:]):
                for i in range(n):
                    q = list(dict.fromkeys([A[i], Bq[i % len(Bq)], Bq[(i + 1) % len(Bq)], A[(i + 1) % n]])); f = bm.faces.new(q); g[f] = [.15, .75, .4, .95, .3, .6][i] * (1 if len(Bq) > 1 else 1.1)
            bm.faces.new(rings[0]); rnd = lambda f: min(1, g.get(f, .2)); H = h + r * 1.15; uvf = lambda co, nn: (0, co.y / H)
        elif k == 'tri':
            P = [Vector(p) for p in a]; A = [bm.verts.new(p + Vector((0, 0, .02))) for p in P]; Bq = [bm.verts.new(p - Vector((0, 0, .02))) for p in P]; bm.faces.new(A); bm.faces.new(Bq[::-1])
            for i in range(3): bm.faces.new((A[i], Bq[i], Bq[(i + 1) % 3], A[(i + 1) % 3]))
            if A[0].co.x > A[1].co.x or True: bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            mk = 'plaster'
        elif k == 'roof':
            w, h, d = a; A = [bm.verts.new(p) for p in ((-w / 2, 0, d / 2 - .06), (w / 2, 0, d / 2 - .06), (0, h, d / 2 - .06))]; Bq = [bm.verts.new((v.co.x, v.co.y, -v.co.z)) for v in A]; bm.faces.new(A); bm.faces.new(Bq[::-1])
            for i in range(3): bm.faces.new((A[i], Bq[i], Bq[(i + 1) % 3], A[(i + 1) % 3]))
            S.put(bm, M, material('plaster', 0xf2e4cc), part); bm = bmesh.new(); L = math.hypot(w / 2, h); al = math.atan2(h, w / 2); rows = max(3, round(L / .165)); cols = max(3, round(d / .185)); rn = {}
            for s in (-1, 1):
                for i in range(rows):
                    f = (i + .3) / rows
                    for j in range(cols + (i % 2)):
                        z = (j + .5 - (i % 2) / 2) / cols * d - d / 2; W = d / cols
                        if i % 2 and (j == 0 or j == cols): z += (.25 if j == 0 else -.25) * W; W *= .5
                        X = Matrix.Translation((s * w / 2 * (1 - f), h * f + .012, z)) @ Matrix.Rotation(s * math.pi / 2, 4, 'Y') @ Matrix.Rotation(al - .13, 4, 'X'); g = R.random()
                        for fc in scale_tile(bm, W * .97, L / rows * 1.55, .038, X): rn[fc] = g
            S.put(bm, M, material('roof', c), part, None, lambda f: rn.get(f, .5))
            for s in (-1, 1):  # tablas del hastial y remate
                for z in (-d / 2, d / 2):
                    bm = bmesh.new(); bmesh.ops.create_cube(bm, size=1); bmesh.ops.transform(bm, matrix=Matrix.Translation((s * w / 4, h / 2 - .03, z)) @ Matrix.Rotation(-s * al, 4, 'Z') @ Matrix.Diagonal((L * 1.03, .085, .06, 1)), verts=bm.verts); S.put(bm, M, material('wood', 0xf0dcb8), part)
            bm = bmesh.new(); n = max(3, round(d / .22))
            for i in range(n): q = bmesh.new(); lathe(q, [(.055, 0), (.066, d / n * 1.1)], 8); bmesh.ops.transform(q, matrix=Matrix.Translation((0, h + .02, i * d / n - d / 2)) @ Matrix.Rotation(math.pi / 2, 4, 'X'), verts=q.verts); S.put(q, M, material('roof', c), part)
        if len(bm.faces) == 0: continue
        S.put(bm, M, material(mk, c), part, uvf, rnd)

def fuse(S, budget):  # funde piezas orgánicas en una forma esculpida
    for (part, key, c, mk), L in S.blobs.items():
        me = bpy.data.meshes.new('t'); all_ = bmesh.new()
        for b in L: b.to_mesh(me); all_.from_mesh(me); b.free()
        all_.to_mesh(me); all_.free(); ob = bpy.data.objects.new('t', me); bpy.context.scene.collection.objects.link(ob); dim = max(ob.dimensions); vol = dim
        leaf = mk == 'leaf'; m = ob.modifiers.new('r', 'REMESH'); m.mode = 'VOXEL'; m.voxel_size = max(.008, dim / (34 if leaf else 46)); s = ob.modifiers.new('s', 'SMOOTH'); s.iterations = 3 if leaf else 9 if key != 'p' else 5; s.factor = .5
        dg = bpy.context.evaluated_depsgraph_get(); e = ob.evaluated_get(dg); m2 = bpy.data.meshes.new_from_object(e); bpy.data.objects.remove(ob); ob = bpy.data.objects.new('t', m2); bpy.context.scene.collection.objects.link(ob)
        if leaf or key == 'p' or key == 'q' or key.startswith('n'):
            q = bmesh.new(); q.from_mesh(m2); q.normal_update()
            for v in q.verts:
                p = v.co
                if leaf: v.co = p + v.normal * dim * .055 * (noise.noise(p * (7 / dim)) + .7 * noise.noise(p * (15 / dim)))
                elif key.startswith('n'): v.co = p + v.normal * dim * .03 * noise.noise(p * (5 / dim))
                else: v.co = p + v.normal * .011 * math.sin((math.atan2(p.x, p.z + .1) * 13) + 3 * noise.noise(p * 5))
            q.to_mesh(m2); q.free()
        tgt = budget if not leaf else max(120, int(700 * min(1, dim / 1.2)));  tgt = {'k': 900, 'p': 1100, 'b': 420}.get(key, tgt) if S.person else tgt
        d = ob.modifiers.new('d', 'DECIMATE'); d.ratio = min(1, tgt / max(1, len(m2.polygons) * 2)); dg = bpy.context.evaluated_depsgraph_get(); m3 = bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); bpy.data.objects.remove(ob)
        q = bmesh.new(); q.from_mesh(m3); S.put(q, Matrix.Identity(4), material(mk, c), part, cyluv(.25))

def scene():
    bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; s.render.engine = 'CYCLES'; s.cycles.device = 'CPU'; s.cycles.samples = 24; s.cycles.use_adaptive_sampling = False; s.cycles.max_bounces = 3; s.cycles.diffuse_bounces = 3; s.render.threads_mode = 'FIXED'; s.render.threads = int(os.environ.get('HILOS', 1)); s.view_settings.view_transform = 'Standard'
    w = bpy.data.worlds.new('w'); s.world = w; w.use_nodes = True; n = w.node_tree.nodes; bg = n['Background']; g = n.new('ShaderNodeTexGradient'); t = n.new('ShaderNodeTexCoord'); m = n.new('ShaderNodeMapping'); m.inputs['Rotation'].default_value = (0, math.pi / 2, 0); r = n.new('ShaderNodeValToRGB'); r.color_ramp.elements[0].color = (.62, .55, .6, 1); r.color_ramp.elements[1].color = (1.12, 1.14, 1.2, 1); r.color_ramp.elements[0].position = .2; r.color_ramp.elements[1].position = .85
    l = w.node_tree.links; sp = n.new('ShaderNodeSeparateXYZ'); mr = n.new('ShaderNodeMapRange'); mr.inputs[1].default_value = -1; l.new(t.outputs['Generated'], sp.inputs[0]); l.new(sp.outputs[2], mr.inputs[0]); l.new(mr.outputs[0], r.inputs[0]); l.new(r.outputs[0], bg.inputs[0]); bg.inputs[1].default_value = 1.0
    return s

def esquirlas(me, px):
    """islas de textura diminutas: toman el color de la isla vecina"""
    b = bmesh.new(); b.from_mesh(me); L = b.loops.layers.uv['A']; b.faces.ensure_lookup_table(); isl = {}; info = []
    for f in b.faces:
        if f in isl: continue
        i = len(info); st = [f]; isl[f] = i; F = []
        while st:
            g = st.pop(); F.append(g)
            for l in g.loops:
                for l2 in l.edge.link_loops:
                    h = l2.face
                    if h in isl or h.material_index != g.material_index: continue
                    a, c = (l, l.link_loop_next), (l2, l2.link_loop_next)
                    if a[0].vert is not c[0].vert: c = c[::-1]
                    if (a[0][L].uv - c[0][L].uv).length < 1e-5 and (a[1][L].uv - c[1][L].uv).length < 1e-5: isl[h] = i; st.append(h)
        ar = 0
        for g in F:
            u = [l[L].uv for l in g.loops]; ar += abs((u[1] - u[0]).cross(u[2] - u[0])) / 2
        info.append((F, ar * px * px))
    n = 0
    for i, (F, ar) in enumerate(info):
        if ar > 70: continue
        vs = {l.vert for g in F for l in g.loops}; cand = {}
        for v in vs:
            for l in v.link_loops:
                j = isl[l.face]
                if j != i and l.face.material_index == F[0].material_index and info[j][1] > 70: cand.setdefault(j, {})[v] = l[L].uv.copy()
        if not cand: continue
        m = cand[max(cand, key=lambda j: (len(cand[j]), info[j][1]))]; av = Vector((sum(u.x for u in m.values()) / len(m), sum(u.y for u in m.values()) / len(m))); n += 1
        for g in F:
            for l in g.loops: l[L].uv = m.get(l.vert, av)
    b.to_mesh(me); b.free()

OFF = lambda f: dict(body=(0, 0, 0), head=(0, .78, 0), aL=(-.25 * f, .685, 0), aR=(.25 * f, .685, 0), lL=(-.115, .31, 0), lR=(.115, .31, 0), tongue=(0, .86, .3))
def make(name, d):
    t0 = time.time(); sc = scene(); person = 'parts' in d; S = Mesh(person); R.seed(name)
    if person:
        names = list(d['parts']); off = OFF(d['f'])
        for i, p in enumerate(names): build(S, d['parts'][p], i, Vector(off[p]))
    else: names = ['m']; build(S, d['ops'], 0, Vector((0, 0, 0)))
    fuse(S, 160 if person else 1400)
    me = bpy.data.meshes.new(name); me.from_pydata([ZUP @ v for v in S.v], [], S.f); me.uv_layers.new(name='P').data.foreach_set('uv', [x for u in S.uv for x in u]); a = me.attributes.new('rnd', 'FLOAT', 'FACE'); a.data.foreach_set('value', S.r); a = me.attributes.new('part', 'INT', 'FACE'); a.data.foreach_set('value', S.pt)
    for m in S.mats: me.materials.append(m)
    me.polygons.foreach_set('material_index', S.m); me.validate(); ob = bpy.data.objects.new(name, me); sc.collection.objects.link(ob); bpy.context.view_layer.objects.active = ob; ob.select_set(True)
    b = bmesh.new(); b.from_mesh(me); bmesh.ops.triangulate(b, faces=b.faces[:]); bmesh.ops.dissolve_degenerate(b, dist=1e-5, edges=b.edges[:]); bmesh.ops.triangulate(b, faces=b.faces[:]); b.to_mesh(me); b.free()
    if not person and not d.get('nog'):  # caras contra el suelo: fuera
        b = bmesh.new(); b.from_mesh(me); b.normal_update(); bmesh.ops.delete(b, geom=[f for f in b.faces if f.normal.z < -.9 and max(v.co.z for v in f.verts) < .03], context='FACES'); b.to_mesh(me); b.free()
    b = bmesh.new(); b.from_mesh(me); b.normal_update(); T = BVHTree.FromBMesh(b); ND = 140 if person else 48; dirs = [Vector((math.cos(i * 2.39996) * math.sqrt(1 - z * z), math.sin(i * 2.39996) * math.sqrt(1 - z * z), z)) for i in range(ND) for z in [1 - 2 * (i + .5) / ND]]; dead = []
    gl = {i for i, m in enumerate(me.materials) if m.name.startswith('glass')}
    if not any(f.material_index in gl for f in b.faces):
        for f in b.faces:
            c = f.calc_center_median(); vis = False
            for q in [c] + [c.lerp(v.co, w) for v in f.verts for w in ((.45, .92) if person else (.88,))] + ([c.lerp((f.verts[i].co + f.verts[i - 1].co) / 2, .9) for i in range(len(f.verts))] if person else []):
                o = q + f.normal * .004
                for w in dirs:
                    if w.dot(f.normal) > .08 and T.ray_cast(o, w)[0] is None: vis = True; break
                if vis: break
            if not vis: dead.append(f)
        bmesh.ops.delete(b, geom=dead, context='FACES'); b.to_mesh(me)
    b.free()
    bpy.ops.object.shade_smooth_by_angle(angle=math.radians(38)) if hasattr(bpy.ops.object, 'shade_smooth_by_angle') else None
    me.uv_layers.new(name='A'); me.uv_layers.active = me.uv_layers['A']; me.uv_layers['A'].active_render = True; px = d.get('px', 512)
    bpy.ops.object.mode_set(mode='EDIT'); bpy.ops.mesh.select_all(action='SELECT'); bpy.ops.uv.smart_project(angle_limit=math.radians(82 if person else 62), island_margin=(5 if person else 2.4) / px, area_weight=.3, scale_to_bounds=False); bpy.ops.object.mode_set(mode='OBJECT')
    ground = None
    if not person and not d.get('nog'): bpy.ops.mesh.primitive_plane_add(size=30, location=(0, 0, -.002)); ground = bpy.context.object; g = bpy.data.materials.new('g'); g.use_nodes = True; g.node_tree.nodes['Principled BSDF'].inputs['Base Color'].default_value = (.4, .42, .3, 1); ground.data.materials.append(g); ground.select_set(False)
    glass = [m for m in S.mats if m.name.startswith('glass')]
    for m in glass: n = m.node_tree; n.nodes.clear(); o = n.nodes.new('ShaderNodeOutputMaterial'); tr = n.nodes.new('ShaderNodeBsdfTransparent'); n.links.new(tr.outputs[0], o.inputs[0])
    img = bpy.data.images.new('tex', px, px, float_buffer=True); 
    for m in S.mats: n = m.node_tree.nodes.new('ShaderNodeTexImage'); n.image = img; m.node_tree.nodes.active = n
    ob.select_set(True); bpy.context.view_layer.objects.active = ob; bpy.ops.object.bake(type='COMBINED', pass_filter={'DIFFUSE', 'DIRECT', 'INDIRECT', 'COLOR', 'EMIT'}, margin=0, use_clear=True)
    A = np.empty(px * px * 4, np.float32); img.pixels.foreach_get(A); A = A.reshape(px, px, 4); ok = ((A[:, :, 3] > .999) & (A[:, :, :3].sum(2) > 1e-4)).astype(np.uint8); er = cv2.erode(ok, np.ones((3, 3), np.uint8)); near = cv2.dilate(er, np.ones((5, 5), np.uint8)); vac = ~((er > 0) | ((ok > 0) & (near == 0))); _, lb = cv2.distanceTransformWithLabels(vac.astype(np.uint8), cv2.DIST_L2, 5, labelType=cv2.DIST_LABEL_PIXEL); tab = np.zeros((lb.max() + 1, 3), np.float32); tab[lb[~vac]] = A[:, :, :3][~vac]; A = tab[lb]; A = np.clip(np.power(np.maximum(A, 0), .86) * 1.22, 0, 1); A = np.where(A <= .0031308, A * 12.92, 1.055 * np.power(np.maximum(A, 1e-6), 1 / 2.4) - .055); A = (A * 255 + .5).astype(np.uint8)[::-1, :, ::-1].copy(); A = cv2.fastNlMeansDenoisingColored(A, None, 3, 4, 3, 9); cv2.imwrite(f'{OUT}/{name}.png', A)
    esquirlas(me, px)
    im2 = bpy.data.images.load(f'{OUT}/{name}.png'); bpy.data.images.remove(img)
    # clases de material para el juego
    CM = {}; idx = []
    def cm(k):
        if k not in CM: m = bpy.data.materials.new(k); m.use_nodes = True; n = m.node_tree; i = n.nodes.new('ShaderNodeTexImage'); i.image = im2; n.links.new(i.outputs[0], n.nodes['Principled BSDF'].inputs['Base Color']); CM[k] = (len(CM), m)
        return CM[k][0]
    old = [m.name.split('_')[0] for m in me.materials]; mi = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get('material_index', mi); new = np.array([cm(CLS.get(old[i], 'm')) for i in mi], np.int32); me.materials.clear()
    for k in CM: me.materials.append(CM[k][1])
    me.polygons.foreach_set('material_index', new); me.uv_layers.remove(me.uv_layers['P'])
    if ground: bpy.data.objects.remove(ground)
    if person:
        pt = np.empty(len(me.polygons), np.int32); me.attributes['part'].data.foreach_get('value', pt); objs = []
        for i, p in enumerate(names):
            q = ob.copy(); q.data = me.copy(); q.name = p; sc.collection.objects.link(q); b = bmesh.new(); b.from_mesh(q.data); b.faces.ensure_lookup_table(); bmesh.ops.delete(b, geom=[f for f in b.faces if pt[f.index] != i], context='FACES'); bmesh.ops.translate(b, verts=b.verts, vec=-(ZUP @ Vector(off[p]))); b.to_mesh(q.data); b.free(); objs.append(q)
        bpy.data.objects.remove(ob)
    for o in sc.objects: o.select_set(True)
    for o in sc.objects:
        for an in ('rnd', 'part'):
            if an in o.data.attributes: o.data.attributes.remove(o.data.attributes[an])
    bpy.ops.export_scene.gltf(filepath=f'{OUT}/{name}.glb', export_format='GLB', export_image_format='NONE' if False else 'AUTO', export_yup=True, export_apply=True, export_animations=False, export_attributes=False, export_tangents=False)
    print(f'OK {name} {len(S.f)} caras {time.time() - t0:.1f}s', flush=True)

PARTE = [int(v) for v in os.environ.get('PARTE', '0/1').split('/')]
for NI, n in enumerate(D):
    if NI % PARTE[1] != PARTE[0]: continue
    if FIL and not any(n.startswith(f) for f in FIL): continue
    if os.path.exists(f'{OUT}/{n}.glb') and not os.environ.get('REHACER'): continue
    try: make(n, D[n])
    except Exception as e:
        import traceback; print('FALLO', n, repr(e)[:300], traceback.format_exc()[-500:], flush=True)

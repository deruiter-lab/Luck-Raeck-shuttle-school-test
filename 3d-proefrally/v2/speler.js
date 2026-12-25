/* Speler in 3D: lichaam, gewrichten en houding.
   Lokaal assenstelsel van elke speler: +x = kijkrichting, +y = omhoog, +z = rechterkant. */
import * as THREE from 'three';
import { V, clamp, smooth, stof, maakHoofd, maakHand, maakSchoen, maakRacket, maakVogel, shirtTex, broekTex, sokTex, weefsel, ribbel, tapeTex, dataTex, mesh, bol, Bundel, rgb, KNIJP, POLS, ROK } from './uiterlijk.js';
export { clamp, smooth };
const PI = Math.PI, rad = PI / 180;
/* maten in meters (K = schaal van de spelers) */
export const K = 1.22;
/* de shuttle hangt met zijn rand tussen duim en wijsvinger; de zware dop trekt hem scheef, a = extra slinger */
export function hang(J, a = 0, k = 2) {
  const h = .42 + a, u = J.voor.clone().multiplyScalar(Math.sin(h)).add(V(0, Math.cos(h), 0)), e = J.voor.clone().multiplyScalar(-Math.cos(h)).add(V(0, Math.sin(h), 0));
  const p = J.tip.clone().addScaledVector(e, -ROK.r(.93) * k).addScaledVector(u, -(ROK.onder + (ROK.rand - ROK.onder) * .93) * k - .02); return { p, dir: u.negate() };
}
const THIGH = .34 * K, SHIN = .335 * K, UARM = .225 * K, FARM = .215 * K, ANKLE = .075 * K;
const HIPY = .71 * K, HIPW = .078 * K, SHW = .142 * K, TORSO = .36 * K, HEADR = .172 * K, RACKET = .49 * K, EIND = .034 * K; /* EIND: hand dicht bij het uiteinde van de steel */

/* vloeiende sleutelbeelden zonder doorschieten (monotone kubische interpolatie) */
export function track(keys) {
  const n = keys.length, m = keys[0][1].length, T = keys.map(k => k[0]), D = [];
  for (let c = 0; c < m; c++) {
    const y = keys.map(k => k[1][c]), d = [], s = [];
    for (let i = 0; i < n - 1; i++) d.push((y[i + 1] - y[i]) / (T[i + 1] - T[i]));
    for (let i = 0; i < n; i++) {
      if (i === 0 || i === n - 1 || d[i - 1] * d[i] <= 0) { s.push(0); continue; }
      const h0 = T[i] - T[i - 1], h1 = T[i + 1] - T[i], w1 = 2 * h1 + h0, w2 = h1 + 2 * h0;
      s.push((w1 + w2) / (w1 / d[i - 1] + w2 / d[i]));
    }
    D.push({ y, s });
  }
  return t => {
    if (t <= T[0]) return D.map(c => c.y[0]);
    if (t >= T[n - 1]) return D.map(c => c.y[n - 1]);
    let i = 0; while (t > T[i + 1]) i++;
    const h = T[i + 1] - T[i], u = (t - T[i]) / h, u2 = u * u, u3 = u2 * u;
    return D.map(({ y, s }) => (2 * u3 - 3 * u2 + 1) * y[i] + (u3 - 2 * u2 + u) * h * s[i] + (3 * u2 - 2 * u3) * y[i + 1] + (u3 - u2) * h * s[i + 1]);
  };
}

/* twee botten: geeft elleboog/knie en (begrensd) eindpunt */
export function ik(a, target, l1, l2, pole) {
  const d = target.clone().sub(a); let L = d.length(); d.normalize();
  L = clamp(L, Math.abs(l1 - l2) + .02, (l1 + l2) * .995);
  const end = a.clone().addScaledVector(d, L);
  const x = (l1 * l1 - l2 * l2 + L * L) / (2 * L), h = Math.sqrt(Math.max(0, l1 * l1 - x * x));
  const p = pole.clone().addScaledVector(d, -pole.dot(d)).normalize();
  return { mid: a.clone().addScaledVector(d, x).addScaledVector(p, h), end };
}

/* buis met ronde uiteinden die elk beeld opnieuw om het bot wordt gelegd: soepele armen, benen en mouwen */
export class Tube {
  constructor(mat, rings, plat = 0, cap = 3, seg = 16) {
    this.plat = plat;
    this.n = rings + cap * 2; this.r = rings; this.cap = cap; this.seg = seg;
    const g = this.g = new THREE.BufferGeometry(), N = this.n * (seg + 1), idx = [];
    g.setAttribute('position', this.p = new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    g.setAttribute('normal', this.q = new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    const uv = new Float32Array(N * 2); for (let i = 0; i < this.n; i++) for (let j = 0; j <= seg; j++) { const k = (i * (seg + 1) + j) * 2; uv[k] = j / seg; uv[k + 1] = 1 - clamp((i - cap) / (rings - 1), 0, 1); }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    for (let i = 0; i < this.n - 1; i++) for (let j = 0; j < seg; j++) { const a = i * (seg + 1) + j, b = a + seg + 1; idx.push(a, a + 1, b, b, a + 1, b + 1); }
    g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, mat); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
  }
  /* P = hartlijn, R = stralen, zij = vaste zijrichting (houdt strepen op hun plek), plooi = (ring, hoek) -> extra dikte */
  update(P, R, zij, plooi) {
    const { cap, seg, r } = this, C = [], A = [], N = [];
    const t0 = P[1].clone().sub(P[0]).normalize(), t1 = P[r - 1].clone().sub(P[r - 2]).normalize();
    for (let i = 0; i < cap; i++) { const a = i / cap * Math.PI / 2; C.push(P[0].clone().addScaledVector(t0, -Math.cos(a) * R[0] * (this.plat > 1 ? .04 : 1))); A.push(Math.sin(a) * R[0]); N.push(-Math.cos(a)); }
    for (let i = 0; i < r; i++) { C.push(P[i]); A.push(R[i]); N.push(0); }
    for (let i = cap - 1; i >= 0; i--) { const a = i / cap * Math.PI / 2; C.push(P[r - 1].clone().addScaledVector(t1, Math.cos(a) * R[r - 1] * (this.plat ? .04 : 1))); A.push(Math.sin(a) * R[r - 1]); N.push(Math.cos(a)); }
    let u = zij ? zij.clone() : Math.abs(t0.y) < .9 ? V(0, 1, 0) : V(1, 0, 0), k = 0;
    for (let i = 0; i < C.length; i++) {
      const t = i < cap ? t0 : i >= cap + r ? t1 : C[Math.min(i + 1, cap + r - 1)].clone().sub(C[Math.max(i - 1, cap)]).normalize();
      u = u.clone().addScaledVector(t, -u.dot(t)).normalize(); const v = t.clone().cross(u), cs = Math.sqrt(1 - N[i] * N[i]);
      for (let j = 0; j <= seg; j++) {
        const a = j / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), nx = u.x * c + v.x * s, ny = u.y * c + v.y * s, nz = u.z * c + v.z * s;
        const q = A[i] + (plooi ? plooi(clamp((i - cap) / (r - 1), 0, 1), a) * (A[i] / (R[clamp(i - cap, 0, r - 1)] || 1)) : 0); this.p.setXYZ(k, C[i].x + nx * q, C[i].y + ny * q, C[i].z + nz * q);
        this.q.setXYZ(k++, nx * cs + t.x * N[i], ny * cs + t.y * N[i], nz * cs + t.z * N[i]);
      }
    }
    this.p.needsUpdate = this.q.needsUpdate = true;
    if (plooi) this.vouw();
  }
  vouw() { const g = this.g, N = g.attributes.normal, s = this.seg + 1; g.computeVertexNormals(); for (let i = 0; i < this.n; i++) { const a = i * s, b = a + this.seg, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); } }
}
/* punten langs bot a-b-c met een ronde bocht bij het gewricht, van deel f0 tot f1 */
export function chain(a, b, c, n, f0 = 0, f1 = 1) {
  const l1 = a.distanceTo(b), l2 = b.distanceTo(c), L = l1 + l2, w = .055 * K, out = [];
  const at = s => s < l1 ? a.clone().lerp(b, s / l1) : b.clone().lerp(c, (s - l1) / l2);
  for (let i = 0; i < n; i++) {
    const s = (f0 + (f1 - f0) * i / (n - 1)) * L;
    if (Math.abs(s - l1) < w) { const u = (s - l1 + w) / (2 * w), p = at(l1 - w), q = at(l1 + w); out.push(p.multiplyScalar((1 - u) ** 2).addScaledVector(b, 2 * u * (1 - u)).addScaledVector(q, u * u)); }
    else out.push(at(s));
  }
  return out;
}
const radii = (tab, n) => Array.from({ length: n }, (_, i) => { const x = i / (n - 1) * (tab.length - 1), j = Math.min(tab.length - 2, Math.floor(x)); return (tab[j] + (tab[j + 1] - tab[j]) * smooth(x - j)) * K; });

/* romp: ringen tussen heup en schouders, draait en buigt dus echt mee */
class Torso {
  constructor(m) {
    const n = this.n = 26, s = this.s = 44, N = n * (s + 1), uv = new Float32Array(N * 2), idx = [];
    const g = this.g = new THREE.BufferGeometry();
    g.setAttribute('position', this.p = new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    for (let i = 0; i < n; i++) for (let j = 0; j <= s; j++) { const k = i * (s + 1) + j; uv[k * 2] = 1 - j / s; uv[k * 2 + 1] = i / (n - 1); }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < s; j++) { const a = i * (s + 1) + j, b = a + s + 1; idx.push(a, b, a + 1, b, b + 1, a + 1); }
    g.setAttribute('uv', new THREE.BufferAttribute(uv, 2)); g.setIndex(idx);
    this.mesh = new THREE.Mesh(g, m); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false;
    this.W = track([[0, [.146, .124]], [.02, [.157, .134]], [.08, [.153, .13]], [.34, [.129, .108]], [.68, [.143, .107]], [.82, [.147, .097]], [.9, [.122, .08]], [.955, [.08, .062]], [1, [.05, .048]]]);
  }
  update(hip, qh, chest, qc, draai, buig, zwaai) {
    const f = V(), r = V(), q = new THREE.Quaternion(), up = V(0, 1, 0).applyQuaternion(qh), uc = V(0, 1, 0).applyQuaternion(qc);
    let k = 0;
    const L = hip.distanceTo(chest), b1 = hip.clone().addScaledVector(up, L * .4), b2 = chest.clone().addScaledVector(uc, -L * .4);
    for (let i = 0; i < this.n; i++) {
      const v = i / (this.n - 1), w = 1 - v, [W0, D0] = this.W(v);
      const c = hip.clone().multiplyScalar(w * w * w).addScaledVector(b1, 3 * w * w * v).addScaledVector(b2, 3 * w * v * v).addScaledVector(chest, v * v * v);
      q.slerpQuaternions(qh, qc, smooth(v * 1.15)); f.set(1, 0, 0).applyQuaternion(q); r.set(0, 0, 1).applyQuaternion(q);
      for (let j = 0; j <= this.s; j++) {
        const a = j / this.s * Math.PI * 2 - Math.PI / 2, ca = Math.cos(a), sa = Math.sin(a), e = .86;
        /* plooien: diagonaal bij draaien, dwars bij buigen, en een losse zoom die nazwaait */
        const mid = Math.exp(-((v - .3) ** 2) / .035), pl = mid * (.0022 + .011 * Math.abs(draai)) * Math.sin(a * 5 + v * 24 * (draai >= 0 ? 1 : -1)) + mid * .012 * Math.max(0, buig) * Math.max(0, ca) * Math.sin(v * 46) + Math.exp(-v * 16) * .0055 * Math.sin(a * 6 + .7) * (1 + zwaai) + Math.exp(-((v - .77) ** 2) / .006) * .0035 * Math.sin(a * 4 + v * 40);
        const D = D0 + pl, W = W0 + pl;
        const x = Math.sign(ca) * Math.abs(ca) ** e * D * K, z = Math.sign(sa) * Math.abs(sa) ** e * W * K;
        this.p.setXYZ(k++, c.x + f.x * x + r.x * z, c.y + f.y * x + r.y * z, c.z + f.z * x + r.z * z);
      }
    }
    this.p.needsUpdate = true; this.g.computeVertexNormals();
    const N = this.g.attributes.normal, s = this.s + 1;                       // naad aan de zijkant gladmaken
    for (let i = 0; i < this.n; i++) { const a = i * s, b = a + this.s, x = N.getX(a) + N.getX(b), y = N.getY(a) + N.getY(b), z = N.getZ(a) + N.getZ(b), l = Math.hypot(x, y, z) || 1; N.setXYZ(a, x / l, y / l, z / l); N.setXYZ(b, x / l, y / l, z / l); }
  }
}

/* ---------- houding ---------- */
/* kanalen: heup-, borstdraaiing, voorover, opzij, hurken, spronghoogte, hand R, racketrichting, racketvlak, hand L (hand = vanaf de schouder, in borstrichting) */
export const READY = { hip: -8, chest: -10, lean: 13, side: 0, cr: .07, air: 0, rh: [.24, -.12, .02], rd: [.62, .75, -.2], rn: [1, 0, 0], lh: [.24, -.1, -.03], el: [-.35, -.8, .5], face: 0 };
const flat = p => [p.hip, p.chest, p.lean, p.side, p.cr, p.air, ...p.rh, ...p.rd, ...p.rn, ...p.lh, ...p.el, p.face];
export function poseTrack(list) {
  let prev = READY; const keys = list.map(([t, p]) => { prev = Object.assign({}, p.van === 'vorige' ? prev : READY, p); return [t, flat(prev)]; });
  return track(keys);
}

/* voeten: een lijst passen; elke voet staat stil tot hij aan de beurt is */
export function footwork(start, moves) {
  const pos = [[-99, start.x, start.z]], feet = { R: [], L: [] };
  const spot = (x, z, dir, o) => [x + dir * o[0] * K, z + dir * o[1] * K, o[2] || 0];
  const st = start.stance; for (const f of 'RL') feet[f].push({ t0: -99, t1: -98, p: spot(start.x, start.z, start.dir, st[f]) });
  const rootAt = t => { let i = pos.length - 1; while (i > 0 && t < pos[i][0]) i--; const a = pos[i]; if (a.length < 6) return [a[1], a[2]]; const u = smooth((t - a[0]) / (a[5] - a[0])); return [a[1] + (a[3] - a[1]) * u, a[2] + (a[4] - a[2]) * u]; };
  for (const m of moves) {
    const [x0, z0] = rootAt(m.t0); pos.push([m.t0, x0, z0, m.x, m.z, m.t1]);
    if (m.jump) { for (const f of 'RL') feet[f].push({ t0: m.t0 + .03, t1: m.t1 + (f === m.last ? .05 : 0), p: spot(m.x, m.z, start.dir, m.stance[f]), h: .02 }); continue; }
    const n = m.n, dt = (m.t1 - m.t0) / n; let f = n % 2 ? m.last : (m.last === 'R' ? 'L' : 'R');
    for (let i = 0; i < n; i++) {
      const t1 = m.t0 + (i + 1) * dt, last = i >= n - 2; let p;
      if (last) p = spot(m.x, m.z, start.dir, m.stance[f]);
      else { const [x, z] = rootAt(Math.min(m.t1, t1 + dt * .75)); p = spot(x, z, start.dir, [0, f === 'R' ? .1 : -.1, m.yaw || 0]); }
      feet[f].push({ t0: t1 - dt * .98, t1, p, h: m.h || .07 }); f = f === 'R' ? 'L' : 'R';
    }
  }
  const foot = (f, t) => { const L = feet[f]; let i = L.length - 1; while (i > 0 && t < L[i].t0) i--; const s = L[i]; if (t >= s.t1 || !i) return { x: s.p[0], z: s.p[1], yaw: s.p[2], y: 0, sw: 0 };
    const o = L[i - 1].p, u = (t - s.t0) / (s.t1 - s.t0), e = smooth(u); return { x: o[0] + (s.p[0] - o[0]) * e, z: o[1] + (s.p[1] - o[1]) * e, yaw: o[2] + (s.p[2] - o[2]) * e, y: Math.sin(u * Math.PI) * s.h * K, sw: Math.sin(u * Math.PI) }; };
  return { rootAt, foot };
}

export class Player {
  constructor(scene, c, dir, pose, feet) {
    /* langere spelers: alles wordt in eigen maat berekend en daarna als geheel vergroot */
    const sc = this.sc = c.schaal || 1; Object.assign(this, { c, dir, pose, feet });
    const h = o => stof(Object.assign({ color: c.skin, roughness: .52, envMapIntensity: .7 }, o), .3, .13), wv = (rx, ry) => ({ bumpMap: dataTex(weefsel, rx, ry), bumpScale: .55 }), M = this.M = {
      huid: h(), huidKleur: h({ color: '#fff', vertexColors: true }), lid: h({ color: c.lid }), lidOm: h({ side: THREE.DoubleSide }), blos: h({ color: c.blush }), lip: h({ color: c.lip, roughness: .42 }), wimper: stof({ color: c.wimper, roughness: .5 }, 0),
      haar: stof({ color: '#fff', vertexColors: true, roughness: .46, envMapIntensity: .8 }, .22), badstof: stof({ color: '#fff', vertexColors: true, roughness: .95 }, .3), zool: stof({ color: '#fff', vertexColors: true, roughness: .6 }, .1), schoen: stof({ color: '#fff', vertexColors: true, roughness: .42 }, .15), kraag: stof({ color: c.shirt2, roughness: .9 }, .2),
      lak: stof({ color: '#fff', vertexColors: true, roughness: .2, metalness: .15 }, .12), lakDonker: stof({ color: '#15163c', roughness: .4 }, .1), snaar: new THREE.MeshStandardMaterial({ color: '#fff' }), grip: stof({ color: c.grip, roughness: .85, bumpMap: dataTex(tapeTex, 1, 1), bumpScale: 2 }, .15),
      shirt: stof(Object.assign({ map: shirtTex(c, c.logo), roughness: .78 }, wv(46, 26)), .22), mouw: stof(Object.assign({ color: c.shirt, roughness: .78 }, wv(16, 8)), .22), boord: stof({ color: '#fff', roughness: .85 }, .2), broek: stof(Object.assign({ map: broekTex(c), roughness: .85 }, wv(20, 10)), .3), zit: stof({ color: c.broek, roughness: .85 }, .3), binnen: stof({ color: '#0a0b2c' }, 0),
      sok: stof({ map: sokTex(c), roughness: .95, bumpMap: dataTex(ribbel, 5, 1), bumpScale: 1.4 }, .3), polsband: stof({ color: '#fff', roughness: 1, bumpMap: dataTex(ribbel, 1, 8), bumpScale: 1 }, .35) };
    const G = this.root = new THREE.Group(); G.scale.setScalar(sc); scene.add(G);
    const T = (m, n, p) => { const t = new Tube(m, n, p); G.add(t.mesh); return t; };
    this.torso = new Torso(M.shirt); G.add(this.torso.mesh);
    this.arm = { R: T(M.huid, 20), L: T(M.huid, 20) }; this.slv = { R: T(M.mouw, 10, 1), L: T(M.mouw, 10, 1) }; this.cuf = { R: T(M.boord, 5, 2), L: T(M.boord, 5, 2) };
    this.leg = { R: T(M.huid, 24), L: T(M.huid, 24) }; this.shr = { R: T(M.broek, 14, 1), L: T(M.broek, 14, 1) }; this.sock = { R: T(M.sok, 10, 2), L: T(M.sok, 10, 2) };
    this.wrist = T(M.polsband, 4, 2); this.neck = T(M.huid, 5); this.kraag = mesh(G, new THREE.TorusGeometry(.054 * K, .0125 * K, 12, 44), M.boord, null, [.98, 1.08, 1.15]);
    this.seat = mesh(G, bol, M.zit, null, [.1 * K, .105 * K, .128 * K]);
    this.shoe = { R: maakSchoen(c, K, M), L: maakSchoen(c, K, M) }; G.add(this.shoe.R, this.shoe.L);
    this.hand = { R: new THREE.Group(), L: new THREE.Group() }; for (const s of 'RL') { G.add(this.hand[s]); const a = mesh(this.hand[s], maakHand(c, K, s === 'R' ? 'greep' : 'los'), M.huidKleur); if (s === 'L') { this.los = a; this.knijp = mesh(this.hand[s], maakHand(c, K, 'knijp'), M.huidKleur); this.knijp.visible = false; this.vuist = mesh(this.hand[s], maakHand(c, K, 'greep'), M.huidKleur); this.vuist.visible = false; this.boks = mesh(this.hand[s], maakHand(c, K, 'boks'), M.huidKleur); this.boks.visible = false; } }
    this.racket = maakRacket(c, K, RACKET, M); G.add(this.racket);
    this.head = maakHoofd(c, HEADR, M); G.add(this.head.g);
    this.head.g.scale.setScalar(c.hoofd || 1);
    if (c.brace) { this.brace = T(stof({ color: '#17171c', roughness: .92, bumpMap: dataTex(ribbel, 3, 1), bumpScale: 1.2 }, .3), 14, 1); this.knieschijf = mesh(G, new THREE.TorusGeometry(.021 * K, .0055 * K, 10, 28), stof({ color: '#5a5a62', roughness: .6 }, .2)); }
    if (c.vogel) { this.vogel = maakVogel(HEADR * .4); G.add(this.vogel.g); }
    if (c.style === 'pony') { const st = stof({ color: c.hair, roughness: .46, envMapIntensity: .8 }, .22); this.tail = T(st, 14); this.tp = null; this.strik = mesh(G, new THREE.TorusGeometry(.024 * K, .0105 * K, 12, 24), stof({ color: c.shirt, roughness: .8 }, .25)); }
  }
  /* alle gewrichten op tijd t, in wereldcoördinaten */
  solve(t) { return this.wereld(this.lokaal(t)); }
  wereld(J) {
    const s = this.sc; if (s === 1) return J; const v = q => q.clone().multiplyScalar(s), F = {}; for (const f of 'RL') F[f] = { ...J.F[f], x: J.F[f].x * s, y: J.F[f].y * s, z: J.F[f].z * s };
    return { ...J, F, air: J.air * s, hipC: v(J.hipC), blade: v(J.blade), lhand: v(J.lhand), tip: v(J.tip) };
  }
  voet(f, t) { const q = this.feet.foot(f, t); return this.sc === 1 ? q : { ...q, x: q.x / this.sc, z: q.z / this.sc }; }
  /* dezelfde gewrichten in de eigen maat van de speler */
  lokaal(t) {
    const p = this.pose(t), d = this.dir, base = new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), d > 0 ? 0 : Math.PI), W = (x, y, z) => V(x, y, z).multiplyScalar(K);
    const [hip, chest, lean, side, cr, air] = p, [rx, rz] = this.feet.rootAt(t).map(v => v / this.sc), F = { R: this.voet('R', t), L: this.voet('L', t) };
    const gait = (F.L.x - F.R.x) * d, sway = clamp(gait * 9, -10, 10) * Math.max(F.L.sw, F.R.sw);
    const qh = base.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(side * rad * .4, hip * rad, -lean * rad * .35, 'YXZ')));
    const qc = base.clone().multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(side * rad, (chest + sway) * rad, -lean * rad, 'YXZ')));
    /* bekken zakt zo ver als de benen vragen */
    let y = HIPY - cr * K; const maxL = (THIGH + SHIN) * .985;
    const ank = {}; for (const s of 'RL') {
      const f = F[s], sg = s === 'R' ? 1 : -1, back = Math.max(0, (rx - f.x) * d - .2 * K), front = Math.max(0, (f.x - rx) * d - .3 * K);
      f.pitch = clamp(back * 1.9, 0, 1.0) * (1 - f.sw * .3) + f.sw * .35 + (air > .02 ? .5 * clamp(air / .12, 0, 1) : 0) - (f.sw > 0 ? front * .8 : 0);
      ank[s] = V(f.x, ANKLE + f.y + air * K + Math.max(0, Math.sin(f.pitch)) * .1 * K, f.z);
      const hx = V(0, 0, sg * HIPW).applyQuaternion(qh), dh = Math.hypot(f.x - rx - hx.x, f.z - rz - hx.z);
      y = Math.min(y, Math.sqrt(Math.max(.05, maxL * maxL - dh * dh)) + ank[s].y - air * K);
    }
    const hipC = V(rx, y + air * K, rz), J = { hipC, qh, qc, F, ank, leg: {}, air };
    for (const s of 'RL') { const a = V(0, -.015 * K, (s === 'R' ? 1 : -1) * HIPW).applyQuaternion(qh).add(hipC), pole = V(1, .1, (s === 'R' ? .22 : -.22)).applyQuaternion(qh.clone().slerp(base, .5)); const k = ik(a, ank[s], THIGH, SHIN, pole); J.leg[s] = [a, k.mid, k.end]; }
    const mid = new THREE.Quaternion().slerpQuaternions(qh, qc, .6); J.top = hipC.clone().add(V(0, TORSO, 0).applyQuaternion(mid));
    const v3 = i => V(p[i], p[i + 1], p[i + 2]);
    J.draai = (chest + sway - hip) * rad; J.buig = lean * rad; J.shR = V(-.005 * K, -.055 * K, SHW).applyQuaternion(qc).add(J.top); J.shL = V(-.005 * K, -.055 * K, -SHW).applyQuaternion(qc).add(J.top);
    const aR = ik(J.shR, v3(6).multiplyScalar(K).applyQuaternion(qc).add(J.shR), UARM, FARM, v3(18).applyQuaternion(qc));
    const aL = ik(J.shL, v3(15).multiplyScalar(K).applyQuaternion(qc).add(J.shL), UARM, FARM, V(-.3, -.8, -.45).applyQuaternion(qc));
    J.armR = [J.shR, aR.mid, aR.end]; J.armL = [J.shL, aL.mid, aL.end];
    J.rd = v3(9).normalize().applyQuaternion(qc);
    /* een hand kan het racket niet terug langs de onderarm laten wijzen: begrens de hoek tussen onderarm en steel zacht op 108 graden */
    { const f = J.onder = aR.end.clone().sub(aR.mid).normalize(), g = Math.acos(clamp(J.rd.dot(f), -1, 1)), A = 1.48, B = 1.885; J.HOEK = g * 57.3; if (g > A) { const n = A + (B - A) * (1 - Math.exp(-(g - A) / (B - A))), q = J.rd.clone().addScaledVector(f, -J.rd.dot(f)); if (q.length() < .02) q.set(0, 0, 1).applyQuaternion(qc).addScaledVector(f, -f.z); q.normalize(); J.rd.copy(f).multiplyScalar(Math.cos(n)).addScaledVector(q, Math.sin(n)); } } J.rn = v3(12).applyQuaternion(qc); J.rn.addScaledVector(J.rd, -J.rn.dot(J.rd)).normalize();
    J.rack = aR.end.clone().addScaledVector(aR.end.clone().sub(aR.mid).normalize(), .02 * K); 
    /* het blad blijft boven de vloer: kantel de steel zo ver omhoog als nodig */
    { const L = RACKET + EIND, r0 = J.rd.clone(), n0 = J.rn.clone(), h = V(r0.x, 0, r0.z), W = V(); if (h.length() < .05) h.set(0, 0, .05).applyQuaternion(qc).setY(0); h.normalize();
      const zet = y => { J.rd.copy(h).multiplyScalar(Math.sqrt(1 - y * y)).y = y; J.rn.copy(n0).addScaledVector(J.rd, -n0.dot(J.rd)).normalize(); }, laag = () => { W.copy(J.rd).cross(J.rn); return J.rack.y + L * J.rd.y - Math.hypot(.142 * K * J.rd.y, .115 * K * W.y); };
      if (laag() < .03) { let a = r0.y, b = .6; for (let i = 0; i < 16; i++) { const m = (a + b) / 2; zet(m); laag() < .03 ? a = m : b = m; } zet(b); } }
    J.blade = J.rack.clone().addScaledVector(J.rd, RACKET + EIND); J.face = p[21];
    /* knijpgreep: pols hangt, vingers wijzen omlaag; tip = de plek tussen duim en wijsvinger, voor = kant waar de shuttle hangt */
    J.voor = V(1, 0, 0).applyQuaternion(qc); J.voor.y = 0; J.voor.normalize(); { const Yh = J.voor.clone().multiplyScalar(-.03).add(V(0, -1, 0)).normalize(), Xh = J.voor.clone().negate(); Xh.addScaledVector(Yh, -Xh.dot(Yh)).normalize(); J.knijpQ = new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(Xh, Yh, Xh.clone().cross(Yh))); }
    J.tip = aL.end.clone().add(V(KNIJP[0] - POLS[0], KNIJP[1] - POLS[1], KNIJP[2]).multiplyScalar(.001 * K).applyQuaternion(J.knijpQ));
    J.lhand = aL.end.clone().addScaledVector(aL.end.clone().sub(aL.mid).normalize(), .055 * K);
    return J;
  }
  apply(t, look, dt) {
    look = look.clone().divideScalar(this.sc);
    const J = this.lokaal(t), basis = (y, x) => { const Y = y.clone().normalize(), X = x.clone().addScaledVector(Y, -x.dot(Y)).normalize(); return new THREE.Quaternion().setFromRotationMatrix(new THREE.Matrix4().makeBasis(X, Y, X.clone().cross(Y))); };
    this.torso.update(J.hipC.clone().add(V(0, -.055 * K, 0).applyQuaternion(J.qh)), J.qh, J.top, J.qc, J.draai, J.buig, clamp((dt > 0 ? J.hipC.distanceTo(this.vh || J.hipC) / dt : 0) * .4, 0, 1.6)); this.vh = J.hipC.clone();
    this.seat.position.copy(J.hipC).add(V(0, -.035 * K, 0).applyQuaternion(J.qh)); this.seat.quaternion.copy(J.qh);
    for (const s of 'RL') {
      const a = J['arm' + s], l = J.leg[s];
      const zij = V(0, 0, s === 'R' ? 1 : -1).applyQuaternion(J.qh), bocht = clamp(1 - a[0].distanceTo(a[2]) / (UARM + FARM), 0, 1), knie = clamp(1 - l[0].distanceTo(l[2]) / (THIGH + SHIN), 0, 1);
      this.arm[s].update(chain(...a, 20), radii(s === 'L' && this.doe && this.doe.knijp && this.doe.knijp(t) ? [.043, .046, .0415, .036, .0395, .0365, .0285, .0215] : [.043, .046, .0415, .036, .0405, .0385, .031, .026], 20));
      this.slv[s].update(chain(...a, 10, 0, .315), radii([.048, .057, .062, .066], 10), null, (v, h) => (v * .0016 + .0018 * bocht) * K * Math.sin(h * 5 + v * 9) * Math.min(1, v * 2));
      this.cuf[s].update(chain(...a, 5, .285, .323), radii([.0655, .069, .0695, .069, .066], 5));
      const kuit = chain(...l, 24, .1), ach = V(-1, 0, 0).applyQuaternion(J.qh); kuit.forEach((q, i) => q.addScaledVector(ach, .013 * K * Math.exp(-((.1 + i / 23 * .9 - .67) ** 2) / .012)));
      this.leg[s].update(kuit, radii([.07, .069, .062, .052, .0485, .0535, .0555, .045, .034, .031], 24));
      this.shr[s].update(chain(...l, 14, .01, .36), radii([.078, .088, .093, .097], 14), zij, (v, h) => (.0012 + v * .0042 + knie * .004 * (1 - v)) * K * Math.sin(h * 4 + 1 + v * 5));
      this.sock[s].update(kuit.slice(15).length ? chain(...l, 10, .72, 1).map((q, i) => q.addScaledVector(ach, .013 * K * Math.exp(-(((.72 + i / 9 * .28) - .67) ** 2) / .012))) : [], radii([.0555, .054, .046, .0385, .037, .037], 10), zij);
      const sh = this.shoe[s], f = J.F[s]; sh.position.copy(l[2]).add(V(0, -.012 * K, 0)); sh.rotation.set(0, (this.dir > 0 ? 0 : Math.PI) - f.yaw * rad, 0, 'YXZ'); sh.rotateZ(-f.pitch);
      const h = this.hand[s]; h.position.copy(a[2]); if (s === 'R') { h.position.copy(J.rack); /* de hand volgt de onderarm: knokkels in het verlengde van de arm, duimkant naar het blad */
        const z = J.onder.clone().addScaledVector(J.rd, -J.onder.dot(J.rd)), z0 = J.rn.clone().cross(J.rd); z.addScaledVector(z0, .12 * (z.dot(z0) < 0 ? -1 : 1)).normalize(); h.quaternion.copy(basis(J.rd, J.rd.clone().cross(z))); } else h.quaternion.copy(basis(a[2].clone().sub(a[1]), V(1, 0, 0).applyQuaternion(J.qc)));
    }
    if (this.knijpt = !!(this.doe && this.doe.knijp && this.doe.knijp(t))) this.hand.L.quaternion.copy(J.knijpQ);
    if (this.brace) {                                                           // kniebrace om de rechterknie
      const l = J.leg.R, ach = V(-1, 0, 0).applyQuaternion(J.qh), P = chain(...l, 14, .385, .61).map((q, i) => q.addScaledVector(ach, .013 * K * Math.exp(-((.385 + i / 13 * .225 - .67) ** 2) / .012)));
      this.brace.update(P, radii([.0625, .061, .0575, .056, .057, .0605, .0625], 14), V(0, 0, 1).applyQuaternion(J.qh));
      const as = l[2].clone().sub(l[0]).normalize(), voor = V(1, 0, 0).applyQuaternion(J.qh); voor.addScaledVector(as, -voor.dot(as)).normalize();
      this.knieschijf.position.copy(P[7]).addScaledVector(voor, .0565 * K); this.knieschijf.quaternion.setFromUnitVectors(V(0, 0, 1), voor);
    }
    this.kraag.position.copy(J.top).add(V(.004 * K, -.012 * K, 0).applyQuaternion(J.qc)); this.kraag.quaternion.copy(J.qc).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(PI / 2, -.2, 0)));
    this.racket.position.copy(J.rack).addScaledVector(J.rd, this.schuif ? -this.schuif : EIND); this.los.visible = !(this.doe && this.doe.knijp && this.doe.knijp(t)); this.knijp.visible = !this.los.visible; this.vuist.visible = !!(this.doe && this.doe.vuist); if (this.vuist.visible) { this.los.visible = this.knijp.visible = false; this.hand.L.position.copy(J.lhand); this.hand.L.quaternion.copy(basis(V(0, 1, 0), J.voor)); } this.boks.visible = !!(this.doe && this.doe.boks && this.doe.boks(t)); if (this.boks.visible) { /* knokkels in het verlengde van de onderarm, duim boven */ this.los.visible = this.knijp.visible = false; const ar = J.armL[2].clone().sub(J.armL[1]).normalize(); this.hand.L.position.copy(J.armL[2]); this.hand.L.quaternion.copy(basis(ar, ar.clone().cross(V(0, 1, 0)))); } this.racket.quaternion.copy(basis(J.rd, J.rn));
    this.wrist.update(chain(...J.armR, 4, .85, .94), radii([.034, .036, .034], 4));
    /* hoofd kijkt naar de shuttle */
    const H = this.head, hp = J.top.clone().add(V(.012 * K, HEADR * 1.06 * (this.c.hoofd || 1), 0).applyQuaternion(J.qc)), inv = (this.dir > 0 ? 0 : Math.PI), dl = look.clone().sub(hp).applyAxisAngle(V(0, 1, 0), -inv);
    const yaw = clamp(Math.atan2(-dl.z, dl.x) / rad, -58, 58), pit = clamp(Math.atan2(dl.y, Math.hypot(dl.x, dl.z)) / rad, -32, 42);
    const k = this.hy == null || dt < 0 ? 1 : 1 - Math.exp(-dt * 14); this.hy = (this.hy || 0) + (yaw - (this.hy || 0)) * k; this.hpi = (this.hpi || 0) + (pit - (this.hpi || 0)) * k;
    H.g.position.copy(hp); H.g.rotation.set(0, inv + this.hy * .8 * rad, 0, 'YXZ'); H.g.rotateZ(this.hpi * .75 * rad);
    this.neck.update([...[-.05, -.02, .01, .035, .06].map(y => J.top.clone().add(V(.004 * K, y * K, 0).applyQuaternion(J.qc)))], radii([.052, .046, .043], 5));
    const bl = ((t * 1000 + (this.dir > 0 ? 0 : 1300)) % 3100) / 140, blink = this.doe && this.doe.slaap && this.doe.slaap(t) ? .02 : bl < 1 ? 1 - Math.sin(bl * Math.PI) * .92 : 1;
    const f = J.face, open = clamp(f, 0, 1), sip = f < 0 ? clamp(-f, 0, 1) : 0, py = clamp((pit - this.hpi * .75) * .75, -15, 13) * rad, yy = clamp((yaw - this.hy * .8) * .8, -19, 19) * rad;
    H.ogen.forEach(o => { o.kijk.rotation.set(0, yy + o.s * .2, py, 'YXZ'); const wijd = .7 + open * .1 - sip * .2 + py * .35, dicht = -.5; o.lid.rotation.z = dicht + (wijd - dicht) * blink; o.lid.rotation.x = o.s * (-.06 + sip * .22);
      o.br.position.y = HEADR * (open * .05 + (1 - blink) * -.02 - sip * .01); o.br.rotation.x = o.s * (sip * .2 - open * .05); });
    H.zetMond(sip ? -.9 * sip : 1 - open * .35, open < .1 ? 0 : open);
    if (this.vogel) {                                                           // vogeltje vliegt rondjes om het hoofd, en ruimer als de armen omhoog gaan
      const a = t / 2.6 * PI * 2, op = smooth((Math.max(J.armR[2].y, J.armL[2].y) - hp.y) / (HEADR * 1.4)), r = HEADR * (1.5 + op * 1.1), v = this.vogel;
      v.g.position.set(hp.x + Math.cos(a) * r, hp.y + HEADR * (1.12 + op * .3 + .07 * Math.sin(a * 3)), hp.z + Math.sin(a) * r); v.g.rotation.set(0, -a - PI / 2, 0, 'YXZ'); v.g.rotateX(.22);
      v.vleugels.forEach(w => { w.o.rotation.x = -w.s * (.25 + .75 * Math.sin(t * 28)); });
    }
    if (this.tail) {                                                            // staart zwiept na
      const a = V(-HEADR * 1.02, HEADR * .42, 0).applyQuaternion(H.g.quaternion).add(hp), back = V(-1, -.15, 0).applyQuaternion(H.g.quaternion), n = 14, l = .0235 * K;
      if (!this.tp || dt < 0) { this.tp = Array.from({ length: n }, (_, i) => a.clone().addScaledVector(back, Math.min(i, 3) * l).add(V(0, -Math.max(0, i - 3) * l, 0))); this.tv = this.tp.map(q => q.clone()); }
      const steps = 2, h = clamp(dt, 0, .04) / steps; for (let q = 0; q < steps; q++) {
        for (let i = 2; i < n; i++) { const v = this.tp[i].clone().sub(this.tv[i]).multiplyScalar(.93); this.tv[i].copy(this.tp[i]); this.tp[i].add(v).add(V(0, -9 * h * h, 0)); }
        this.tp[0].copy(a); this.tp[1].copy(a).addScaledVector(back, l);
        for (let r = 0; r < 4; r++) for (let i = 2; i < n; i++) { const o = this.tp[i].clone().sub(this.tp[i - 1]); o.setLength(l); this.tp[i].copy(this.tp[i - 1]).add(o); const c = this.tp[i].clone().sub(hp), m = HEADR * 1.2; if (c.length() < m) this.tp[i].copy(hp).add(c.setLength(m)); }
      }
      this.tail.update(this.tp.map(q => q.clone()), radii([.02, .036, .049, .052, .047, .037, .024, .006], n), V(0, 0, 1), (v, h) => .0042 * K * Math.sin(h * 7 + v * 5) * (1 - v * .5)); this.strik.position.copy(this.tp[1]); this.strik.quaternion.setFromUnitVectors(V(0, 0, 1), this.tp[2].clone().sub(this.tp[0]).normalize());
    }
    return this.wereld(J);
  }
}

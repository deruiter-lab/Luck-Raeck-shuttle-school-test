/* Scènes van de les. Elke scène: houdingen, voetenwerk en vluchten; 'vraag' = moment waarop de toets pauzeert */
import * as THREE from 'three';
import { footwork, poseTrack, hang } from './speler.js';
import { smooth, clamp } from './uiterlijk.js';
import { maakMeer } from './scenes1.js';
import { S, boven, split, klaar, blij, startB, opslag, maakRally, HIT, LAND } from './rally.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
const schuif = (L, d) => L.map(([t, p]) => [t + d, p]);

/* onderhandse lift vanuit een uitval */
export const onder = T => [[T - .34, { hip: -26, chest: -34, lean: 16, cr: .1, rh: [-.13, -.2, .27], rd: [-.6, -.02, .8], lh: [.2, .06, -.24], el: [-.3, -.85, 0] }], [T - .1, { hip: -20, chest: -26, lean: 24, cr: .07, rh: [.2, -.22, .14], rd: [.45, -.62, .25], lh: [-.12, .02, -.28], el: [-.5, -.5, .6] }],
  [T, { hip: -14, chest: -18, lean: 25, cr: .05, rh: [.38, -.13, .05], rd: [.95, -.12, 0], rn: [.45, .9, 0], lh: [-.24, 0, -.28], el: [-.4, -.6, .6], face: .5 }], [T + .13, { hip: -4, chest: 2, lean: 16, cr: .05, rh: [.36, .1, -.06], rd: [.66, .75, -.1], lh: [-.2, -.02, -.28], el: [.1, -.7, .7], face: .4 }], [T + .34, { hip: 4, chest: 14, lean: 8, cr: .06, rh: [.18, .24, -.18], rd: [-.25, .9, -.35], lh: [-.05, -.08, -.22], el: [.4, -.5, .7] }], [T + .75, klaar]];
export const rustP = { hip: 0, chest: 0, lean: 4, cr: .03, rh: [.12, -.3, .08], rd: [.85, -.28, 0], lh: [.06, -.36, -.06] };
export const sip = t => [[t, { hip: 0, chest: 0, lean: 17, cr: .05, rh: [.12, -.34, .06], rd: [.92, -.12, .1], lh: [.06, -.38, -.04], face: -1 }], [t + 1.4, { hip: 0, chest: 0, lean: 13, cr: .03, rh: [.1, -.35, .06], rd: [.93, -.12, .1], lh: [.06, -.38, -.04], face: -1 }]];

export function maakScenes(sp) {
  const { blauw, oranje } = sp, wie = { b: blauw, o: oranje };
  const bez = (p, u) => { const w = 1 - u; return p[0].clone().multiplyScalar(w * w * w).addScaledVector(p[1], 3 * w * w * u).addScaledVector(p[2], 3 * w * u * u).addScaledVector(p[3], u * u * u); };
  const pos = (f, t) => bez(f.p, 1 - (1 - clamp((t - f.t0) / (f.t1 - f.t0), 0, 1)) ** f.e);
  const boog = (a, b, h1, k1, h2, k2) => [a, V(a.x + (b.x - a.x) * k1, a.y + h1, a.z + (b.z - a.z) * k1), V(a.x + (b.x - a.x) * k2, b.y + h2, a.z + (b.z - a.z) * k2), b];
  const vorm = { ruim: [1.1, .5, 2.15, .9, 1.25], clear: [2.3, .4, 2.6, .97, 1.35], lift: [4.4, .42, 2.5, .95, 1.25], drop: [.95, .5, 1.75, .9, 1.25], lang: [3.0, .42, 3.4, .96, 1.25] };
  /* L = [tijd, speler, slag] ...; einde = {t, p, rust} of niets bij een doorlopende rally */
  /* Elke scène begint met een echte service: de speler aan de kant van d.van heeft de shuttle in de hand en slaat hem op.
     Zo komt de shuttle nooit uit het niets. Daarna gaat zijn eigen beweging vloeiend verder. */
  function metOpslag(d) {
    const w = d.van.p.x > 0 ? 'o' : 'b', q = w === 'o' ? ['oranje', 'poseO', 'voetO', -1] : ['blauw', 'poseB', 'voetB', 1], [nm, PN, VN, dir] = q, p = wie[w], naar = d.slagen[0] ? d.slagen[0][0] : d.einde.t, duur = d.van.duur || 1.45, T = naar - duur;
    const pose = d[PN], voet = d[VN], enkel = !d.extra4, sv = poseTrack(opslag(T)), [rx, rz] = voet.rootAt(T + 1), x0 = -dir * Math.max(Math.abs(rx), 2.4), z0 = enkel ? Math.abs(rz) < .7 ? 1.1 * dir : rz : Math.abs(rz) < .4 ? rz + .45 * dir : rz, LD = .5 + .45 * Math.abs(z0 - rz), st = footwork({ x: x0, z: z0, dir, stance: S.serve }, []), k = t => smooth((t - T - .2) / LD);
    d[PN] = t => { if (t < T + .3) return sv(t); const u = smooth((t - T - .3) / .5); if (u >= 1) return pose(t); const a = sv(t), b = pose(t); return a.map((v, i) => v + (b[i] - v) * u); };
    d[VN] = { rootAt: t => { const u = k(t); if (u >= 1) return voet.rootAt(t); const b = voet.rootAt(t); return [x0 + (b[0] - x0) * u, z0 + (b[1] - z0) * u]; }, foot(f, t) { const e = f === 'R' ? 0 : .5, v = clamp((t - T - .2) / LD, 0, 1), b = voet.foot(f, t); if (v >= 1) return b; const a = st.foot(f, t), u = smooth((v - e) * 2), m = n => a[n] + (b[n] - a[n]) * u; return { x: m('x'), z: m('z'), yaw: m('yaw'), y: m('y') + Math.sin(u * Math.PI) * .05, sw: Math.sin(u * Math.PI) * .6 }; } };
    /* enkel: ook de ontvanger begint in zijn eigen vak, schuin tegenover de serveerder, en loopt daarna naar de shuttle */
    if (enkel) { const VO = w === 'o' ? 'voetB' : 'voetO', ov = d[VO], [qx, qz] = ov.rootAt(T), kz = -Math.sign(z0); if (!(qz * kz >= .7)) { const ox = -Math.sign(-dir) * Math.max(Math.abs(qx), 2.5), oz = kz * 1.1, os = footwork({ x: ox, z: oz, dir: -dir, stance: S.klaar }, []), OD = Math.min(1.0, naar - .3 - T), ok = t => clamp((t - T - .1) / OD, 0, 1);
      d[VO] = { rootAt: t => { const u = smooth(ok(t)), b = ov.rootAt(t); return u >= 1 ? b : [ox + (b[0] - ox) * u, oz + (b[1] - oz) * u]; }, foot(f, t) { const v = ok(t), b = ov.foot(f, t); if (v >= 1) return b; const a = os.foot(f, t), u = smooth((v - (f === 'R' ? 0 : .5)) * 2), m = n => a[n] + (b[n] - a[n]) * u; return { x: m('x'), z: m('z'), yaw: m('yaw'), y: m('y') + Math.sin(u * Math.PI) * .05, sw: Math.sin(u * Math.PI) * .6 }; } }; } }
    const los = (t, f) => { const o = [p.pose, p.feet]; p.pose = d[PN]; p.feet = d[VN]; const r = f(p.solve(t)); [p.pose, p.feet] = o; return r; }, raakt = los(T, J => J.blade.clone());
    d.doe = { ...d.doe, [nm]: { ...(d.doe || {})[nm], knijp: t => t < T - .16 } }; if (d.lus) d.start = T - .75; else d.begin = T - .75;
    return { T, w, p: raakt, hoog: Math.min(5.6, 3.5 * (duur / 1.45) ** 1.2), hand: t => { const u = clamp((t - T + .2) / .2, 0, 1), h = los(Math.min(t, T - .2), J => hang(J)); if (u > 0) { h.p.lerp(raakt, u * u); h.dir.lerp(V(.1 * dir, -1, 0), u).normalize(); } return { p: h.p, dir: h.dir }; } };
  }
  function bouw(d) {
    const op = d.van && metOpslag(d);
    Object.assign(blauw, { pose: d.poseB, feet: d.voetB }); Object.assign(oranje, { pose: d.poseO, feet: d.voetO });
    /* maatjes zijn even groot als blauw en oranje: reken hun raakpunt uit met dat lichaam */
    const blad = (w, t) => { const e = d.extra4 && d.extra4[w]; if (!e) return wie[w].solve(t).blade.clone(); const p = wie[w[0]], o = [p.pose, p.feet]; p.pose = e.pose; p.feet = e.feet; const r = p.solve(t).blade.clone(); [p.pose, p.feet] = o; return r; };
    const raak = d.slagen.map(([t, w, s]) => ({ t, w, s, p: blad(w, t) })), vl = []; if (op) vl.push({ t0: op.T, t1: raak[0] ? raak[0].t : d.einde.t, p: boog(op.p, raak[0] ? raak[0].p : d.einde.p, op.hoog, .42, 2.5, .95), e: 1.25 });
    raak.forEach((r, i) => { const n = raak[i + 1], b = n ? n.p : d.einde && d.einde.p; if (!b) return; const t1 = n ? n.t : d.einde.t, v = vorm[r.s]; vl.push({ t0: r.t, t1, snel: r.s === 'smash', e: v ? v[4] : r.s === 'smash' ? 1.15 : 1.25, p: v ? boog(r.p, b, ...v) : d.eigen && d.eigen[r.s] ? d.eigen[r.s](r.p, b) : [r.p, r.p.clone().lerp(b, .33).add(V(0, .55, 0)), r.p.clone().lerp(b, .7).add(V(0, .5, 0)), b] }); });
    const sm = raak.find(r => r.s === 'smash');
    if (op) raak.push({ t: op.T, w: op.w, s: 'service', p: op.p });                     // achteraan, zodat raak[0] de eerste slag na de service blijft
    return Object.assign(d, { raak, pos, smash: sm && sm.t, land: d.einde && d.einde.ring !== false ? { t: d.einde.t, p: d.einde.p } : null, shuttle(t) {
      if (op && t < op.T) return op.hand(t);
      const f = vl.find(f => t < f.t1) || null; if (f && t >= f.t0) { const p = pos(f, t), q = pos(f, Math.min(f.t1, t + .012)), o = pos(f, Math.max(f.t0, t - .012)); return { p, dir: q.sub(o).normalize(), f }; }
      if (f) return { p: f.p[0].clone(), dir: V(.1, -1, 0), zicht: false };
      const e = d.einde; if (e && e.na) return e.na(t - e.t); const k = clamp((t - e.t) / .55, 0, 1), s = e.rol || 1, a = smooth(k * 1.4); return { p: e.p.clone().add(V(s * k * .16, Math.abs(Math.sin(k * Math.PI * 2)) * .11 * (1 - k), k * .04)), dir: V(s * a * .97, -1 + a * .82, 0).normalize() };
    } });
  }
  const scenes = {};

  /* 1. rally: heen en weer, eindeloos (periode 5,6 s) */
  { const P = 5.6, B = [], O = [], vb = [], vo = [], sl = []; for (let c = 0; c < 3; c++) { const d = c * P;
      B.push(...schuif([...boven(1.0).slice(0, 7), [1.8, klaar], ...split(2.42), ...onder(3.8), [4.7, klaar], ...split(5.2)], d)); O.push(...schuif([...split(1.05), ...boven(2.4).slice(0, 7), [3.2, klaar], ...split(3.85), ...boven(5.2).slice(0, 7), [6.0, klaar]].sort((a, b) => a[0] - b[0]), d));
      vb.push({ t0: d + 1.25, t1: d + 2.1, x: -3.1, z: .1, n: 3, last: 'R', stance: S.klaar }, { t0: d + 2.65, t1: d + 3.72, x: -1.95, z: .15, n: 3, last: 'R', stance: S.uitval, h: .09 }, { t0: d + 4.0, t1: d + 4.95, x: -3.3, z: -.05, n: 3, last: 'R', stance: S.klaar }, { t0: d + 5.42, t1: d + 6.2, x: -4.5, z: -.2, n: 3, last: 'R', stance: S.zij, yaw: 45 });
      vo.push({ t0: d + 1.2, t1: d + 2.0, x: 4.4, z: -.25, n: 3, last: 'R', stance: S.zij, yaw: 45 }, { t0: d + 2.65, t1: d + 3.5, x: 3.2, z: -.05, n: 3, last: 'R', stance: S.klaar }, { t0: d + 4.0, t1: d + 4.8, x: 4.5, z: .2, n: 3, last: 'R', stance: S.zij, yaw: 45 }, { t0: d + 5.45, t1: d + 6.2, x: 3.3, z: 0, n: 3, last: 'R', stance: S.klaar });
      sl.push([d + 1.0, 'b', 'clear'], [d + 2.4, 'o', 'drop'], [d + 3.8, 'b', 'lift'], [d + 5.2, 'o', 'clear']); }
    B.sort((a, b) => a[0] - b[0]); O.sort((a, b) => a[0] - b[0]); const uniek = L => L.filter((k, i) => !i || k[0] - L[i - 1][0] > .02);
    scenes.rally = bouw({ poseB: poseTrack(uniek([[-1, klaar], ...B])), poseO: poseTrack(uniek([[-1, klaar], ...O])), voetB: footwork({ x: -4.5, z: -.2, dir: 1, stance: S.zij }, vb), voetO: footwork({ x: 3.3, z: 0, dir: -1, stance: S.klaar }, vo), slagen: sl, van: { t: -.4, p: V(4.5, 2.4, .2), s: 'clear' }, lus: [P, P * 2] }); }

  /* 2. op de grond bij de ander: het slot van de proefrally */
  { const r = maakRally(sp), c = r.raak; scenes.grond = { poseB: r.poseB, voetB: r.voetB, poseO: r.poseO, voetO: r.voetO, pos: r.pos, raak: Object.entries(c).map(([s, p]) => ({ t: HIT[s], p })), smash: HIT.smash, land: { t: LAND, p: V(.72, 0, .24) }, shuttle: r.shuttle, begin: .3, vraag: LAND + .42, eind: 9.0, kijkB: t => t > LAND + .45 ? V(2.5, 1.5, 7) : null, punt: 'b' }; }
  /* variant voor de toets: de smash is meteen raak */
  { const T = 1.5, p = V(3.55, .05, .55); scenes.smash = bouw({ poseB: poseTrack([[-1, klaar], ...boven(T, { jump: 1 }), [2.62, klaar], ...blij(3.0), [4.6, rustP]]), poseO: poseTrack([[-1, klaar], ...split(T - .02).slice(0, 2), [T + .22, { hip: -8, chest: -14, lean: 20, cr: .16, rh: [.16, -.14, -.05], rd: [.6, -.1, -.7], face: .5 }], [T + .5, { hip: 14, chest: 26, lean: 30, cr: .15, rh: [.22, -.3, -.24], rd: [.45, -.6, -.65], lh: [-.1, .02, -.2], face: 1 }], [T + 1.0, { hip: 10, chest: 18, lean: 24, cr: .1, rh: [.2, -.3, -.16], rd: [.7, -.4, -.4] }], [2.62, { lean: 18, cr: .08 }], ...sip(3.1)]),
      voetB: footwork({ x: -4.6, z: -.3, dir: 1, stance: S.zij }, [{ t0: T - .27, t1: T + .2, x: -4.1, z: -.25, jump: 1, last: 'L', stance: S.schaar }, { t0: T + .5, t1: T + 1.2, x: -3.4, z: 0, n: 3, last: 'R', stance: S.rust }]), voetO: footwork({ x: 3.0, z: -.1, dir: -1, stance: S.klaar }, [{ t0: T + .15, t1: T + .52, x: 3.12, z: .06, n: 1, last: 'L', stance: { L: [.24, -.42, -30], R: S.klaar.R } }, { t0: 2.9, t1: 3.4, x: 3.1, z: 0, n: 2, last: 'R', stance: S.rust }]),
      slagen: [[T, 'b', 'smash']], van: { t: .1, p: V(4.2, 2.3, 0), s: 'clear' }, eigen: { smash: (a, b) => [a, V(-1.6, 2.2, 0), V(1.0, 1.55, .3), b] }, einde: { t: T + .62, p }, begin: .15, vraag: T + 1.1, eind: 4.9, kijkB: t => t > 2.95 ? V(2.5, 1.5, 7) : null, punt: 'b' }); }

  /* 3. Oranje slaat in het net */
  { const T = 1.75, np = V(.075, 1.17, .02); scenes.net = bouw({ poseB: poseTrack([[-1, klaar], ...boven(.45), ...split(T), [T + .6, { cr: .1, lean: 16 }], [3.12, klaar], ...blij(3.45), [4.8, rustP]]), poseO: poseTrack([[-1, klaar], [.5, klaar], ...onder(T).slice(0, 5), [T + .7, { hip: -8, chest: -10, lean: 20, cr: .06, rh: [.26, -.1, 0], rd: [.8, .3, -.2], face: 0 }], [3.12, klaar], ...sip(3.6)]),
      voetB: footwork({ x: -3.9, z: -.2, dir: 1, stance: S.schaar }, [{ t0: .7, t1: 1.4, x: -3.0, z: .05, n: 3, last: 'R', stance: S.klaar }]), voetO: footwork({ x: 3.1, z: .05, dir: -1, stance: S.klaar }, [{ t0: .62, t1: T - .06, x: 2.05, z: 0, n: 3, last: 'R', stance: S.uitval, h: .09 }, { t0: 2.6, t1: 3.2, x: 2.5, z: .05, n: 2, last: 'L', stance: S.rust }]),
      slagen: [[.45, 'b', 'drop'], [T, 'o', 'innet']], van: { t: -.5, p: V(3.5, 2.6, 0), s: 'clear' }, eigen: { innet: (a, b) => [a, a.clone().lerp(b, .35).add(V(0, .25, 0)), a.clone().lerp(b, .75).add(V(0, .16, 0)), b] },
      einde: { t: T + .42, p: np, ring: false, na: e => { const g = .5, u = clamp(e / g, 0, 1), y = 1.17 - 1.12 * u * u, r = clamp((e - g) / .5, 0, 1); return { p: V(.09 + u * .1 + r * .14, Math.max(.05, y) + (e > g ? Math.abs(Math.sin(r * Math.PI * 2)) * .08 * (1 - r) : 0), .02 + r * .03), dir: V(e < .12 ? -.8 : -.8 + smooth(u) * .7 + r * .85, e < .12 ? .3 : -smooth(u * 2) * (1 - r * .85), .05).normalize() }; } }, begin: 0, vraag: T + 1.35, eind: 5.2, kijkB: t => t > 3.3 ? V(2.5, 1.5, 7) : null, netRing: { t: T + .42, p: np }, punt: 'b' }); scenes.net.land = { t: T + .95, p: V(.26, 0, .05) }; }

  /* dezelfde scène met verwisselde rollen: alles een halve slag om het midden van het net gedraaid */
  const om = p => V(-p.x, p.y, -p.z), voet = f => ({ rootAt: t => f.rootAt(t).map(x => -x), foot: (s, t) => { const q = f.foot(s, t); return { ...q, x: -q.x, z: -q.z }; } });
  const gedraaid = d => Object.assign({}, d, { poseB: d.poseO, voetB: voet(d.voetO), poseO: d.poseB, voetO: voet(d.voetB), raak: d.raak.map(r => ({ ...r, p: om(r.p) })), land: d.land && { t: d.land.t, p: om(d.land.p) }, pos: (f, t) => om(d.pos(f, t)), shuttle: t => { const s = d.shuttle(t); return { ...s, p: om(s.p), dir: om(s.dir) }; }, doe: d.doe && { blauw: d.doe.oranje, oranje: d.doe.blauw }, kijkB: d.kijkO, kijkO: d.kijkB && (t => d.kijkB(t) && V(-2.5, 1.5, 7)), punt: d.punt === 'b' ? 'o' : 'b' });
  scenes.netBlauw = gedraaid(scenes.net);

  /* 4. Oranje slaat uit, achter de achterlijn van Blauw */
  { const T = .9, p = V(-7.2, .05, .35), t1 = T + 1.75, kijk = { hip: -40, chest: -70, lean: -4, cr: .04, rh: [.16, -.24, .1], rd: [.6, .5, .3], lh: [.1, -.3, -.1], face: .3 }; scenes.uit = bouw({ poseB: poseTrack([[-1, klaar], ...split(T), [T + .7, { hip: -20, chest: -34, lean: -4, cr: .06, rh: [.12, -.1, .1], rd: [.3, .9, .1], lh: [.12, -.2, -.1], face: .3 }], [t1 - .3, kijk], [t1 + .66, kijk], [t1 + 1.1, { hip: 0, chest: 0, lean: 2, cr: .03, rh: [.1, -.3, .08], rd: [.85, -.2, 0], lh: [.16, .36, -.12], face: .7 }], ...blij(t1 + 1.7), [t1 + 3.2, rustP]]), poseO: poseTrack([[-1, klaar], ...boven(T, { jump: 1 }), [t1 - .2, { lean: 12, cr: .05, face: .4 }], [t1 + .4, { lean: 14, cr: .06, rh: [.2, -.1, 0], rd: [.6, .7, 0] }], [t1 + .66, klaar], ...sip(t1 + 1.5)]),
      voetB: footwork({ x: -3.6, z: -.1, dir: 1, stance: S.klaar }, [{ t0: T + .25, t1: T + 1.05, x: -4.55, z: -.75, n: 3, last: 'R', stance: { R: [-.16, .16, 60], L: [.16, -.08, 20] }, yaw: 30 }, { t0: t1 + .75, t1: t1 + 1.4, x: -4.1, z: -.5, n: 2, last: 'L', stance: S.rust }]), voetO: footwork({ x: 4.0, z: -.2, dir: -1, stance: S.zij }, [{ t0: T - .27, t1: T + .2, x: 3.6, z: -.15, jump: 1, last: 'L', stance: S.schaar }, { t0: T + .5, t1: T + 1.1, x: 3.1, z: 0, n: 2, last: 'R', stance: S.klaar }]),
      slagen: [[T, 'o', 'lang']], van: { t: -.5, p: V(-3.9, 2.4, 0), s: 'clear' }, einde: { t: t1, p, rol: -1 }, begin: .1, vraag: t1 + .65, eind: t1 + 3.4, cam: (t, s, asp) => t < T + .45 ? null : { p: V(-9.9, 2.35, 4.3 + clamp(1.3 - asp, 0, .5) * 2.4), d: V(-5.35, .85, -.25), up: V(0, 1, 0), fov: 40 }, kijkB: t => t > t1 + .95 ? V(2, 1.4, 7) : null, punt: 'b' }); }

  /* 5. terugslaan, net voor de grond */
  { const T = 2.35; scenes.terug = bouw({ poseB: poseTrack([[-1, klaar], ...split(.9), [1.5, { hip: -20, chest: -26, lean: 20, cr: .12, rh: [.1, -.12, .12], rd: [.4, .6, .4], face: .4 }], ...onder(T).slice(0, 6), [T + .9, { ...klaar, face: .3 }]]), poseO: poseTrack([[-1, klaar], ...boven(.9).slice(0, 7), [1.8, klaar], ...split(T), ...boven(T + 1.55).slice(0, 7), [T + 2.4, klaar]]),
      voetB: footwork({ x: -3.9, z: -.1, dir: 1, stance: S.klaar }, [{ t0: 1.1, t1: T - .08, x: -1.95, z: .2, n: 5, last: 'R', stance: S.uitval, h: .1 }, { t0: T + .4, t1: T + 1.4, x: -3.2, z: .05, n: 3, last: 'R', stance: S.klaar }]), voetO: footwork({ x: 4.0, z: -.2, dir: -1, stance: S.schaar }, [{ t0: 1.2, t1: 1.9, x: 3.2, z: 0, n: 3, last: 'R', stance: S.klaar }, { t0: T + .2, t1: T + 1.15, x: 4.5, z: .1, n: 3, last: 'R', stance: S.zij, yaw: 45 }]),
      slagen: [[.9, 'o', 'drop'], [T, 'b', 'lift'], [T + 1.55, 'o', 'clear']], van: { t: -.5, p: V(-3.9, 2.4, 0), s: 'clear' }, einde: { t: T + 3.2, p: V(-4.6, 2.2, 0), ring: false }, begin: .1, vraag: T + 1.4, eind: T + 1.75 }); }

  /* rustige beginstand en losse plaatjes voor de antwoordkaarten */
  const stil = (pb, po, vb, vo, sh, extra) => Object.assign({ poseB: poseTrack([[0, pb], [1, pb]]), poseO: poseTrack([[0, po], [1, po]]), voetB: footwork(vb, []), voetO: footwork(vo, []), raak: [], pos, shuttle: () => sh }, extra);
  const vb = { x: -2.55, z: .6, dir: 1, stance: S.serve }, vo = { x: 2.7, z: -.6, dir: -1, stance: S.klaar }, close = (p, d, fov) => () => ({ p, d, up: V(0, 1, 0), fov });
  const weg = { x: 30, z: -3, dir: -1, stance: S.klaar }, Y = V(0, -1, 0), handP = { hip: -10, chest: -14, lean: 0, cr: .04, rh: [.02, -.36, .12], rd: [.6, -.7, .3], lh: [.2, .24, -.06], el: [-.4, -.5, .6], face: .5 };
  Object.assign(blauw, { pose: poseTrack([[0, startB], [1, startB]]), feet: footwork(vb, []) }); const hangt = hang(blauw.solve(.5)), inHand = hangt.p;
  scenes.klaar = stil(startB, klaar, vb, vo, hangt, { doe: { blauw: { knijp: () => 1 } } });
  const vh = { x: -1.6, z: .3, dir: 1, stance: S.rust }; Object.assign(blauw, { pose: poseTrack([[0, handP], [1, handP]]), feet: footwork(vh, []) }); const vang = blauw.solve(.5).lhand.add(V(.04, .03, 0));
  const loop = { hip: 12, chest: -18, lean: 24, cr: .05, rh: [.2, -.12, .1], rd: [.5, .8, .1], lh: [-.16, -.2, -.14], face: .6 };
  const fotos = { ground: [scenes.grond, LAND + .5, close(V(-1.15, 1.35, 3.1), V(.95, .5, .05), 40)], up: [stil({ ...klaar, lean: -6, rh: [.2, .3, 0], rd: [.2, 1, 0] }, klaar, { x: -1.7, z: .3, dir: 1, stance: S.rust }, weg, { p: V(-.55, 3.55, .3), dir: V(.25, 1, 0).normalize(), }, { groot: 2 }), .5, close(V(-1.0, .8, 5.6), V(-1.05, 2.05, 0), 42)],
    run: [Object.assign(stil(loop, klaar, vh, weg, { p: V(0, 9, 0), dir: Y, zicht: false }), { voetB: { rootAt: () => [-1.6, .3], foot: f => f === 'R' ? { x: -1.12, z: .42, yaw: 0, y: .1, sw: .6 } : { x: -2.12, z: .2, yaw: 0, y: .14, sw: .5 } } }), .5, close(V(-.8, 1.2, 4.2), V(-1.55, .95, .3), 34)],
    netover: [scenes.terug, 2.55, close(V(-1.9, 1.75, 5.2), V(-1.0, 1.2, 0), 42)], drop: [stil({ ...rustP, lean: 16, face: -.3 }, klaar, vh, weg, { p: V(-.85, .05, .6), dir: V(.95, -.2, .2).normalize() }, { groot: 1.35 }), .5, close(V(-.5, 1.25, 4.1), V(-1.3, .85, .3), 36)], hand: [stil(handP, klaar, vh, weg, { p: vang, dir: Y }), .5, close(V(-.1, 1.7, 3.3), V(-1.4, 1.3, .1), 34)] };
  Object.assign(scenes.grond, { doe: { blauw: { knijp: t => t < HIT.serve - .16 } } }); const n2 = maakMeer({ sp, scenes, fotos, bouw, stil, close, gedraaid, onder, sip, rustP, boog, pos, inHand, vb, vo, weg, om, schuif });
  return { scenes, fotos, gedraaid, ...n2 };
}

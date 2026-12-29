/* Een rally die onderweg wordt bedacht: de spelers en de shuttle krijgen telkens een nieuw stuk erbij.
   Zo kan het kind halverwege kiezen, en loopt de beweging daarna gewoon door.
   Assen: Jij (blauw, 'b') staat op x < 0 en kijkt naar +x; de ander (oranje, 'o') staat op x > 0. +z = rechts vanuit Jij. */
import * as THREE from 'three';
import { footwork, poseTrack, hang } from './speler.js';
import { smooth, clamp } from './uiterlijk.js';
import { S, boven, split, klaar, blij, startB, opslag } from './rally.js';
import { onder, sip } from './scenes.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), Y = V(0, 1, 0), DIR = { b: 1, o: -1 }, NAAM = { b: 'blauw', o: 'oranje' };
/* slagen naast 'boven' en 'onder' */
const vlakSlag = T => [[T - .4, { hip: -30, chest: -46, lean: 6, cr: .1, rh: [-.02, .02, .3], rd: [-.45, .85, .3], lh: [.24, -.02, -.12], el: [-.5, -.6, .7] }], [T - .14, { hip: -26, chest: -42, lean: 7, cr: .08, rh: [-.02, .06, .36], rd: [-.75, .3, .6], lh: [.22, -.02, -.16], el: [-.5, -.5, .8] }], [T, { hip: -8, chest: -10, lean: 9, cr: .07, rh: [.24, .1, .28], rd: [.62, .12, .78], rn: [.78, 0, -.62], lh: [.1, -.06, -.26], el: [-.1, -.7, .8], face: .6 }], [T + .1, { hip: 2, chest: 10, lean: 10, cr: .07, rh: [.36, .1, .06], rd: [.93, .22, .05], lh: [0, -.1, -.28], el: [.1, -.8, .7], face: .5 }], [T + .26, { hip: 6, chest: 18, lean: 9, cr: .07, rh: [.3, .1, -.12], rd: [.5, .45, -.7], lh: [-.02, -.12, -.26], el: [.2, -.8, .6] }], [T + .6, klaar]];
const tikje = T => { const k = { hip: -22, chest: -34, lean: 18, cr: .05, rh: [.41, .07, .05], rd: [.9, .4, .1], rn: [.35, .94, 0], lh: [-.3, -.02, -.28], el: [-.2, -.9, .3], face: .25 }; return [[T - .34, { hip: -14, chest: -22, lean: 17, cr: .08, rh: [.24, -.02, .08], rd: [.7, .7, 0] }], [T, k], [T + .18, { ...k, rh: [.42, .12, .04], rd: [.88, .5, .1] }], [T + .7, klaar]]; };
const bovenhands = { clear: 1, drop: 1, smash: 1 };
/* hoe de shuttle aankomt: 'hoog', 'laag' (bij het net), 'vlak' of 'smash' */
const houding = (soort, slag) => soort === 'hoog' ? bovenhands[slag] ? T => boven(T, slag === 'smash' ? { jump: 1 } : {}) : onder : soort === 'vlak' ? vlakSlag : soort === 'laag' && slag === 'netdrop' ? tikje : onder;
const STIL = { hoog: .62, laag: .34, vlak: .4, smash: .34 }, STAND = { hoog: S.zij, laag: S.uitval, vlak: S.blok, smash: S.blok };
export const DUUR = { clear: 1.6, drop: 1.2, smash: .66, lob: 1.65, netdrop: 1.0, drive: .9, kort: 1.15, lang: 1.6 };
const SOORT = { clear: 'hoog', lob: 'hoog', lang: 'hoog', drop: 'laag', netdrop: 'laag', kort: 'laag', smash: 'smash', drive: 'vlak' };
/* waar staat een speler om een shuttle te slaan die op (diepte d, z) zou landen? */
function plek(w, soort, d, z) { const s = DIR[w], r = soort === 'hoog' ? clamp(d - .45, 2.3, 5.6) : soort === 'laag' ? Math.max(.62, d - .25) + 1.1 : soort === 'vlak' ? clamp(d + .4, 1.8, 5.4) : clamp(d + .5, 2, 5.4); return [-s * r, clamp(z - s * (soort === 'vlak' ? .8 : .2), -2.9, 2.9)]; }
export const servicePlek = (w, rechts) => [-DIR[w] * 2.75, DIR[w] * (rechts ? 1.2 : -1.2)], ontvangPlek = (w, rechts) => [-DIR[w] * 3.7, DIR[w] * (rechts ? 1.25 : -1.25)];
const bez = (p, u) => { const w = 1 - u; return p[0].clone().multiplyScalar(w * w * w).addScaledVector(p[1], 3 * w * w * u).addScaledVector(p[2], 3 * w * u * u).addScaledVector(p[3], u * u * u); };
const pos = (f, t) => bez(f.p, 1 - (1 - clamp((t - f.t0) / ((f.vol || f.t1) - f.t0), 0, 1)) ** f.e);
const wijd = a => clamp(1.3 - a, 0, .6);
/* achter Jij, iets omhoog: links en rechts op het scherm zijn dan ook links en rechts op de baan */
/* bij het mikken gaat de camera omhoog, zodat je de hele andere helft ziet */
export const mikken = { aan: false };
export const achter = (t, s, asp) => { const w = wijd(asp); return mikken.aan ? { p: V(-9.2 - w * 3.6, 9.4 + w * 4.2, 0), d: V(.75, 0, 0), up: Y, fov: 40 } : { p: V(-11.2 - w * 3.4, 4.7 + w * 1.6, 0), d: V(-.2, .75, 0), up: Y, fov: 40 }; };
const vlucht = {
  hoog: (a, b, vloer) => [a, V(a.x + (b.x - a.x) * .4, Math.max(a.y + 1.7, 4.4), a.z + (b.z - a.z) * .4), V(a.x + (b.x - a.x) * .96, b.y + (vloer ? 4.4 : 2.4), a.z + (b.z - a.z) * .96), b],
  drop: (a, b) => [a, V(a.x + (b.x - a.x) * .45, Math.max(a.y + .35, 2.3), a.z + (b.z - a.z) * .45), V(a.x + (b.x - a.x) * .88, Math.max(b.y + 1.3, 1.9), a.z + (b.z - a.z) * .88), b],
  netdrop: (a, b) => [a, V(a.x * .6, 1.95, a.z + (b.z - a.z) * .3), V(b.x * .55, 2.0, a.z + (b.z - a.z) * .8), b],
  recht: (a, b) => [a, a.clone().lerp(b, .33), a.clone().lerp(b, .67), b],
  drive: (a, b) => [a, V(a.x * .6 + b.x * .4, Math.max(a.y, 1.68) + .1, a.z * .6 + b.z * .4), V(a.x * .3 + b.x * .7, Math.max(b.y, 1.5) + .1, a.z * .3 + b.z * .7), b],
  kort: (a, b) => [a, V(a.x * .62, 1.95, a.z * .75 + b.z * .25), V(b.x * .4, 2.0, a.z * .3 + b.z * .7), b]
};
const VORM = { clear: 'hoog', lob: 'hoog', lang: 'hoog', drop: 'drop', netdrop: 'netdrop', smash: 'recht', drive: 'drive', kort: 'kort' }, REM = { clear: 1.35, lob: 1.35, lang: 1.35, drop: 1.25, netdrop: 1, smash: 1.15, drive: 1.15, kort: 1.15 };
/* til de baan van de shuttle op tot hij over het net gaat */
export function overNet(p, marge = 1.66) { for (let n = 0; n < 30; n++) { let y = 9; for (let i = 1; i < 60; i++) { const q = bez(p, i / 60); if (Math.abs(q.x) < .16) y = Math.min(y, q.y); } if (y > marge) break; p[1].y += .1; p[2].y += .1; } return p; }

export function nieuweRally(sp, { srv = 'b', rechts = true, T0 = .8, start = {}, cam = achter }) {
  const F = [], raak = [], wolken = [], P = {}, ander = { b: 'o', o: 'b' };
  for (const w of 'bo') { const [x, z] = start[w] || (w === srv ? servicePlek(w, rechts) : ontvangPlek(w, rechts)); P[w] = { w, dir: DIR[w], begin: { x, z, dir: DIR[w], stance: w === srv ? S.serve : S.klaar }, moves: [], keys: [[-3, w === srv ? startB : klaar]], vrij: 0, x, z }; }
  const bouw = s => { s.pose = poseTrack(s.keys); s.feet = footwork(s.begin, s.moves); };
  const erbij = (s, L) => { for (const [t, p] of L) if (t > s.keys[s.keys.length - 1][0] + .015) s.keys.push([t, p]); };
  const naar = (s, t0, t1, x, z, stance, h) => { const d = Math.hypot(x - s.x, z - s.z); t0 = Math.max(t0, s.vrij); t1 = Math.max(t1, t0 + .24); if (d < .15 && stance === S.klaar) return; s.moves.push({ t0, t1, x, z, n: clamp(Math.round(d / .6), 2, 6), last: 'R', stance, yaw: Math.abs(x - s.x) > 1 && Math.sign(x - s.x) !== s.dir ? 45 : 0, h: h || .07 }); s.vrij = t1 + .02; s.x = x; s.z = z; };
  /* na een slag een stuk terug naar het midden, voor zover daar tijd voor is */
  const herstel = (s, T, tot, deel = .65, doel) => { const [bx, bz] = doel || [-s.dir * 3.55, 0], t0 = Math.max(T + .3, s.vrij), dt = tot - t0; if (dt < .24) return; let dx = (bx - s.x) * deel, dz = (bz - s.z) * deel; const d = Math.hypot(dx, dz), m = Math.min(1, dt * 3.6 / Math.max(d, .01)); dx *= m; dz *= m; naar(s, t0, Math.min(tot, t0 + Math.max(.4, d * m / 2.9)), s.x + dx, s.z + dz, S.klaar); };
  const los = (w, t, f) => { const p = sp[NAAM[w]], o = [p.pose, p.feet]; p.pose = P[w].pose; p.feet = P[w].feet; const r = f(p.solve(t)); [p.pose, p.feet] = o; return r; }, blad = (w, t) => { bouw(P[w]); return los(w, t, J => J.blade.clone()); };
  /* neem een houding even aan om het raakpunt uit te rekenen */
  const proef = (w, T, keys) => { const s = P[w], n = s.keys.length; erbij(s, keys); const r = blad(w, T); s.keys.length = n; return r; };
  let na = null;
  const sc = { cam: (t, s, asp) => R.dicht && t > R.dicht.t ? R.dicht.cam(t, s, asp) : cam && cam(t, s, asp), geenDak: 1, groot: 1.7, wolken, raak, pos, begin: 0, eind: 99, vraag: 99, doe: { [NAAM[srv]]: { knijp: t => t < T0 - .16 } }, poseB: t => P.b.pose(t), poseO: t => P.o.pose(t), voetB: { rootAt: t => P.b.feet.rootAt(t), foot: (f, t) => P.b.feet.foot(f, t) }, voetO: { rootAt: t => P.o.feet.rootAt(t), foot: (f, t) => P.o.feet.foot(f, t) },
    shuttle(t) {
      if (t < T0) { const h = los(srv, Math.min(t, T0 - .2), J => hang(J)), u = clamp((t - T0 + .2) / .2, 0, 1); if (u > 0) { h.p.lerp(R.p0, u * u); h.dir.lerp(V(.1 * DIR[srv], -1, 0), u).normalize(); } return h; }
      const f = F.find(f => t < f.t1); if (f && t >= f.t0) { const p = pos(f, t), d = pos(f, Math.min(f.t1, t + .012)).sub(pos(f, Math.max(f.t0, t - .012))); return { p, dir: d.lengthSq() > 1e-9 ? d.normalize() : V(0, -1, 0), f }; }
      const e = F[F.length - 1]; if (na) return na(t - e.t1); return { p: e.p[3].clone(), dir: V(0, -1, 0) };
    } };
  const vlieg = (T, T1, a, b, slag, vloer) => { const p = vlucht[VORM[slag]](a, b, vloer); overNet(p, slag === 'smash' || slag === 'drive' ? 1.64 : 1.7); if (slag === 'smash') sc.smash = T; const f = { t0: T, t1: T1, p, e: REM[slag], snel: slag === 'smash' }; F.push(f); return f; };
  const roep = (w, T, x) => wolken.push({ t0: T - .1, t1: T + .95, w: NAAM[w], x });
  const R = { scene: sc, P, sp, T: T0, van: srv, p0: null, F, stil: 0, dicht: null, roep,
    /* de service: alleen de beweging; de vlucht komt met door(), landt() of innet() */
    serveer() { erbij(P[srv], opslag(T0)); P[srv].vrij = T0 + .25; R.p0 = blad(srv, T0); R.p = R.p0; raak.push({ t: T0, p: R.p0 }); },
    /* de shuttle gaat naar de ander en die komt erbij. Voor 'o' is de volgende slag al bekend; Jij kiest nog */
    door(slag, d, z, slag2) {
      const van = R.van, w = ander[van], s = P[w], T = R.T, soort = SOORT[slag] === 'hoog' && d < 3.6 ? 'hoog' : SOORT[slag], T1 = T + DUUR[slag] * (SOORT[slag] === 'hoog' && d < 3.6 ? .85 : 1), [x, zz] = plek(w, soort, d, z);
      erbij(s, split(T)); naar(s, T + .12, Math.max(T + .4, T1 - (soort === 'hoog' ? .22 : .06)), x, zz, STAND[soort], soort === 'laag' ? .09 : .07); herstel(P[van], T, T1 + .05, R.basis && R.basis[van] ? 1 : R.deel && R.deel[van] || .65, R.basis && R.basis[van]);
      const K = houding(soort, slag2 || { hoog: 'clear', laag: 'lob', vlak: 'drive', smash: 'lob' }[soort])(T1); let b;
      if (w === 'b') { b = proef('b', T1, K); erbij(s, [[Math.max(T1 - STIL[soort], T + .16), K[0][1]]]); bouw(s); R.stil = Math.max(T1 - STIL[soort], T + .2); }
      else { erbij(s, K); b = blad('o', T1); }
      bouw(P[van]); const f = vlieg(T, T1, R.p, b, slag); R.soort = soort; R.van = w; R.T = T1; R.p = b; R.doel = [d, z]; if (w === 'o') raak.push({ t: T1, p: b }); return f;
    },
    /* Jij koos een slag: de beweging gaat door vanaf het moment van stilstaan en de shuttle komt naar het goede raakpunt */
    kies(slag) {
      const s = P.b, t = R.stil, f = F[F.length - 1]; let T = R.T; if (R.soort === 'hoog' && !bovenhands[slag]) { T += .42; s.vrij = Math.min(s.vrij, R.T - .16); naar(s, R.T - .16, T - .06, -Math.min(6.2, R.doel[0] + .6), R.doel[1] - .2, S.uitval); }
      erbij(s, houding(R.soort, slag)(T)); const b = blad('b', T);
      if (b.distanceTo(R.p) > .02 || T !== R.T) { const h = .01, p0 = pos(f, t), v0 = pos(f, t + h).sub(pos(f, t - h)).multiplyScalar(1 / (2 * h)), v1 = pos(f, f.t1).sub(pos(f, f.t1 - .02)).multiplyScalar(50), d = T - t; /* het eerste stuk blijft zoals het was, met zijn eigen tijdschaal */ F[F.length - 1] = { ...f, vol: f.t1, t1: t }; F.push({ t0: t, t1: T, e: 1, snel: f.snel, p: [p0, p0.clone().addScaledVector(v0, d / 3), b.clone().addScaledVector(v1, -d / 3), b] }); }
      R.T = T; R.p = b; raak.push({ t: T, p: b }); s.vrij = Math.max(s.vrij, T + .12);
    },
    /* de shuttle landt; w die moet ontvangen probeert er nog bij te komen (of kijkt hem na) */
    landt(slag, d, z, { probeer = true, dicht = false } = {}) {
      const van = R.van, w = ander[van], s = P[w], T = R.T, T1 = T + DUUR[slag] * 1.08 + (SOORT[slag] === 'hoog' ? .18 : .06), p = V(-DIR[w] * d, .05, z), [x, zz] = plek(w, 'laag', d, z);
      erbij(s, split(T)); if (probeer) { naar(s, T + .14, T1 - .02, s.x + (x - s.x) * .62, s.z + (zz - s.z) * .62, S.uitval, .09); erbij(s, [[T1 - .3, { lean: 12, cr: .1, rh: [.24, -.02, .1], rd: [.7, .6, .1], face: .5 }], [T1 - .02, { hip: -10, chest: -16, lean: 25, cr: .12, rh: [.34, -.06, .1 * Math.sign((zz - s.z) * DIR[w] || 1)], rd: [.85, .1, .2], lh: [-.1, -.1, -.24], face: .8 }], [T1 + .5, { lean: 14, cr: .06 }]]); } else erbij(s, [[T1 - .3, klaar], [T1 + .2, { hip: 0, chest: 0, lean: 8, cr: .05, rh: [.12, -.24, .1], rd: [.7, .4, .2], lh: [.1, -.28, -.1], face: .2 }]]);
      herstel(P[van], T, T1, .5); bouw(P.b); bouw(P.o); vlieg(T, T1, R.p, p, slag, true); sc.land = { t: T1, p: V(p.x, 0, p.z) }; na = e => { const a = smooth(e * 2.2); return { p: V(p.x, .05 + Math.abs(Math.sin(clamp(e / .4, 0, 1) * Math.PI)) * .07, p.z), dir: V(.6 * a, -1 + a * .84, -.75 * a).normalize() }; };
      if (dicht) R.dicht = { t: T1 + .15, cam: (t, q, asp) => { const w = wijd(asp), bij = p.x > 0 && p.x < 3; return { p: bij ? V(p.x - .1, 2.1 + w * .7, p.z + 1.9 + w * .6) : V(p.x - 1.35 - w * .5, 2.0 + w * .7, p.z + .75 + w * .3), d: V(p.x + .1, .02, p.z), up: Y, fov: 38 }; } }; return R.eind = T1;
    },
    /* in het net, en langs het net naar beneden */
    innet(slag) {
      const van = R.van, s = P[van], T = R.T, a = R.p, h = -DIR[van] * .09, z = clamp(a.z * .75, -2.6, 2.6), hoog = clamp(a.y * .5 + .35, .95, 1.38), T1 = T + clamp(Math.abs(a.x) / (slag === 'smash' || slag === 'drive' ? 9 : 5), .22, .75), n = V(h, hoog, z);
      F.push({ t0: T, t1: T1, e: 1.1, snel: slag === 'smash', p: slag === 'smash' || slag === 'drive' ? [a, a.clone().lerp(n, .33), a.clone().lerp(n, .67), n] : [a, V(a.x * .7, Math.max(a.y, hoog) + .35, a.z * .7 + z * .3), V(a.x * .3, hoog + .4, a.z * .3 + z * .7), n] });
      erbij(P[ander[van]], split(T)); herstel(s, T, T1 + .5, .3); bouw(P.b); bouw(P.o); sc.net = { t: T1, z }; const val = .5; na = e => { const u = clamp(e / val, 0, 1), r = clamp((e - val) / .5, 0, 1), k = DIR[van]; return { p: V(h - k * (u * .1 + r * .14), Math.max(.05, hoog - (hoog - .05) * u * u) + (e > val ? Math.abs(Math.sin(r * Math.PI * 2)) * .08 * (1 - r) : 0), z + r * .03), dir: V(k * (.8 - smooth(u) * .7 - r * .85), e < .12 ? .3 : -smooth(u * 2) * (1 - r * .85) - .02, .05).normalize() }; }; return R.eind = T1 + val;
    },
    /* blijdschap en balen nadat de rally klaar is */
    slot(winnaar, t = R.eind + .45) { erbij(P[winnaar], blij(t)); erbij(P[ander[winnaar]], sip(t + .1)); bouw(P.b); bouw(P.o); return t + 1.3; },
    klaar() { bouw(P.b); bouw(P.o); }
  };
  bouw(P.b); bouw(P.o); return R;
}
/* klaarstaan voor de rally: eerst wachten (het kind kiest het vak), daarna lopen allebei naar hun plek */
/* staat Jij achter in de baan te wachten, dan iets verder weg: anders valt hij half achter het paneel */
const wachtCam = (t, s, asp) => { const w = wijd(asp); return { p: V(-13.6 - w * 4, 6.8 + w * 2.6, 0), d: V(-2.6, .3, 0), up: Y, fov: 40 }; };
export function inlopen(sp, { srv, rechts, cam = achter }) {
  const T = 1.35, W = { b: [-7.6, 0], o: [6.0, 0] }, mk = (w, loopt) => { const [x, z] = W[w], [x1, z1] = w === srv ? servicePlek(w, rechts) : ontvangPlek(w, rechts), st = w === srv ? S.serve : S.klaar; return footwork({ x, z, dir: DIR[w], stance: S.klaar }, loopt ? [{ t0: .1, t1: T, x: x1, z: z1, n: 6, last: w === srv ? 'L' : 'R', stance: st }] : []); };
  const veer = o => poseTrack([[-3, klaar], ...Array.from({ length: 9 }, (_, i) => split(i * 1.6 + o)).flat(), [16, klaar]]), loopt = w => poseTrack([[-3, klaar], [.2, { lean: 15, cr: .04 }], [T - .15, { lean: 12, cr: .05 }], [T + .25, w === srv ? startB : klaar], [9, w === srv ? startB : klaar]]);
  const maak = l => { const d = { poseB: l ? loopt('b') : veer(.4), poseO: l ? loopt('o') : veer(1.1), voetB: mk('b', l), voetO: mk('o', l), cam: l ? cam : wachtCam, geenDak: 1, groot: 1.7, raak: [], pos, begin: 0, doe: { [NAAM[srv]]: { knijp: () => true } }, shuttle: t => { const p = sp[NAAM[srv]], o = [p.pose, p.feet]; p.pose = srv === 'b' ? d.poseB : d.poseO; p.feet = srv === 'b' ? d.voetB : d.voetO; const r = hang(p.solve(t)); [p.pose, p.feet] = o; return r; }, ...(l ? { eind: T + .35 } : { lus: [0, 14.4] }) }; return d; };
  return { wacht: maak(false), loop: maak(true) };
}
export { SOORT };

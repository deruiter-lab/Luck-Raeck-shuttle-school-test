/* De rally: wie doet wat op welk moment, en waar vliegt de shuttle. Tijden in seconden, afstanden in meters. */
import * as THREE from 'three';
import { Player, hang, footwork, poseTrack, READY, smooth, clamp } from './speler.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z);
export const DUUR = 10.4;
export const HIT = { serve: 1.1, clear: 2.85, smash: 4.6, blok: 5.05, netdrop: 6.2 }, LAND = 7.0;

/* voetenstand: [voor/achter, opzij, uitdraai] */
export const S = {
  klaar: { R: [.06, .19, 14], L: [-.04, -.19, -14] }, serve: { R: [-.17, .1, 40], L: [.17, -.06, 0] },
  zij: { R: [-.27, .12, 70], L: [.2, -.04, 15] }, schaar: { R: [.2, .12, 5], L: [-.2, -.08, -20] },
  uitval: { R: [.5, .06, 0], L: [-.42, -.1, -45] }, blok: { R: [.2, .32, 25], L: [-.08, -.2, -10] }, rust: { R: [0, .11, 10], L: [0, -.11, -10] }
};
/* slagen, tijd ten opzichte van het raakmoment */
export const boven = (T, o = {}) => [
  [T - .62, { hip: -58, chest: -72, lean: 0, side: 6, cr: .1, rh: [-.02, .02, .2], rd: [.1, 1, -.1], lh: [.16, .3, -.08], el: [-.6, -.3, .6] }],
  [T - .3, { hip: -56, chest: -76, lean: -12, side: 10, cr: o.jump ? .16 : .09, rh: [-.08, .14, .17], rd: [-.25, .95, -.2], lh: [.14, .36, -.06], el: [-.75, .1, .6] }],
  [T - .15, { hip: -34, chest: -52, lean: -14, side: 12, cr: .02, air: o.jump ? .24 : .05, rh: [-.05, .2, .1], rd: [-.72, -.65, .1], lh: [.24, .16, -.1], el: [-.2, .8, .6], face: .3 }],
  [T - .06, { hip: -12, chest: -22, lean: -4, side: 13, cr: 0, air: o.jump ? .3 : .08, rh: [.05, .33, .06], rd: [-.8, .55, .1], lh: [.24, 0, -.08], el: [.3, .6, .6], face: .8 }],
  [T, { hip: 2, chest: 2, lean: o.jump ? 12 : 5, side: 14, cr: 0, air: o.jump ? .3 : .08, rh: o.jump ? [.16, .4, .02] : [.08, .43, .02], rd: o.jump ? [.36, .93, 0] : [.14, .99, 0], lh: [.14, -.12, -.12], el: [.2, .2, .9], face: 1 }],
  [T + .09, { hip: 12, chest: 26, lean: o.jump ? 26 : 16, side: 8, cr: 0, air: o.jump ? .24 : .05, rh: [.36, .14, -.06], rd: [.86, -.45, -.1], lh: [0, -.22, -.14], el: [.1, -.3, .9], face: .8 }],
  [T + .24, { hip: 22, chest: 40, lean: o.jump ? 32 : 20, side: 2, cr: .13, air: 0, rh: [.24, -.22, -.24], rd: [.15, -.85, -.5], lh: [-.1, -.2, -.18], el: [.2, -.3, .9], face: .3 }],
  [T + .5, { hip: 6, chest: 8, lean: 16, cr: .1, rh: [.26, -.2, -.08], rd: [.7, .1, -.55] }],
  [T + .75, { cr: .06 }]];
export const klaar = { hip: -8 }, split = t => [[t - .12, { cr: .06 }], [t + .02, { cr: .03, air: .045 }], [t + .14, { cr: .14 }]];
export const blij = t => [0, 1, 2].flatMap(i => [[t + i * .42, { hip: 0, chest: 0, lean: 6, cr: .12, rh: [.14, .1, .14], rd: [.1, 1, .15], lh: [.18, .06, -.12], face: .8 }], [t + i * .42 + .2, { hip: 0, chest: 0, lean: -7, cr: 0, air: .15, rh: [.04, .4, .1], rd: [-.05, 1, .15], lh: [.05, .4, -.1], face: 1 }]]);
export const startB = { hip: -30, chest: -36, lean: 4, side: 0, cr: .04, rh: [-.01, -.21, .25], rd: [-.32, .82, .46], lh: [.34, -.07, .06], el: [-.5, -.7, .05] };

/* onderhandse service op tijdstip T, met de shuttle in de andere hand */
export const opslag = T => [[T - .5, startB],
  [T - .24, { hip: -34, chest: -44, lean: 4, cr: .07, rh: [-.17, -.23, .26], rd: [-.6, -.08, .8], lh: [.34, -.08, .06], el: [-.3, -.85, 0] }],
  [T - .165, { hip: -26, chest: -33, lean: 5, cr: .07, rh: [-.1, -.35, .22], rd: [-.55, -.52, .62], lh: [.32, -.03, .03], el: [-.5, -.45, .3] }],
  [T - .08, { hip: -14, chest: -18, lean: 6, cr: .06, rh: [.06, -.33, .12], rd: [-.45, -.85, .2], lh: [.3, .03, -.02], el: [-.6, -.2, .6] }],
  [T, { hip: -2, chest: -4, lean: 6, cr: .04, rh: [.27, -.3, .04], rd: [.55, -.83, 0], lh: [.2, .1, -.1], el: [-.5, -.4, .7], face: .3 }],
  [T + .13, { hip: 10, chest: 16, lean: 0, cr: .02, rh: [.33, .12, -.1], rd: [.62, .77, -.1], lh: [.1, .05, -.18], el: [.1, -.6, .8], face: .2 }],
  [T + .3, { hip: 14, chest: 24, lean: 0, cr: .02, rh: [.17, .27, -.2], rd: [-.3, .85, -.4], lh: [.08, -.05, -.18], el: [.4, -.5, .7] }], [T + .7, klaar]];

export function maakRally(spelers) {
  const H = HIT;
  const poseB = poseTrack([[0, startB], [H.serve - .5, startB],
    [H.serve - .24, { hip: -34, chest: -44, lean: 4, cr: .07, rh: [-.17, -.23, .26], rd: [-.6, -.08, .8], lh: [.34, -.08, .06], el: [-.3, -.85, 0] }],
    [H.serve - .165, { hip: -26, chest: -33, lean: 5, cr: .07, rh: [-.1, -.35, .22], rd: [-.55, -.52, .62], lh: [.32, -.03, .03], el: [-.5, -.45, .3] }],
    [H.serve - .08, { hip: -14, chest: -18, lean: 6, cr: .06, rh: [.06, -.33, .12], rd: [-.45, -.85, .2], lh: [.3, .03, -.02], el: [-.6, -.2, .6] }],
    [H.serve, { hip: -2, chest: -4, lean: 6, cr: .04, rh: [.27, -.3, .04], rd: [.55, -.83, 0], lh: [.2, .1, -.1], el: [-.5, -.4, .7], face: .3 }],
    [H.serve + .13, { hip: 10, chest: 16, lean: 0, cr: .02, rh: [.33, .12, -.1], rd: [.62, .77, -.1], lh: [.1, .05, -.18], el: [.1, -.6, .8], face: .2 }],
    [H.serve + .3, { hip: 14, chest: 24, lean: 0, cr: .02, rh: [.17, .27, -.2], rd: [-.3, .85, -.4], lh: [.08, -.05, -.18], el: [.4, -.5, .7] }],
    [H.serve + .7, klaar], ...split(H.clear), [H.clear + .5, { hip: -45, chest: -52, lean: 6, cr: .1, rh: [.08, -.02, .14], rd: [.3, .93, 0], lh: [.24, .12, -.05] }],
    ...boven(H.smash, { jump: 1 }), [H.netdrop - .42, { hip: -14, chest: -22, lean: 17, cr: .08, rh: [.24, -.02, .08], rd: [.7, .7, 0] }],
    [H.netdrop - .12, { hip: -22, chest: -34, lean: 15, cr: .05, rh: [.38, .05, .06], rd: [.88, .42, .05], rn: [.3, .95, 0], lh: [-.24, -.06, -.26], el: [-.2, -.9, .3] }],
    [H.netdrop, { hip: -22, chest: -34, lean: 18, cr: .05, rh: [.41, .07, .05], rd: [.9, .4, .1], rn: [.35, .94, 0], lh: [-.3, -.02, -.28], el: [-.2, -.9, .3], face: .25 }],
    [H.netdrop + .16, { hip: -22, chest: -32, lean: 19, cr: .05, rh: [.42, .12, .04], rd: [.88, .5, .1], rn: [.35, .94, 0], lh: [-.3, -.02, -.28], el: [-.2, -.9, .3], face: .2 }],
    [H.netdrop + .6, { hip: -16, chest: -20, lean: 14, cr: .05, rh: [.34, 0, .05], rd: [.75, .66, 0], lh: [-.1, -.12, -.22] }],
    [LAND + .3, klaar], ...blij(LAND + .55), [LAND + 2.1, { hip: 0, chest: 0, lean: 4, cr: .03, rh: [.12, -.28, .08], rd: [.85, -.3, 0], lh: [.06, -.36, -.06] }], [DUUR - .15, startB]]);
  const voetB = footwork({ x: -2.55, z: .6, dir: 1, stance: S.serve }, [
    { t0: 1.4, t1: 1.95, x: -3.1, z: .1, n: 3, last: 'R', stance: S.klaar },
    { t0: 2.98, t1: 4.12, x: -5.05, z: -.35, n: 5, last: 'R', stance: S.zij, yaw: 45 },
    { t0: 4.33, t1: 4.8, x: -4.55, z: -.3, jump: 1, last: 'L', stance: S.schaar },
    { t0: 4.95, t1: 6.14, x: -1.52, z: .1, n: 5, last: 'R', stance: S.uitval, h: .1 },
    { t0: 6.75, t1: 7.4, x: -2.1, z: .2, n: 3, last: 'R', stance: S.rust },
    { t0: 9.05, t1: 10.1, x: -2.55, z: .6, n: 4, last: 'L', stance: S.serve }]);
  const poseO = poseTrack([[0, klaar], [H.serve - .3, { cr: .1 }], ...split(H.serve), [H.serve + .55, { hip: -45, chest: -52, lean: 4, cr: .09, rh: [.08, -.02, .14], rd: [.3, .93, 0], lh: [.24, .12, -.05] }],
    ...boven(H.clear), ...split(H.smash - .02).slice(0, 2), [H.smash + .18, { hip: -10, chest: -16, lean: 18, cr: .19, rh: [.12, -.2, .2], rd: [.35, .1, .9], rn: [1, .2, 0] }],
    [H.blok, { hip: -14, chest: -22, lean: 20, cr: .22, rh: [.27, -.22, .2], rd: [.6, -.38, .68], rn: [.9, .4, 0], lh: [.05, -.12, -.3], el: [-.5, -.6, .5], face: .7 }],
    [H.blok + .18, { hip: -8, chest: -12, lean: 18, cr: .18, rh: [.33, -.14, .12], rd: [.72, .1, .55], rn: [.9, .4, 0], lh: [.05, -.12, -.3], face: .2 }],
    [H.blok + .6, klaar], [H.netdrop - .1, { cr: .07 }], [H.netdrop + .25, { cr: .15, lean: 20, face: .5 }],
    [LAND - .28, { hip: -12, chest: -20, lean: 26, cr: .1, rh: [.3, -.05, .08], rd: [.85, .3, 0], lh: [-.1, -.1, -.24], face: .8 }],
    [LAND + .06, { hip: -22, chest: -34, lean: 40, cr: .05, rh: [.38, -.12, .05], rd: [.93, .1, 0], rn: [.3, .95, 0], lh: [-.3, .02, -.26], el: [-.2, -.9, .3], face: 1 }],
    [LAND + .5, { hip: -20, chest: -30, lean: 36, cr: .05, rh: [.33, -.2, .05], rd: [.9, .1, 0], lh: [-.2, -.1, -.26], el: [-.2, -.9, .3], face: -1 }],
    [LAND + 1.2, { hip: 0, chest: 0, lean: 17, cr: .05, rh: [.12, -.34, .06], rd: [.92, -.12, .1], lh: [.06, -.38, -.04], face: -1 }], [LAND + 1.8, { hip: 0, chest: 0, lean: 13, cr: .03, rh: [.1, -.35, .06], rd: [.93, -.12, .1], lh: [.06, -.38, -.04], face: -1 }],
    [LAND + 2.3, { hip: 0, chest: 0, lean: 4, cr: .03, rh: [.12, -.3, .06], rd: [.85, -.2, 0], lh: [.08, -.34, -.05] }], [DUUR - .1, klaar]]);
  const voetO = footwork({ x: 2.7, z: -.6, dir: -1, stance: S.klaar }, [
    { t0: 1.24, t1: 2.4, x: 5.1, z: -.5, n: 5, last: 'R', stance: S.zij, yaw: 45 },
    { t0: 2.62, t1: 3.05, x: 4.85, z: -.5, jump: 1, last: 'L', stance: S.schaar },
    { t0: 3.2, t1: 4.2, x: 3.0, z: -.1, n: 4, last: 'R', stance: S.klaar },
    { t0: 4.68, t1: 4.98, x: 2.92, z: -.16, n: 1, last: 'R', stance: S.blok },
    { t0: 5.3, t1: 5.75, x: 3.0, z: -.1, n: 2, last: 'R', stance: S.klaar },
    { t0: 6.36, t1: 7.06, x: 1.72, z: 0, n: 3, last: 'R', stance: S.uitval, h: .1 },
    { t0: 7.6, t1: 8.2, x: 2.05, z: 0, n: 2, last: 'L', stance: S.rust },
    { t0: 8.95, t1: 10.1, x: 2.7, z: -.6, n: 4, last: 'R', stance: S.klaar }]);
  const { blauw, oranje } = spelers; Object.assign(blauw, { pose: poseB, feet: voetB }); Object.assign(oranje, { pose: poseO, feet: voetO });

  /* raakpunten volgen uit de houding: het racket raakt de shuttle dus altijd echt */
  const c = { serve: blauw.solve(H.serve).blade, clear: oranje.solve(H.clear).blade, smash: blauw.solve(H.smash).blade, blok: oranje.solve(H.blok).blade, netdrop: blauw.solve(H.netdrop).blade };
  const land = V(.62, .05, .22), boog = (a, b, h1, k1, h2, k2) => [a, V(a.x + (b.x - a.x) * k1, a.y + h1, a.z + (b.z - a.z) * k1), V(a.x + (b.x - a.x) * k2, b.y + h2, a.z + (b.z - a.z) * k2), b];
  const vlucht = [
    { t0: H.serve, t1: H.clear, p: boog(c.serve, c.clear, 4.6, .42, 2.5, .95), e: 1.25 },
    { t0: H.clear, t1: H.smash, p: boog(c.clear, c.smash, 2.3, .4, 2.6, .97), e: 1.35 },
    { t0: H.smash, t1: H.blok, p: [c.smash, V(-1.9, 2.18, c.smash.z * .67 + c.blok.z * .33), V(.75, 1.72, c.smash.z * .3 + c.blok.z * .7), c.blok], e: 1.15, snel: 1 },
    { t0: H.blok, t1: H.netdrop, p: boog(c.blok, c.netdrop, 1.95, .45, 1.05, .88), e: 1.3 },
    { t0: H.netdrop, t1: LAND, p: [c.netdrop, V(c.netdrop.x + .2, 2.02, .14), V(.42, 2.12, .2), land], e: 1 }];
  const bez = (p, u) => { const w = 1 - u; return p[0].clone().multiplyScalar(w * w * w).addScaledVector(p[1], 3 * w * w * u).addScaledVector(p[2], 3 * w * u * u).addScaledVector(p[3], u * u * u); };
  const pos = (f, t) => bez(f.p, 1 - (1 - clamp((t - f.t0) / (f.t1 - f.t0), 0, 1)) ** f.e);
  function shuttle(t) {
    if (t < H.serve) {
      const k = clamp((t - H.serve + .2) / .2, 0, 1), h = hang(blauw.solve(Math.min(t, H.serve - .2))); if (k > 0) { h.p.lerp(c.serve, k * k); h.dir.lerp(V(.1, -1, 0), k).normalize(); } return { p: h.p, dir: h.dir, zicht: t > .02 };
    }
    const f = vlucht.find(f => t < f.t1);
    if (f) { const p = pos(f, t), q = pos(f, Math.min(f.t1, t + .012)), o = pos(f, Math.max(f.t0, t - .012)); return { p, dir: q.sub(o).normalize(), zicht: true, f }; }
    const k = clamp((t - LAND) / .5, 0, 1), p = land.clone().add(V(k * .13, Math.abs(Math.sin(k * Math.PI * 2)) * .09 * (1 - k), k * .04)); const a = smooth(k * 1.4);
    return { p, dir: V(a * .97, -1 + a * .82, 0).normalize(), zicht: t < DUUR - .3, ligt: 1 };
  }
  return { poseB, voetB, poseO, voetO, shuttle, raak: c, vlucht, pos };
}

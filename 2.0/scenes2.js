/* Scènes voor niveau 2 */
import * as THREE from 'three';
import { footwork, poseTrack, hang } from './speler.js';
import { smooth, clamp } from './uiterlijk.js';
import { maakNiveau3 } from './scenes3.js';
import { S, boven, split, klaar, blij, startB } from './rally.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), ON = V(0, -1, 0);
/* welk stuk van de baan telt aan de overkant: [x0, x1, z0, z1] */
export const VAK = { enkel: [0, 6.7, -2.59, 2.59], dubbel: [0, 6.7, -3.05, 3.05], enkelservice: [1.98, 6.7, -2.59, 0], dubbelservice: [1.98, 5.94, -3.05, 0] };
const OR = '#ff8a1f', GEEL = '#ffe04a';

export function maakNiveau2({ sp, scenes, fotos, bouw, stil, close, onder, sip, rustP, cam, wachten, bordCam, ...diep }) {
  const { blauw, oranje } = sp, zet = (p, pose, feet) => Object.assign(p, { pose, feet }), staan = (x, z, d, s = S.klaar) => footwork({ x, z, dir: d, stance: s }, []), wijd = asp => clamp(1.3 - asp, 0, .6);
  const veer = o => poseTrack([[-3, klaar], ...[0, 1, 2, 3, 4, 5].flatMap(i => split(i * 1.6 + o)), [12, klaar]]), rust4 = (b2, o2) => ({ b2: { pose: veer(.9), feet: staan(...b2, 1) }, o2: { pose: veer(1.4), feet: staan(...o2, -1) } });
  const niets = () => ({ p: V(0, 9, 0), dir: ON, zicht: false }), vl = (m, k = OR, op = .86) => [...VAK[m], k, op], over = { t0: 0 };
  /* zo blijft de shuttle liggen waar het dopje neerkwam */
  const ligt = p => e => { const a = smooth(e * 2.2); return { p: V(p.x, .05 + Math.abs(Math.sin(clamp(e / .4, 0, 1) * Math.PI)) * .07, p.z), dir: V(.6 * a, -1 + a * .84, -.75 * a).normalize() }; };
  /* op de lijn: de shuttle valt naar de binnenkant om, zodat het dopje zichtbaar op de lijn blijft liggen */
  const ligtOp = (p, langs, som) => e => { const a = smooth(e * 2.2), b = V(langs ? .45 : Math.sign(p.x - som / 2) * .93, 0, langs ? Math.sign(p.z - som / 2) * .87 : -.3).normalize(); return { p: V(p.x, .05 - a * .02 + Math.abs(Math.sin(clamp(e / .4, 0, 1) * Math.PI)) * .07, p.z), dir: V(b.x * a, -1 + a * .7, b.z * a).normalize() }; };
  /* overzicht: schuin van boven vanaf de kant van Jij */
  const hoogte = (t, s, asp) => { const D = 1 + wijd(asp) * 1.05; return cam(V(-6.0 * D, 7.2 * D, 6.9 * D), V(.35, 0, -.05), 37); };

  /* ---------- in of uit: de shuttle landt op (X, Z) aan de overkant; na 'vraag' licht het vak op ---------- */
  function land(mode, X, Z, { altijd, ver, eigen, links } = {}) {
    const svc = mode.includes('service'), dub = mode.startsWith('dubbel'), G = VAK[mode], z2 = links ? -G[3] : G[2], z3 = links ? -G[2] : G[3];
    /* precies op de lijn: het dopje landt op het midden van de getekende lijn (6,8 cm breed), niet op de buitenrand */
    const H = .034, raakt = (v, l) => Math.abs(v - l) < .015, naarMidden = l => l - Math.sign(l) * H; let streep = null, XL = X, ZL = Z;
    for (const l of [G[0], G[1]]) if (l && raakt(X, l) && Z > z2 - .02 && Z < z3 + .02) { XL = naarMidden(l); streep = [XL - H, XL + H, z2, z3]; }
    for (const l of [z2, z3]) if (raakt(Z, l) && X > G[0] - .02 && X < G[1] + .02) { ZL = naarMidden(l); streep = [G[0], G[1], ZL - H, ZL + H]; }
    /* dicht bij een lijn (in, uit of erop): na de landing kijken we van dichtbij */
    const cx = clamp(X, G[0], G[1]), cz = clamp(Z, z2, z3), binnen = cx === X && cz === Z, rand = binnen ? [[G[0] || 99, Z], [G[1], Z], [X, z2], [X, z3]].reduce((a, b) => Math.hypot(b[0] - X, b[1] - Z) < Math.hypot(a[0] - X, a[1] - Z) ? b : a) : [cx, cz], dichtbij = !ver && !(cx === 0 && !binnen) && Math.hypot(rand[0] - X, rand[1] - Z) < .75, mid = [(XL + rand[0]) / 2, (ZL + rand[1]) / 2];
    X = XL; Z = ZL; const p = V(X, .05, Z), kort = X < 2.6, T = .9, duur = svc ? (kort ? 1.15 : 1.5) : kort ? 1.15 : 1.75, t1 = svc ? 1.6 : T + duur;
    const plekken = svc ? [[3.5, -1.15], [4.8, -2.0], [2.7, -2.0], [5.1, -.8]].map(([a, b]) => [a, links ? -b : b]) : dub ? [[3.3, -1.3], [2.6, -1.5], [4.6, -1.2]] : [[3.3, .1], [2.5, .8], [4.6, -.6], [2.8, -1.0]], vrijZicht = ([x, z]) => { if (ver) return 1; const cx = X * .85 - 2.3, cz = Z * .85 + 4.6, dx = X - cx, dz = Z - cz, u = clamp(((x - cx) * dx + (z - cz) * dz) / (dx * dx + dz * dz), 0, 1); return Math.hypot(x - cx - dx * u, z - cz - dz * u) > .95; }, extraP = svc ? [[5.6, -.5], [2.5, -.55], [6.1, -1.7], [2.4, -2.3]].map(([a, b]) => [a, links ? -b : b]) : dub ? [[5.4, -.6], [2.3, -.7], [5.7, -2.2]] : [[5.5, .6], [2.2, -.4], [5.3, -1.6]], [ox, oz] = (() => { const oud = plekken.reduce((a, b) => Math.hypot(b[0] - X, b[1] - Z) > Math.hypot(a[0] - X, a[1] - Z) + (Math.hypot(a[0] - X, a[1] - Z) > 1.7 ? 9 : 0) ? b : a); if (vrijZicht(oud)) return oud; return [...plekken, ...extraP].filter(p => vrijZicht(p) && Math.hypot(p[0] - X, p[1] - Z) > .8)[0] || oud; })(), maat = [svc ? [4.4, links ? -1.35 : 1.35] : [3.6, 1.4], [5.5, links ? -1.9 : 1.9], [2.5, links ? -1.7 : 1.7], [5.9, links ? -.7 : .7], [3.2, links ? -2.6 : 2.6]].find(vrijZicht) || [4.4, 1.35];
    const kijk = { hip: 0, chest: 0, lean: 8, cr: .05, rh: [.12, -.24, .1], rd: [.7, .4, .2], lh: [.1, -.28, -.1], face: .2 }, bz = (dub ? 1.45 : 1.2) * (links ? -1 : 1);
    const d = { poseO: poseTrack([[-3, klaar], ...split(svc ? .15 : T), [t1 - .35, klaar], [t1 + .05, kijk], [t1 + 3, kijk]]), voetO: staan(ox, oz, -1), einde: { t: t1, p, na: (streep ? ligtOp : ligt)(p, streep && streep[1] - streep[0] > 1, streep && streep[1] - streep[0] > 1 ? z2 + z3 : G[0] + G[1]) }, begin: 0, vraag: t1 + (dichtbij ? 1.15 : .75), eind: t1 + 3.6, kijkO: t => t > t1 - .5 ? p : null };
    if (svc) Object.assign(d, { poseB: poseTrack([[-3, klaar], [t1 + 3, klaar]]), voetB: staan(-2.5, bz, 1), slagen: [], van: { p: V(-2.5, 1, bz), duur } });
    else Object.assign(d, { poseB: poseTrack([[-3, klaar], ...boven(T), [t1 + 3, klaar]]), voetB: footwork({ x: -3.7, z: 1.1, dir: 1, stance: S.zij }, [{ t0: T + .5, t1: T + 1.2, x: -3.1, z: dub ? 1.2 : 0, n: 2, last: 'R', stance: S.klaar }]), slagen: [[T, 'b', kort ? 'drop' : 'lang']], van: { p: V(3, 1, 0) } });
    if (dub) { d.extra4 = svc ? rust4([-4.4, links ? 1.3 : -1.3], maat) : rust4([-3.4, -1.4], maat); d.namen4 = 1; }
    const na = svc ? .35 : T + .55; d.cam = ver ? hoogte : (t, s, asp) => t < na ? null : dichtbij && t > t1 + .1 ? cam(V(mid[0] - .95 - wijd(asp) * .3, 1.75 + wijd(asp) * .6, mid[1] + 1.65 + wijd(asp) * .7), V(mid[0], .02, mid[1] + .12), 36) : cam(V(X * .85 - 2.0 - wijd(asp), 4.0 + wijd(asp) * 1.6, Z * .85 + 4.2 + wijd(asp) * 1.8), V(X * .85 + .35, 0, Z * .85 + .1), 38);
    const r = bouw(d), W = [links ? [VAK[mode][0], VAK[mode][1], -VAK[mode][3], -VAK[mode][2], OR, .86] : vl(mode), ...(eigen || [])]; r.vlakken = altijd ? W : t => t > d.vraag + .02 ? W.concat(streep ? [[...streep, GEEL, 1.15]] : []) : null; if (links) r.bord = [3, 2]; return r;
  }
  const uitland = (n, ...a) => scenes[n] || (scenes[n] = land(...a));

  /* ---------- les 1: een rally winnen ---------- */
  { /* de ander staat links vooraan: de lege plek is rechts achterin */
    const T = .95, t1 = T + 1.7, p = V(5.7, .05, 1.75); scenes.leeg = bouw({ poseB: poseTrack([[-3, klaar], ...boven(T, { jump: 1 }), [t1 + .5, klaar], ...blij(t1 + .9), [t1 + 2.5, rustP]]), voetB: footwork({ x: -3.8, z: .3, dir: 1, stance: S.zij }, [{ t0: T - .27, t1: T + .2, x: -3.5, z: .3, jump: 1, last: 'L', stance: S.schaar }, { t0: T + .5, t1: T + 1.2, x: -3, z: .1, n: 2, last: 'R', stance: S.klaar }]),
      poseO: poseTrack([[-3, klaar], ...split(T), [T + .7, { hip: 0, chest: 30, lean: 8, cr: .08, rh: [.2, .1, .2], rd: [.4, .8, .2], lh: [.1, -.1, -.2], face: .5 }], [t1 - .1, { hip: 0, chest: 34, lean: 14, cr: .1, rh: [.24, .16, .22], rd: [.5, .8, .3], lh: [.1, -.1, -.24], face: .8 }], ...sip(t1 + .5)]), voetO: footwork({ x: 2.4, z: -1.5, dir: -1, stance: S.klaar }, [{ t0: T + .25, t1: t1 - .05, x: 3.8, z: .1, n: 4, last: 'R', stance: S.zij, yaw: 35 }]),
      slagen: [[T, 'b', 'lang']], van: { p: V(3, 1, 0) }, einde: { t: t1, p, na: ligt(p) }, begin: 0, vraag: t1 + .5, eind: t1 + 2.6, cam: hoogte }); scenes.leeg.vlakken = t => t < t1 + .6 ? [[3.9, 6.7, .3, 2.59, GEEL, .92]] : null; }
  { /* de ander voor: lang spelen. De ander achter: kort spelen */
    const T1 = .9, T2 = 2.75, T3 = 4.2, t1 = 5.2, p = V(1.05, .05, .35); scenes.langkort = bouw({ poseB: poseTrack([[-3, klaar], ...onder(T1).slice(0, 6), [T2 - .3, klaar], ...split(T2), ...boven(T3), [t1 + .3, klaar], ...blij(t1 + .7), [t1 + 2.3, rustP]]), voetB: footwork({ x: -2.7, z: .1, dir: 1, stance: S.uitval }, [{ t0: T1 + .5, t1: T1 + 1.5, x: -3.4, z: 0, n: 3, last: 'R', stance: S.klaar }, { t0: T2 + .25, t1: T3 - .3, x: -4.2, z: 0, n: 3, last: 'R', stance: S.zij, yaw: 45 }, { t0: T3 + .5, t1: T3 + 1.3, x: -3.2, z: 0, n: 3, last: 'R', stance: S.klaar }]),
      poseO: poseTrack([[-3, klaar], ...split(T1), ...boven(T2).slice(0, 7), [T2 + .8, klaar], ...split(T3), [t1 - .1, { hip: -10, chest: -16, lean: 24, cr: .1, rh: [.3, -.05, .1], rd: [.8, .3, 0], lh: [-.1, -.1, -.24], face: .7 }], ...sip(t1 + .4)]), voetO: footwork({ x: 2.4, z: 0, dir: -1, stance: S.klaar }, [{ t0: T1 + .2, t1: T2 - .2, x: 5.6, z: .1, n: 5, last: 'R', stance: S.zij, yaw: 45 }, { t0: T3 + .2, t1: t1 + .1, x: 3.6, z: .1, n: 3, last: 'R', stance: S.klaar }]),
      slagen: [[T1, 'b', 'lift'], [T2, 'o', 'clear'], [T3, 'b', 'drop']], van: { p: V(3, 1, 0) }, einde: { t: t1, p, na: ligt(p) }, begin: 0, vraag: t1 + .4, eind: t1 + 2.4, cam: hoogte }); scenes.langkort.vlakken = t => t < T1 + 1.1 ? [[4.6, 6.7, -2.59, 2.59, GEEL, .92]] : t > T2 + .3 && t < t1 + .4 ? [[0, 2.1, -2.59, 2.59, GEEL, .92]] : null; }
  const stilB = (x, z, o = {}) => Object.assign({}, scenes.klaar, { lus: [0, 40], voetO: staan(x, z, -1), poseO: veer(.4), cam: null }, o);
  scenes.voornet = stilB(1.6, 0); scenes.naartoe = stilB(3.0, -.8); scenes.achterin = stilB(5.9, .2);
  /* tik op de lege plek: eerst wachten, na de tik een service naar die plek */
  const maakPlek = (ox, oz) => ({ ...scenes.klaar, lus: [0, 60], voetO: staan(ox, oz, -1), poseO: veer(.4), vlakken: [vl('enkel', OR, .75)] });
  const maakPlekRaak = (ox, oz, X, Z) => { const p = V(X, .05, Z), r = bouw({ poseB: poseTrack([[-3, klaar], [6, klaar]]), voetB: staan(-2.5, .1, 1), poseO: poseTrack([[-3, klaar], ...split(.1), [1.3, klaar], [1.7, { ...klaar, face: .3 }]]), voetO: staan(ox, oz, -1), slagen: [], van: { p: V(-2.5, 1, 0), duur: X < 2.6 ? 1.15 : 1.5 }, einde: { t: 1.5, p, na: ligt(p) }, begin: 0, vraag: 2.1, eind: 2.3, kijkO: t => t > 1 ? p : null }); r.vlakken = [vl('enkel', OR, .75)]; return r; };

  /* ---------- les 2 en 3: lijnen ---------- */
  scenes.vakE = land('enkelservice', 4.9, -1.5, { altijd: 1, ver: 1 }); scenes.vakD = land('dubbelservice', 4.6, -2.2, { altijd: 1, ver: 1 });
  /* Jij serveert: eerst licht alleen het servicevak op, daarna de hele helft van de ander. De rally eindigt met een bal die alleen dan telt */
  const naService = (dub, p, slot, T4) => { const T1 = 1.35, T2 = 2.95, T3 = 4.55, L = T4 + (slot === 'drop' ? 1.15 : 1.75), z = dub ? 1.35 : 1.2, w = dub ? 'b2' : 'b', q = dub ? 'o2' : 'o', los = (...A) => poseTrack([[-3, klaar], ...A.flat(), [14, klaar]]);
    const loop = (t, m) => ({ n: 3, last: 'R', stance: S.klaar, ...t, ...m }), st = (t0, t1, x, zz, stance, m) => loop({ t0, t1, x, z: zz }, { stance, ...m }), achter = [S.zij, { yaw: 45 }];
    const bT4 = [st(T3 + .25, T4 - .3, -4.3, dub ? 1.2 : .2, ...achter), st(T4 + .5, T4 + 1.3, -3.2, dub ? 1.3 : 0, S.klaar)];
    const d = bouw({ poseB: los(split(T1), ...(dub ? [split(T2)] : [boven(T2).slice(0, 7), [[T2 + .8, klaar]]]), split(T3), boven(T4), blij(L + .5), [[L + 1.9, klaar]]), voetB: footwork({ x: -2.6, z, dir: 1, stance: S.klaar }, [...(dub ? [] : [st(T1 + .25, T2 - .3, -4.3, .3, ...achter), st(T2 + .5, T2 + 1.3, -3.2, 0, S.klaar)]), ...bT4]),
      poseO: los(boven(T1).slice(0, 7), [[T1 + .8, klaar]], split(T2), ...(dub ? [] : [boven(T3).slice(0, 7), [[T3 + .8, klaar]]]), split(T4), sip(L + .4)), voetO: footwork({ x: 3.0, z: -1.3, dir: -1, stance: S.klaar }, [st(.1, T1 - .3, 3.9, -1.35, S.zij, { yaw: 40 }), st(T1 + .4, T1 + 1.2, 3.3, dub ? -1.2 : -.1, S.klaar), ...(dub ? [] : [st(T2 + .25, T3 - .3, 5.0, .1, ...achter), st(T3 + .5, T3 + 1.4, 4.2, .1, S.klaar)])]),
      ...(dub ? { extra4: { b2: { pose: los(split(T1), boven(T2).slice(0, 7), [[T2 + .8, klaar]], split(T4), blij(L + .6), [[L + 2, klaar]]), feet: footwork({ x: -3.6, z: -1.35, dir: 1, stance: S.klaar }, [st(T1 + .3, T2 - .35, -4.4, -1.3, ...achter), st(T2 + .5, T2 + 1.3, -3.4, -1.35, S.klaar)]) }, o2: { pose: los(split(T1), split(T2), boven(T3).slice(0, 7), [[T3 + .8, klaar]], split(T4)), feet: footwork({ x: 3.8, z: 1.4, dir: -1, stance: S.klaar }, [st(T2 + .3, T3 - .3, 4.9, 1.3, ...achter), st(T3 + .5, T3 + 1.4, 3.6, 1.1, S.klaar)]) } }, namen4: 1 } : {}),
      slagen: [[T1, 'o', 'clear'], [T2, w, 'clear'], [T3, q, 'clear'], [T4, 'b', slot]], van: { p: V(-2.6, 1, z), duur: 1.45 }, einde: { t: L, p, na: ligt(p) }, begin: 0, vraag: L + .5, eind: L + 1.8, badge: [L + .35, 'In'], cam: hoogte });
    const m = dub ? 'dubbel' : 'enkel'; d.vlakken = t => t < T1 + .1 ? [vl(m + 'service')] : [vl(m)]; d.begin -= 1.2; d.geenDak = 1; if (dub) d.cam = (t, sh, asp) => t > L - .5 ? cam(V(p.x - 1.5 - wijd(asp) * .4, 2.5 + wijd(asp) * .8, p.z + 3.2 + wijd(asp) * .9), V(p.x - .3, .1, p.z + .35), 38) : hoogte(t, sh, asp); return d; };
  scenes.baanE = naService(0, V(1.0, .05, -1.7), 'drop', 6.15); scenes.baanD = naService(1, V(6.35, .05, -2.82), 'lang', 6.15);
  const achter4 = [[-6.7, -5.94, -2.59, 2.59], [5.94, 6.7, -2.59, 2.59]].map(v => [...v, GEEL, .9]), breed = (t, s, asp) => { const D = 16.5 + clamp(1.5 - asp, 0, .9) * 9; return cam(V(-D * .26, D * .74, D * .6), V(0, 0, 0), 36); };
  scenes.stroken = { ...scenes.team, geenDak: 1, vlakken: [[-6.7, 6.7, -3.05, -2.59, OR, .9], [-6.7, 6.7, 2.59, 3.05, OR, .9], ...achter4], cam: breed, labels: [['Zijstrook', V(0, .05, 2.85), 1], ['Achterstrook', V(-5.5, .05, 0), 1]], geenNaam: 1, namen4: 0 };
  scenes.strook = { ...scenes.team, geenDak: 1, vlakken: achter4, cam: breed, geenNaam: 1, namen4: 0 }; scenes.baankaal = { ...scenes.team, geenDak: 1, cam: breed, geenNaam: 1, namen4: 0 };
  /* het dopje van dichtbij: X = waar het dopje landt, kant = waar de rok heen valt */
  function dopje(X, kant) {
    const G = 1.55, c = .0264 * G, T = 1.15, B = T + .55, h = .27, p = t => { if (t < T) { const u = clamp(t / T, 0, 1); return V(X - (1 - u) * .28, c + (1 - u ** 1.7) * 1.25, .2); } return V(X, c, .2); };
    const dir = t => { const a = t < T ? 0 : smooth((t - T) / .55), w = t > B ? Math.sin((t - B) * 16) * .1 * Math.exp(-(t - B) * 6) : 0, eind = V(-kant * Math.cos(h + w), -Math.sin(h + w), 0); return (t < T ? V(.22 * (1 - t / T), -1, 0) : V(.0, -1, 0).lerp(eind, a)).normalize(); };
    return { ...stil(klaar, klaar, { x: -3, z: 0, dir: 1, stance: S.klaar }, { x: 3.6, z: -1.5, dir: -1, stance: S.klaar }, {}), verberg: 'bo', geenNaam: 1, groot: G, begin: 0, vraag: B + .7, eind: B + 2.6, shuttle: t => { const d = dir(t); return { p: p(t).addScaledVector(d, .02), dir: d }; }, traag: t => t > T - .25 && t < T + .5 ? .4 : 1, merk: [{ t0: T + .02, t1: B + 2.6, p: V(X, .03, .2), r: .1 }], cam: (t, s, asp) => cam(V(X - .62 - wijd(asp) * .25, .62 + wijd(asp) * .25, 1.35 + wijd(asp) * .5), V(X + .02, .13, .17), 36) };
  }
  scenes.dopin = dopje(6.68, 1); scenes.dopuit = dopje(6.79, -1);

  /* ---------- les 4: service ---------- */
  scenes.schuin = land('enkelservice', 4.6, -1.9, { altijd: 1, ver: 1, eigen: [[-6.7, -1.98, 0, 2.59, '#8fb0ff', .85]] });
  const voeten = (x, o) => ({ ...scenes.klaar, voetB: staan(x, 1.2, 1, S.serve), shuttle: null, lus: [0, 40], cam: (t, s, asp) => cam(V(-.7 + wijd(asp) * .2, 1.3 + wijd(asp) * .4, 3.4 + wijd(asp) * 1.2), V(-2.4, .2, 1.1), 36), ...o });
  const hangB = d => { let h = null; const o = [blauw.pose, blauw.feet]; zet(blauw, d.poseB, d.voetB); h = hang(blauw.solve(.5)); [blauw.pose, blauw.feet] = o; d.shuttle = () => ({ p: h.p.clone(), dir: h.dir.clone() }); return d; };
  scenes.invak = hangB(voeten(-2.75, { vlakken: [[-6.7, -1.98, 0, 2.59, OR, .8]] })); scenes.oplijn = hangB(voeten(-2.13, {}));
  scenes.waarontv = hangB({ ...scenes.klaar, voetB: staan(-2.55, 1.2, 1, S.serve), verberg: 'o', lus: [0, 40], cam: hoogte });

  /* ---------- les 5: telling ---------- */
  scenes.zeg32 = { ...wachten(2.4, t => veer(.4)(t), {}), voetB: staan(-2.75, -1.1, 1, S.serve), voetO: staan(3.1, 1.1, -1), wolken: [{ t0: .3, t1: 2.3, w: 'blauw', x: '3 – 2' }], stand: () => [3, 2] };
  const bordje = (f, o) => ({ ...scenes.klaar, stand: f, cam: () => bordCam, geenNaam: 1, ...o }), vast = (a, b) => bordje(() => [a, b], { lus: [0, 40] });
  scenes.tot21 = bordje(t => [18 + Math.min(3, Math.floor(t / 1.2)), 18], { begin: 0, eind: 5.4, vraag: 4 });
  /* tussen 22 – 22 en 28 – 28 spoelen we door: elk punt komt voorbij */
  const R30 = [[0, 20, 20], [.85, 21, 20], [1.7, 21, 21], [2.55, 22, 21], [3.4, 22, 22], ...Array.from({ length: 12 }, (_, i) => [4.4 + i * .2, 23 + (i >> 1), 22 + ((i + 1) >> 1)]), [7.7, 29, 28], [8.7, 29, 29], [10.2, 30, 29]];
  scenes.tot30 = bordje(t => R30.filter(x => t >= x[0]).pop().slice(1), { begin: 0, eind: 12, vraag: 10.4, woord: t => t > 4.1 && t < 6.9 ? 'Snel vooruit' : null, woordNaam: 1 });
  scenes.b2018 = vast(20, 18); scenes.b2120 = vast(21, 20); scenes.b2929 = vast(29, 29);
  scenes.zegstand = { ...scenes.klaar, lus: [0, 40], cam: (t, s, asp) => cam(V(-.6, 1.6, 4.0 + wijd(asp) * 1.6), V(-2.3, 1.12, .6), 38) };

  /* ---------- les 6: twee keer raken ---------- */
  { const T1 = .95, T2 = 1.95, t1 = T2 + 1.35, p = V(4.7, .05, .9), tikje = onder(T1).map(([t, q]) => t >= T1 + .1 ? [t, { ...q, chest: 0, rh: [.3, -.02, .06], rd: [.75, .6, .1] }] : [t, q]);
    scenes.tweekeer = bouw({ poseB: poseTrack([[-3, klaar], ...tikje.slice(0, 4), ...boven(T2).slice(1), [t1 + 1.0, klaar], ...sip(t1 + 1.6)]), voetB: staan(-3.0, .1, 1, S.uitval), poseO: poseTrack([[-3, klaar], ...split(T2), [t1 + 1.0, klaar], ...blij(t1 + 1.4), [t1 + 3, rustP]]), voetO: staan(3.2, -.5, -1),
      slagen: [[T1, 'b', 'omhoog'], [T2, 'b', 'ver']], van: { p: V(3, 1, 0) }, eigen: { omhoog: (a, b) => [a, V(a.x + (b.x - a.x) * .3, b.y + 1.0, a.z), V(b.x, b.y + 1.0, b.z), b], ver: (a, b) => [a, V(-.6, 3.3, 0), V(4.0, 3.0, .7), b] }, einde: { t: t1, p, na: ligt(p) }, begin: 0, vraag: t1 + .6, eind: t1 + 3.0, punt: 'o' });
    const r = scenes.tweekeer.raak; scenes.tweekeer.merk = [{ t0: T1 - .02, t1: T1 + .5, p: r[0].p, r: .3 }, { t0: T2 - .02, t1: T2 + .55, p: r[1].p, r: .3 }]; scenes.tweekeer.traag = t => t > T1 - .15 && t < T2 + .25 ? .6 : 1; }

  /* ---------- les 7: let, was de ander klaar? ---------- */
  { const veters = { hip: 0, chest: 0, lean: 52, cr: .3, rh: [.2, -.4, .12], rd: [.6, -.1, .7], lh: [.24, -.42, -.02], face: 0 }, op = { hip: 0, chest: 0, lean: 6, cr: .04, rh: [.1, -.26, .1], rd: [.8, .1, .2], lh: [.2, .16, -.2], face: .6 }, t1 = 1.75, p = V(4.3, .05, -1.7);
    const maak = o => Object.assign(bouw({ poseB: poseTrack([[-3, klaar], [t1 + .4, klaar], [t1 + .8, { ...klaar, face: .3 }]]), voetB: staan(-2.5, 1.1, 1), poseO: poseTrack([[-3, veters], [-.6, { ...veters, lean: 49 }], [.4, veters], [1.3, { ...veters, lean: 50 }], [t1 + .1, veters], [t1 + .6, op], [t1 + 2.2, op], [t1 + 2.7, klaar]]), voetO: staan(3.2, -.8, -1, S.rust), slagen: [], van: { p: V(-2.5, 1, 1), duur: 1.6 }, einde: { t: t1, p, na: ligt(p) }, begin: 0, vraag: t1 + 1.5, eind: t1 + 3.2, kijkO: t => t < t1 + .1 ? V(2.6, 0, -.8) : t < t1 + 1.3 ? p : null }), o);
    const zeg = { t0: t1 + .6, t1: t1 + 2.6, w: 'oranje', x: 'Ik was niet klaar!' }; scenes.nietklaar = maak({ wolken: [zeg], badge: [t1 + 1.6, 'Let: opnieuw'] }); scenes.nietklaarV = maak({ wolken: [zeg] });
    const T = 1.5, np = V(.09, 1.12, -.35), n1 = T + .75, slag = o => Object.assign(bouw({ poseB: poseTrack([[-3, klaar], ...split(T), [n1 + 3, klaar]]), voetB: staan(-2.5, 1.1, 1), poseO: poseTrack([[-3, rustP], [T - 1.0, rustP], ...boven(T), [n1 + .5, klaar], [n1 + .9, op], [n1 + 3, op]]), voetO: footwork({ x: 3.7, z: -.7, dir: -1, stance: S.rust }, [{ t0: T - .85, t1: T - .25, x: 4.2, z: -.8, n: 2, last: 'R', stance: S.zij }]), slagen: [[T, 'o', 'innet']], van: { p: V(-2.5, 1, 1) }, eigen: { innet: (a, b) => [a, a.clone().lerp(b, .35).add(V(0, .25, 0)), a.clone().lerp(b, .75).add(V(0, .16, 0)), b] },
      einde: { t: n1, p: np, ring: false, na: e => { const u = clamp(e / .5, 0, 1); return { p: V(np.x + .1 + u * .25, Math.max(.05, np.y - (np.y - .05) * u * u), np.z), dir: V(-.5 + u * 1.3, -.7 + u * .5, .1).normalize() }; } }, net: { t: n1, z: np.z }, begin: 0, vraag: n1 + 1.7, eind: n1 + 3.2 }), o), zeg2 = { t0: n1 + .8, t1: n1 + 3, w: 'oranje', x: 'Ik was niet klaar!' };
    scenes.tochslaan = slag({ wolken: [zeg2], badge: [n1 + 1.7, 'Geen let'] }); scenes.tochslaanV = slag({ wolken: [zeg2] }); }

  /* ---------- les 8: dubbel ---------- */
  { const T1 = 1.35, T2 = 2.95, idle = (...L) => poseTrack([[-3, klaar], ...L.flat(), [8, klaar]]);
    scenes.dubserv = bouw({ poseB: idle(split(T1), split(T2)), voetB: staan(-2.6, 1.35, 1), poseO: idle(boven(T1).slice(0, 7), [[T1 + .8, klaar]], split(T2)), voetO: footwork({ x: 3.0, z: -1.3, dir: -1, stance: S.klaar }, [{ t0: .15, t1: T1 - .35, x: 3.9, z: -1.35, n: 2, last: 'R', stance: S.zij, yaw: 40 }, { t0: T1 + .4, t1: T1 + 1.2, x: 3.2, z: -1.3, n: 2, last: 'R', stance: S.klaar }]),
      extra4: { b2: { pose: idle(split(T1), boven(T2).slice(0, 7), [[T2 + .8, klaar]]), feet: footwork({ x: -3.6, z: -1.35, dir: 1, stance: S.klaar }, [{ t0: T1 + .3, t1: T2 - .35, x: -4.4, z: -1.3, n: 3, last: 'R', stance: S.zij, yaw: 45 }]) }, o2: { pose: idle(split(T1 - .9), split(T2)), feet: staan(3.8, 1.4, -1) } },
      slagen: [[T1, 'o', 'clear'], [T2, 'b2', 'clear']], van: { p: V(-2.6, 1, 1.35), duur: 1.4 }, einde: { t: T2 + 1.6, p: V(4.6, 2.2, 1.2), ring: false }, begin: 0, vraag: T2, eind: T2 + 1.0, deur: 1, namen4: 1 }); scenes.dubserv.vlakken = t => t < T1 + .2 ? [vl('dubbelservice', OR, .8)] : null; scenes.dubserv.merk = [{ t0: T1 - .5, t1: T1 + .5, p: scenes.dubserv.raak[0].p, r: .36 }];
    scenes.dubstil = hangB({ ...scenes.klaar, voetB: staan(-2.55, 1.35, 1, S.serve), voetO: staan(3.2, -1.3, -1), poseO: veer(.4), extra4: rust4([-3.7, -1.35], [3.8, 1.4]), namen4: 1, lus: [0, 40] }); }

  /* ---------- les 9: sportief ---------- */
  scenes.mis = { ...scenes.afleiden, wolken: scenes.afleiden.wolken.map(w => ({ ...w, x: 'MIS!' })) }; scenes.best = scenes.terug;
  { const slap = { hip: 0, chest: 0, lean: 7, side: 3, cr: .02, rh: [.05, -.38, .06], rd: [.4, -.9, .1], lh: [.04, -.39, -.05], face: -.2 }, t1 = 1.75, p = V(-3.0, .05, .95); scenes.weggeef = bouw({ poseB: poseTrack([[-3, slap], [0, { ...slap, side: -3 }], [1.4, slap], [t1 + .5, { ...slap, lean: 12 }], [t1 + 2.5, slap]]), voetB: staan(-3.7, -.3, 1, S.rust), poseO: poseTrack([[-3, klaar], [t1 + .2, klaar], [t1 + .8, { ...klaar, cr: .02, face: -.1 }]]), voetO: staan(2.6, -.4, -1), slagen: [], van: { p: V(2.6, 1, 0), duur: 1.6 }, einde: { t: t1, p, na: ligt(p) }, begin: 0, vraag: t1 + 1.2, eind: t1 + 2.6, kijkB: () => V(-1, 1.0, 6) }); }
  { /* een boks boven het net, met de vrije hand */
    const BOKS = .0, T = 1.5, uit = { ...rustP, rh: [-.04, -.37, .12], rd: [-.4, -.88, .2], face: .7 }, geef = y => ({ hip: 0, chest: 12, lean: 9, cr: 0, rh: [-.04, -.37, .12], rd: [-.4, -.88, .2], lh: [.35 - y, .345 - y * .9, .05 - y * .9], face: .8 }), PP = poseTrack([[-1, uit], [.9, uit], [T - .3, geef(.13)], [T, geef(0)], [T + .12, geef(.004)], [T + .5, geef(.002)], [T + .8, geef(.08)], [T + 1.0, geef(.09)], [T + 1.5, uit], [6, uit]]);
    const gang = (x, z, x0, d) => footwork({ x: x0, z: d > 0 ? .5 : -.5, dir: d, stance: S.rust }, [{ t0: -.4, t1: 1.05, x, z, n: 4, last: 'R', stance: { R: [.1, .11, 5], L: [-.1, -.11, -5] } }]); let x = -.7, z = .2; for (let i = 0; i < 8; i++) { zet(blauw, PP, gang(x, z, -2.4, 1)); const h = blauw.solve(T).lhand; x -= h.x + BOKS; z -= h.z; }
    scenes.handen = { ...scenes.highfive, poseB: PP, poseO: PP, voetB: gang(x, z, -2.4, 1), voetO: gang(-x, -z, 2.4, -1), raak: [], klap: T, doe: { blauw: { boks: t => t > T - .42 && t < T + 1.0 }, oranje: { boks: t => t > T - .42 && t < T + 1.0 } }, wolken: [{ t0: T + .2, t1: 3.6, w: 'blauw', x: 'Goed gespeeld!' }], begin: 0, eind: 3.8, vraag: 2, cam: (t, s, asp) => cam(V(-.2, 2.05, 3.7 + clamp(1.3 - asp, 0, .6) * 2.0), V(0, 1.3, 0), 36) }; }

  /* ---------- les 10: lob en drop ---------- */
  scenes.lob = { ...scenes.terug, merk: scenes.onderhands.merk, vraag: 3.75, eind: 4.05, deur: 1, badge: null };
  { const T = 1.5, t1 = T + 1.05, p = V(.95, .05, .15); scenes.drop = bouw({ poseB: poseTrack([[-3, klaar], ...boven(T), [t1 + .8, klaar]]), voetB: footwork({ x: -3.6, z: 0, dir: 1, stance: S.klaar }, [{ t0: .3, t1: 1.05, x: -4.5, z: -.1, n: 3, last: 'R', stance: S.zij, yaw: 45 }, { t0: T + .6, t1: T + 1.4, x: -3.4, z: 0, n: 3, last: 'R', stance: S.klaar }]), poseO: poseTrack([[-3, klaar], ...split(T), [t1 - .1, { hip: -10, chest: -16, lean: 22, cr: .1, rh: [.3, -.05, .1], rd: [.8, .3, 0], lh: [-.1, -.1, -.24], face: .6 }], [t1 + .9, klaar]]), voetO: footwork({ x: 3.4, z: .1, dir: -1, stance: S.klaar }, [{ t0: .2, t1: 1.1, x: 5.0, z: .1, n: 3, last: 'R', stance: S.klaar }, { t0: T + .3, t1: t1 + .1, x: 3.4, z: .1, n: 3, last: 'R', stance: S.klaar }]),
      slagen: [[T, 'b', 'drop']], van: { p: V(3.4, 1, 0) }, einde: { t: t1, p, na: ligt(p) }, begin: 0, vraag: t1 + .5, eind: t1 + 1.6 }); scenes.drop.merk = [{ t0: T - .35, t1: T + .5, p: scenes.drop.raak[0].p, r: .36 }]; }

  /* ---------- plaatjes voor de lesroute ---------- */
  const veld = (p, d, f) => () => cam(p, d, f); Object.assign(fotos, {
    plekf: [scenes.leeg, 1.9, veld(V(-5.4, 7.2, 7.4), V(1.6, 0, .1), 40)], vakEf: [{ ...scenes.vakE, namen4: 0 }, 1.5, veld(V(-4.6, 7.4, 7.6), V(1.8, 0, -.3), 40)], baanDf: [scenes.stroken, .5, veld(V(-4, 11.5, 11), V(0, 0, .2), 46)], schuinf: [scenes.oplijn, .5, veld(V(-.7, 1.3, 4.4), V(-2.4, .6, 1.0), 40)],
    bord2: [scenes.b2929, .5, () => cam(V(-1.0, 1.3, -2.6), V(.02, 1.08, -4.35), 40)], tweef: [scenes.tweekeer, 1.4, close(V(-1.0, 1.8, 4.6), V(-2.7, 1.5, .1), 42)], letf2: [scenes.nietklaar, 1.0, close(V(1.0, 1.7, 3.6), V(3.1, .75, -.8), 40)], dubf: [scenes.dubstil, .5, close(V(-7.4, 4.4, 7.2), V(.1, .5, 0), 42)], handf: [scenes.handen, 1.52, close(V(-.2, 1.95, 4.0), V(0, 1.25, 0), 36)], lobf: [scenes.lob, 2.55, close(V(-1.9, 1.75, 5.2), V(-1.0, 1.35, 0), 42)] });
  const uitN2 = { ...maakNiveau3({ sp, scenes, fotos, bouw, stil, close, onder, sip, rustP, cam, wachten, bordCam, land, hoogte, hangB, veer, rust4, staan, wijd, ligt, vast, ...diep }), land, uitland, maakPlek, maakPlekRaak, V: THREE.Vector3 };
  for (const d of Object.values(scenes)) if (d && d.cam === hoogte) d.geenDak = 1; return uitN2;
}

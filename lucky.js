/* Lucky in 3D: een shuttle met gezicht, armen en houdingen. +x = naar de kijker, +y = omhoog, -z = in beeld rechts */
import * as THREE from 'three';
import { kantelstand, maakTelefoon, hoek } from './kantel.js';
import { Rollen, ROL } from './rollen.js';
import { maakLamp } from './lamp3d.js';
import { V, clamp, smooth, stof, mesh, bol, Bundel, rgb, canvas, kleurTex, maakHand } from './uiterlijk.js';
import { Tube, ik, chain } from './speler.js';
const PI = Math.PI, Y0 = .4, Y1 = 1.5, N = 14;
const straal = y => { const u = clamp((y - Y0) / (Y1 - Y0), 0, 1); return .315 + .33 * Math.pow(u, .92); };
const op = (y, z, d = 0) => { const r = straal(y) + d; return Math.sqrt(Math.max(.002, r * r - z * z)); };
/* gezicht: ogen op hoogte EY en EZ uit het midden, met stralen RZ en RY; VOL = dikte van de lippen */
const EY = .9, EZ = .162, RZ = .104, RY = .128, VOL = .025;
/* bol schijfje dat de ronding van de shuttle volgt; y is ten opzichte van EY */
function koepel(cz, cy, rz, ry, d, hoog, seg = 40, ring = 14) {
  const P = [], U = [], I = []; for (let j = 0; j <= ring; j++) for (let i = 0; i <= seg; i++) { const q = j / ring, a = i / seg * PI * 2, z = cz + Math.cos(a) * rz * q, y = cy + Math.sin(a) * ry * q; P.push(op(EY + y, z, d + hoog * Math.sqrt(1 - q * q)), y, z); U.push(.5 - Math.cos(a) * q / 2, .5 + Math.sin(a) * q / 2); }
  for (let j = 0; j < ring; j++) for (let i = 0; i < seg; i++) { const a = j * (seg + 1) + i, b = a + 1, c = a + seg + 1, e = c + 1; I.push(a, b, c, b, e, c); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g;
}
/* taps toelopend lijntje over de shuttle; punten [z, y, afstand] */
function haal(Q, r, f, seg = 26) { const c = new THREE.CatmullRomCurve3(Q.map(([z, y, d]) => V(op(EY + y, z, d), y, z))), g = new THREE.TubeGeometry(c, seg, r, 8), p = g.attributes.position; for (let i = 0; i <= seg; i++) { const m = c.getPointAt(i / seg), k = Math.max(.02, f(i / seg)); for (let j = 0; j <= 8; j++) { const n = i * 9 + j; p.setXYZ(n, m.x + (p.getX(n) - m.x) * k, m.y + (p.getY(n) - m.y) * k, m.z + (p.getZ(n) - m.z) * k); } } g.computeVertexNormals(); return g; }
const oogTex = () => kleurTex(canvas(384, 512, (x, w, h) => {
  const cx = w / 2; x.fillStyle = '#ffffff'; x.fillRect(0, 0, w, h); const s = x.createLinearGradient(0, 0, 0, h * .5); s.addColorStop(0, '#aebbe6'); s.addColorStop(1, '#ffffff'); x.fillStyle = s; x.fillRect(0, 0, w, h * .5);
  const iy = h * .5, rx = w * .375, ry = h * .355; x.save(); x.beginPath(); x.ellipse(cx, iy, rx, ry, 0, 0, 7); x.clip(); const g = x.createLinearGradient(0, iy - ry, 0, iy + ry); g.addColorStop(0, '#14206e'); g.addColorStop(.5, '#2b4fe0'); g.addColorStop(1, '#7db4ff'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.restore(); x.lineWidth = 13; x.strokeStyle = '#12123a'; x.beginPath(); x.ellipse(cx, iy, rx, ry, 0, 0, 7); x.stroke(); x.fillStyle = '#0c0c2a'; x.beginPath(); x.ellipse(cx, iy - 4, w * .2, h * .2, 0, 0, 7); x.fill();
}));

/* houdingen: h/hl = handen (naast de schouder), kan = overhellen, hoofd draaien, mond, wenkbrauw */
const H = {
  rust: { r: [.22, -.42, -.24], l: [.22, -.42, .24], kan: 0, draai: 0, buk: 0, lach: 1, open: .34, br: 0, brs: 0, dicht: 0, hop: .012, snel: 2.2 },
  uitleg: { r: [.42, .34, -.42], l: [.24, -.3, .16], kan: .07, draai: .2, buk: 0, lach: 1, open: .42, br: .03, brs: 0, dicht: 0, hop: .014, snel: 2.4, wijs: 1 },
  zwaai: { r: [.16, .5, -.34], l: [.2, -.34, .28], kan: .05, draai: 0, buk: 0, lach: 1, open: .75, br: .04, brs: 0, dicht: 0, hop: .03, snel: 4, zw: 1 },
  denk: { r: [.42, -.02, .2], l: [.36, -.22, -.12], kan: -.08, draai: -.12, buk: 0, lach: .25, open: 0, br: .035, brs: .16, dicht: 0, hop: .008, snel: 1.5 },
  hint: { r: [.3, .47, -.26], l: [.24, -.34, .18], kan: .06, draai: .1, buk: 0, lach: 1, open: .5, br: .06, brs: 0, dicht: 0, hop: .014, snel: 2.4, wijs: 1, lamp: 1 },
  juich: { r: [.1, .55, -.3], l: [.1, .55, .3], kan: 0, draai: 0, buk: 0, lach: 1, open: 1, br: .06, brs: 0, dicht: 1, hop: .17, snel: 6.4 },
  oei: { r: [.3, .44, -.04], l: [.22, -.4, .2], kan: -.1, draai: -.08, buk: .08, lach: -.75, open: 0, br: .02, brs: .3, dicht: 0, hop: .006, snel: 1.6, zweet: 1 },
  /* openingsscherm: scheef zwevend, zwaait met zijn racket; kader = wat er in beeld moet passen [z0, z1, y0, y1] */
  racket: { l: [.12, -.24, .36], r: [.24, .04, -.3], kan: -.245, draai: 0, buk: 0, lach: 1, open: .62, br: .03, brs: 0, dicht: 0, hop: 0, snel: 1.85, racket: 1, kader: [-1.2, .84, -.12, 1.8] }
};
Object.assign(H, ROL); H.kantel = { r: [.24, -.36, -.17], l: [.4, 0, .13], kan: 0, draai: 0, buk: 0, lach: 1, open: .5, br: .035, brs: 0, dicht: 0, hop: .014, snel: 2.4, tel: 1 };
/* vertellen met de handen, zoals een weerman: open handen die rustig van gebaar naar gebaar gaan. na = houding na TWEE seconden */
const TWEE = 2; H.vertel = { r: [.34, -.1, -.28], l: [.34, -.1, .28], kan: 0, draai: 0, buk: 0, lach: 1, open: .45, br: .035, brs: 0, dicht: 0, hop: .012, snel: 2.4, praat: 'rl' };
H.zwaai.na = 'rust'; H.groet = { ...H.zwaai, na: 'vertel' }; H.feest = { ...H.juich, na: 'vertel', hoog: 1 }; H.vertelhint = { ...H.vertel, lamp: 1 }; H.wijsvertel = { ...H.uitleg, praat: 'l' };
/* gebaren: [hoe lang, rechterhand, linkerhand, overhellen, draaien]; handen als [naar voren, omhoog, naar buiten] vanaf de schouder. Rechts = in beeld rechts */
const GEBAAR = [
  [1.15, [.22, .0, .42], [.22, .0, .42], 0, 0],
  [1.35, [.16, .3, .42], [.36, -.24, .12], .06, .16],
  [1.05, [.42, -.14, .06], [.36, -.1, .22], .01, .04],
  [1.35, [.36, -.24, .12], [.16, .3, .42], -.06, -.16],
  [1.1, [.4, -.16, .02], [.4, -.16, .02], 0, 0],
  [1.3, [.16, .18, .46], [.16, .18, .46], 0, 0],
  [1.3, [.18, .12, .48], [.42, -.12, -.1], .07, .2],
  [1.0, [.34, -.18, .22], [.2, .08, .42], -.03, -.08]
], GDUUR = GEBAAR.reduce((n, g) => n + g[0], 0);
/* stand van een hand (1 = rechts, 2 = links) of het lijf (3, 4) op tijd t: vloeiend erheen in .7 s, daarna even blijven hangen */
const gebaar = (t, w) => { let u = ((t % GDUUR) + GDUUR) % GDUUR, i = 0; while (u >= GEBAAR[i][0]) u -= GEBAAR[i++][0]; const a = GEBAAR[(i || GEBAAR.length) - 1][w], b = GEBAAR[i][w], k = smooth(clamp(u / .7, 0, 1)), m = (x, y) => x + (y - x) * k; return Array.isArray(b) ? b.map((y, j) => m(a[j], y)) : m(a, b); };
/* zelfde ritme als de getekende Lucky: 1,6 s, met een uithaal op 30% en een tegenzwaai op 55% */
const slinger = t => { const u = (t / 1.6) % 1, k = [[0, 0], [.3, .28], [.55, -.14], [1, 0]]; let i = 0; while (u > k[i + 1][0]) i++; return k[i][1] + (k[i + 1][1] - k[i][1]) * smooth((u - k[i][0]) / (k[i + 1][0] - k[i][0])); };

export class Lucky {
  constructor(doek, env) {
    this.env = env; this.kwijt = 0; const R = this.R = this.maakR(doek);
    const s = this.scene = new THREE.Scene(); s.environment = env(R); s.environmentIntensity = .55; s.add(new THREE.HemisphereLight('#f2f6ff', '#b9a79a', .55));
    const z = new THREE.DirectionalLight('#fff1dc', 2.5); z.position.set(4, 5, -2.6); z.castShadow = true; z.shadow.mapSize.set(1024, 1024); z.shadow.radius = 4; z.shadow.normalBias = .02; Object.assign(z.shadow.camera, { left: -1.4, right: 1.4, top: 1.6, bottom: -1.4, near: 1, far: 12 }); s.add(z);
    const t = new THREE.DirectionalLight('#a9c4ff', 1.7); t.position.set(-4, 3, 3); s.add(t);
    this.cam = new THREE.PerspectiveCamera(26, 1, .1, 40); this.w = this.h = 0; this.kijk = V(6, 1.2, 0); this.praat = 0; this.t = 0; this.st = JSON.parse(JSON.stringify(H.rust)); this.sn = {}; this.doel = H.rust; this.schaal = 1;
    this.bouw();
  }
  bouw() {
    const G = this.g = new THREE.Group(); this.scene.add(G); const L = this.lijf = new THREE.Group(); G.add(L);
    const wit = rgb('#ffffff'), bl = rgb('#c9d3ee'), B = new Bundel(), golf = a => .055 * Math.abs(Math.sin(a * N / 2)), rib = a => Math.pow(Math.abs(Math.cos(a * N / 2)), 26);
    /* rok: veren met nerf en geschulpte rand; dubbelwandig zodat je er van boven in kijkt */
    B.raster(168, 40, (u, v) => { const a = u * PI * 2, top = Y1 + .075 - .06 + golf(a), f = v < .47 ? v / .47 : v < .53 ? 1 : 1 - (v - .53) / .47, bin = v > .5, y = Y0 + (top - Y0) * f, r = straal(Math.min(y, Y1)) + (y > Y1 ? (y - Y1) * .3 : 0) + (bin ? -.03 : 0) + (bin ? 0 : .012 * rib(a) - .010 * Math.pow(Math.abs(Math.sin(a * N / 2)), 30)), n = Math.pow(Math.abs(Math.sin(a * N / 2)), 40); const k = bin ? bl.map((x, i) => x * (.45 + .5 * f)) : wit.map((x, i) => x + (bl[i] - x) * clamp(n * .85 + (1 - f) * .18, 0, 1)); return [Math.cos(a) * r, y, Math.sin(a) * r, ...k]; });
    const M = this.M = { rok: stof({ color: '#fff', vertexColors: true, roughness: .55 }, .16), dop: stof({ color: '#fffdf8', roughness: .38 }, .14), groen: stof({ color: '#2b3bd8', roughness: .5 }, .15), oog: new THREE.MeshStandardMaterial({ color: '#14143a', roughness: .08, envMapIntensity: 1.3 }), wit: new THREE.MeshBasicMaterial({ color: '#fff' }), lijn: stof({ color: '#1a1a48', roughness: .5 }, 0), blos: new THREE.MeshStandardMaterial({ color: '#ff8f86', transparent: true, opacity: .62, roughness: .9 }), mouw: stof({ color: '#f07f1a', roughness: .75 }, .25), huid: stof({ color: '#fff', vertexColors: true, roughness: .55 }, .28, .1), boord: stof({ color: '#fff', roughness: .85 }, .2), lamp: new THREE.MeshStandardMaterial({ color: '#ffd23e', emissive: '#ffb400', emissiveIntensity: .75, roughness: .15 }), druppel: new THREE.MeshStandardMaterial({ color: '#7cc4ff', roughness: .08, envMapIntensity: 1.4 }) };
    mesh(L, B.klaar(), M.rok);
    const dp = []; for (let i = 0; i <= 22; i++) { const a = i / 22 * PI / 2; dp.push(new THREE.Vector2(Math.sin(a) * .39 + 1e-4, .36 - Math.cos(a) * .36)); } dp.push(new THREE.Vector2(.392, .4), new THREE.Vector2(.375, .425), new THREE.Vector2(.3, .43)); mesh(L, new THREE.LatheGeometry(dp, 56), M.dop);
    const gr = []; for (let i = 0; i <= 14; i++) { const a = i / 14 * PI * 2; gr.push(new THREE.Vector2(.384 + Math.cos(a) * .017, .385 + Math.sign(Math.sin(a)) * Math.abs(Math.sin(a)) ** .5 * .034)); } mesh(L, new THREE.LatheGeometry(gr, 56), M.groen);
    /* hoofdband met naam */
    const bt = kleurTex(canvas(2048, 256, (x, w, h) => { const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, '#ff9a35'); g.addColorStop(1, '#ec760f'); x.fillStyle = g; x.fillRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.9)'; x.fillRect(0, 20, w, 9); x.fillRect(0, h - 29, w, 9); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '400 172px "Lilita One",Arial'; for (const c of [512, 1536]) x.fillText('Lucy', c, 188); }));
    const by0 = 1.13, by1 = 1.345, bg = new THREE.CylinderGeometry(1, 1, 1, 96, 8, true), bp = bg.attributes.position; for (let i = 0; i < bp.count; i++) { const x = bp.getX(i), z = bp.getZ(i), v = bp.getY(i) + .5, a = Math.atan2(z, x), y = by0 + (by1 - by0) * v, r = straal(y) + .016 + .014 * Math.sin(v * PI); bp.setXYZ(i, Math.cos(a) * r, y, Math.sin(a) * r); } bg.computeVertexNormals();
    const band = mesh(L, bg, stof({ map: bt, roughness: .8, side: THREE.DoubleSide }, .15)); bt.wrapS = THREE.RepeatWrapping; this.bandTex = bt;
    /* gezicht */
    const oogk = oogTex(), glans = new THREE.MeshStandardMaterial({ map: oogk, roughness: .16, envMapIntensity: .7, emissive: '#fff', emissiveMap: oogk, emissiveIntensity: .22 });
    this.ogen = []; for (const s of [-1, 1]) {
      const groep = () => { const g = new THREE.Group(); g.position.y = EY; L.add(g); return g; }, open = groep(), dicht = groep(), gl = new THREE.Group(); open.add(gl); const zet = (g, geo, m) => { const q = mesh(g, geo, m); q.castShadow = false; return q; };
      zet(open, koepel(s * EZ, 0, RZ, RY, .016, .026), glans); zet(gl, koepel(s * EZ - RZ * .3, RY * .4, RZ * .3, RY * .25, .046, .004), M.wit); zet(gl, koepel(s * EZ + RZ * .32, -RY * .42, RZ * .14, RY * .11, .042, .003), M.wit);
      /* bovenste ooglid: loopt naar buiten toe dikker uit */
      const rand = (a, f = 1, d = .02) => [s * (EZ + Math.cos(a) * RZ * f), Math.sin(a) * RY * f, d], lid = []; for (let i = 0; i <= 12; i++) lid.push(rand(2.75 - i / 12 * 2.55, 1.0, .022)); lid.push([s * (EZ + RZ * 1.2), RY * .34, .026]); zet(open, haal(lid, .0125, t => (.25 + .95 * smooth(t * 1.15)) * (1 - .95 * smooth((t - .86) / .14)), 48), M.lijn);
      for (const [a, l, k] of [[1.12, .046, .5], [.76, .058, .5], [.4, .056, .55]]) { const [z0, y0] = rand(a, .98), nz = s * Math.cos(a * .82), ny = Math.sin(a * .82); zet(open, haal([[z0, y0, .022], [z0 + nz * l * .55, y0 + ny * l * .5, .03], [z0 + nz * l, y0 + ny * l + l * k * .55, .034]], .0112, t => 1.05 - .92 * t, 14), M.lijn); }
      /* dicht oog: boogje met wimpers */
      const bg = u => [s * EZ + u * RZ * 1.02, RY * .5 * (1 - u * u) - .03, .016], B = []; for (let i = 0; i <= 12; i++) B.push(bg(i / 6 - 1)); zet(dicht, haal(B, .0155, t => .55 + .5 * Math.sin(t * PI), 30), M.lijn);
      for (const [u, ang, l] of [[.55, .85, .042], [.8, .5, .048], [.98, .12, .046]]) { const [z0, y0] = bg(s * u), nz = s * Math.cos(ang), ny = Math.sin(ang); zet(dicht, haal([[z0, y0, .018], [z0 + nz * l * .55, y0 + ny * l * .5, .024], [z0 + nz * l, y0 + ny * l + l * .25, .028]], .011, t => 1.05 - .92 * t, 14), M.lijn); }
      
      /* wenkbrauw: slanker, mooi gebogen */
      const Q = []; for (let i = 0; i <= 8; i++) { const u = i / 8 * 2 - 1; Q.push(V(.014, -.008 + .034 * (1 - u * u) + s * u * .004, u * .07)); } const c = new THREE.CatmullRomCurve3(Q), g = new THREE.TubeGeometry(c, 24, .0125, 8), p = g.attributes.position; for (let i = 0; i <= 24; i++) { const m = c.getPointAt(i / 24), t = s > 0 ? i / 24 : 1 - i / 24, k = .35 + .75 * Math.pow(Math.sin(clamp(1 - t * .93, 0, 1) * PI * .62 + .12), 1); for (let j = 0; j <= 8; j++) { const n = i * 9 + j; p.setXYZ(n, m.x + (p.getX(n) - m.x) * k, m.y + (p.getY(n) - m.y) * k, m.z + (p.getZ(n) - m.z) * k); } } g.computeVertexNormals(); const br = new THREE.Group(); br.position.set(op(1.055, s * .158, .004), 1.055, s * .166); br.rotation.y = -Math.atan2(s * .158, op(.905, .158)); L.add(br); mesh(br, g, M.lijn).castShadow = false;
      const bz = s * .292, by = .752; mesh(L, bol, M.blos, [op(by, bz) + .001, by, bz], [.012, .04, .056], [0, -Math.atan2(bz, op(by, bz)), .27]).castShadow = false;
      this.ogen.push({ s, open, gl, dicht, br });
    }
    const nU = 18, nV = 6, mt = kleurTex(canvas(128, 128, x => { x.fillStyle = '#74202e'; x.fillRect(0, 0, 128, 128); x.fillStyle = '#ef7d86'; x.beginPath(); x.ellipse(64, 122, 42, 44, 0, 0, 7); x.fill(); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(5, 0); x.lineTo(123, 0); x.quadraticCurveTo(112, 40, 64, 44); x.quadraticCurveTo(16, 40, 5, 0); x.fill(); }));
    this.mg = new THREE.PlaneGeometry(1, 1, nU, nV); mesh(L, this.mg, new THREE.MeshStandardMaterial({ map: mt, roughness: .5, side: THREE.DoubleSide })).castShadow = false; const lipM = stof({ color: '#e06a78', roughness: .3 }, .12), lip = (m, n) => { const t = new Tube(m, n, 2, 4, 14); t.mesh.castShadow = false; L.add(t.mesh); return t; }; this.lb = lip(lipM, 33); this.lo = lip(lipM, 33); this.naad = lip(stof({ color: '#7e2038', roughness: .6 }, 0), 25);
    /* armen */
    const T = (m, n, p) => { const t = new Tube(m, n, p, 4, 18); L.add(t.mesh); return t; }; this.arm = { r: T(M.mouw, 18), l: T(M.mouw, 18) }; this.bo = { r: T(M.boord, 4, 2), l: T(M.boord, 4, 2) };
    const c = { skin: '#f4c39d', blush: '#e98d74' }; this.hand = {}; for (const k of 'rl') { const g = new THREE.Group(); L.add(g); this.hand[k] = { g, los: mesh(g, maakHand(c, 1.75, k === 'l' ? 'los' : 'los'), M.huid), wijs: mesh(g, maakHand(c, 1.75, 'wijs'), M.huid) }; }
    /* racket voor het openingsscherm: kort en rond, net als bij de getekende Lucky */
    const rk = this.racket = new THREE.Group(), navy = stof({ color: '#1d1d55', roughness: .35 }, .3), ry = .47, ra = .18, rb = .22, ring = []; for (let i = 0; i < 48; i++) { const a = i / 48 * PI * 2; ring.push(V(0, ry + Math.sin(a) * rb, Math.cos(a) * ra)); }
    mesh(rk, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(ring, true), 72, .023, 10, true), navy); mesh(rk, new THREE.CylinderGeometry(.018, .022, .3, 14), navy, [0, .13, 0]); mesh(rk, new THREE.CylinderGeometry(.034, .04, .24, 18), stof({ color: '#2b3bd8', roughness: .7 }, .2), [0, -.02, 0]); mesh(rk, new THREE.CylinderGeometry(.044, .044, .025, 18), navy, [0, -.145, 0]);
    const st = kleurTex(canvas(256, 320, (x, w, h) => { for (const [k, d] of [['rgba(29,29,85,.45)', 10], ['#fff', 6]]) { x.strokeStyle = k; x.lineWidth = d; x.beginPath(); for (let i = 1; i < 7; i++) { x.moveTo(i / 7 * w, 0); x.lineTo(i / 7 * w, h); } for (let i = 1; i < 9; i++) { x.moveTo(0, i / 9 * h); x.lineTo(w, i / 9 * h); } x.stroke(); } }));
    mesh(rk, new THREE.CircleGeometry(1, 40), new THREE.MeshStandardMaterial({ map: st, transparent: true, side: THREE.DoubleSide, roughness: .6, emissive: '#fff', emissiveMap: st, emissiveIntensity: .25, depthWrite: false }), [0, ry, 0], [ra, rb, 1], [0, PI / 2, 0]).castShadow = false;
    this.racket.visible = false; L.add(this.racket); this.greep = mesh(this.hand.r.g, maakHand(c, 1.75, 'greep'), M.huid); this.greep.visible = false;
    this.rol = new Rollen(L, M, straal, EY, EZ);
    /* lampje en zweetdruppel */
    const lp = this.lamp = new THREE.Group(); lp.position.set(0, 1.93, 0); L.add(lp); maakLamp(lp);
    this.zweet = mesh(L, new THREE.LatheGeometry([[0, .09], [.012, .06], [.035, .012], [.04, -.012], [.03, -.036], [0, -.05]].map(q => new THREE.Vector2(...q)), 20), M.druppel, [op(1.0, .4), 1.02, .43]);
    const sv = kleurTex(canvas(128, 128, x => { const g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(14,20,80,.55)'); g.addColorStop(.5, 'rgba(14,20,80,.25)'); g.addColorStop(1, 'rgba(14,20,80,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); })); this.sch = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: sv, transparent: true, depthWrite: false })); this.sch.rotation.x = -PI / 2; this.scene.add(this.sch);
  }
  zet(n) { this.doel = H[n] || H.rust; this.naam = n; this.sinds = 0; if (n === 'juich' || n === 'feest') this.t = 0; }
  maakR(doek) { const R = new THREE.WebGLRenderer({ canvas: doek, antialias: true, alpha: true }); R.setPixelRatio(Math.min(devicePixelRatio || 1, 2)); R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.22; R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; return R; }
  /* laat de telefoon het beeld los, dan krijgt Lucky een nieuw doek */
  herstel(nu, dwing) {
    if (dwing) this.kwijt = nu; else if (!this.R.getContext().isContextLost()) { this.kwijt = 0; return false; } if (!this.kwijt) { this.kwijt = nu + 250; return false; } if (nu < this.kwijt) return false;
    this.kwijt = nu + 1500; const oud = this.R, d = oud.domElement.cloneNode(false); let n; try { n = this.maakR(d); if (n.getContext().isContextLost()) throw 0; } catch (e) { return false; }
    n.setPixelRatio(oud.getPixelRatio()); this.R = n; oud.domElement.replaceWith(d); try { oud.dispose(); oud.forceContextLoss(); } catch (e) { } this.scene.environment = this.env(n); const { w, h } = this; this.w = 0; if (w) this.maat(w, h); this.kwijt = 0; return true;
  }
  /* beeld: 'heel' = helemaal, met ruimte voor armen omhoog */
  maat(w, h) { if (w === this.w && h === this.h) return; this.w = w; this.h = h; this.R.setSize(w, h, false); this.cam.aspect = w / h; }
  mond(lach, open) {
    const bl = Math.max(0, lach), w = .1 + .066 * bl + .014 * open, cy = .7 - .004 * bl, bg = u => lach * (.058 + .016 * bl) * (u * u - .45), top = u => cy + bg(u) + open * .014 * (1 - u * u), bot = u => cy + bg(u) - open * .14 * Math.pow(Math.max(0, 1 - u * u), .52);
    const p = this.mg.attributes.position; for (let j = 0, k = 0; j <= 6; j++) for (let i = 0; i <= 18; i++, k++) { const u = i / 9 - 1, y = top(u) + (bot(u) - top(u)) * j / 6, z = u * w; p.setXYZ(k, op(y, z, .014), y, z); } p.needsUpdate = true; this.mg.computeVertexNormals();
    const punt = (u, y, d) => V(op(y, u * w, d), y, u * w), A = [], B = [], ra = [], rb = [], C = [];
    for (let i = 0; i <= 32; i++) { const u = (i / 16 - 1) * 1.02, q = Math.max(0, 1 - Math.pow(Math.abs(u) / 1.02, 2.4)), boog = 1 - .24 * Math.exp(-u * u / .018) + .1 * Math.exp(-Math.pow(Math.abs(u) - .3, 2) / .03), r1 = VOL * (.2 + .62 * q * boog), r2 = VOL * (.2 + .95 * Math.pow(q, .8)), uu = clamp(u, -1, 1); A.push(punt(u, top(uu) + r1 * .78, .008)); ra.push(r1); B.push(punt(u, bot(uu) - r2 * .74, .008)); rb.push(r2); }
    this.lb.update(A, ra, V(1, 0, 0)); this.lo.update(B, rb, V(1, 0, 0));
    const zicht = open < .06; this.naad.mesh.visible = zicht; if (zicht) { for (let i = 0; i <= 24; i++) { const u = (i / 12 - 1) * 1.07; C.push(punt(u, cy + bg(u), .008 + VOL * .62 * Math.max(0, 1 - u * u))); } this.naad.update(C, C.map((_, i) => .0062 * (.55 + .45 * Math.sin(i / 24 * PI))), V(1, 0, 0)); }
  }
  teken(dt) {
    if (!this.w) return; this.sinds = (this.sinds || 0) + Math.min(dt, .25); dt = Math.min(dt, .05); this.t += dt; const om = this.doel.na && this.sinds > TWEE, t = this.t, s = this.st, d0 = om ? H[this.doel.na] : this.doel.tel ? kantelstand(this.doel, this.sinds, this.rustig) : this.doel;
    /* pr = tijd binnen het vertellen; de linkerhand loopt een tikje achter, anders beweegt ze als een pop */
    const pr = this.sinds - (this.doel.na ? TWEE : 0) + .7, vt = d0.praat && !this.rustig, hd = (w, sg) => { const [x, y, z] = gebaar(pr - (w - 1) * .09, w); return [x, y + Math.sin(pr * 5.2 + w) * .012, sg * z]; }, d1 = !vt ? d0 : d0.praat === 'l' ? { ...d0, l: hd(2, 1) } : { ...d0, r: hd(1, -1), l: hd(2, 1), kan: gebaar(pr, 3), draai: gebaar(pr, 4) },
      /* na het zwaaien of juichen zakken de armen rustig, in .8 s */
      zk = om ? smooth(clamp((this.sinds - TWEE) / .8, 0, 1)) : 1, mix = k => d1[k].map((q, i) => this.doel[k][i] + (q - this.doel[k][i]) * zk), d = zk < 1 ? { ...d1, r: mix('r'), l: mix('l') } : d1, veer = (k, doel, st = 170, dm = 17) => { const v = this.sn[k] || (this.sn[k] = { x: doel, v: 0 }); const n = 3; for (let i = 0; i < n; i++) { v.v += ((doel - v.x) * st - v.v * dm) * dt / n; v.x += v.v * dt / n; } return v.x; };
    const G = this.rol.gebaar(dt, this.rustig); const zw = d.zw ? Math.sin(t * 9) * .13 : 0, r = d.r.map((x, i) => veer('r' + i, x + (i === 2 ? zw : 0) + (i === 1 ? Math.sin(t * d.snel + 1) * .015 : 0))), l = d.l.map((x, i) => veer('l' + i, x + (i === 1 ? Math.sin(t * d.snel) * .015 : 0)));
    if (G.duw) [.44, .3, -.13].forEach((x, i) => { r[i] += (x - r[i]) * G.duw; });
    if (d.racket) { const draai = (q, a) => { const [y, z] = [q[1], q[2]]; q[1] = y * Math.cos(a) - z * Math.sin(a); q[2] = z * Math.cos(a) + y * Math.sin(a); }; this.zw = slinger(t); draai(r, this.zw); draai(l, -.157 * (.5 - .5 * Math.cos(t * Math.PI / 1.2))); }
    const W = this.rol.stap(dt, d, this.rustig), metRol = d.rol != null;
    const ph = t * d.snel, hop = d.hop > .1 ? Math.abs(Math.sin(ph)) * d.hop : (Math.sin(ph) * .5 + .5) * d.hop, sq = d.hop > .1 ? 1 + .09 * (Math.abs(Math.sin(ph)) - .45) : 1 + Math.sin(ph) * .012; const hh = veer('hop', hop, 700, 40) + W.sprong;
    this.g.position.y = hh; { const q = sq + W.rek; this.lijf.scale.set(1 / Math.sqrt(q), q, 1 / Math.sqrt(q)); } this.lijf.rotation.set(veer('kan', d.kan) + Math.sin(ph * .5) * .02, -veer('draai', d.draai) + (metRol ? W.draai : 0), -veer('buk', d.buk), 'YXZ');
    const lach = veer('lach', d.lach), sp = this.praat > 0 ? this.praat : 0, open = clamp(Math.max(veer('open', d.open * (sp ? .4 : 1)), sp * .75), 0, 1); this.mond(lach, open < .06 ? 0 : open);
    const bl = (t % 3.4) / .15, kn = bl < 1 ? 1 - Math.sin(bl * PI) * .93 : 1, dicht = d.dicht > .5 || kn < .3; this.ogen.forEach(o => { const toe = dicht || G.knip && o.s > 0; o.open.visible = !toe; o.dicht.visible = toe; o.open.scale.y = kn; o.gl.position.z = clamp(d.draai * .06, -.012, .012); o.br.position.y = 1.045 + veer('br', d.br) + (o.s > 0 ? .02 : -.004) * G.zak; o.br.rotation.x = o.s * veer('brs', d.brs); });
    for (const k of 'rl') { const q = k === 'r' ? r : l, sg = k === 'r' ? -1 : 1, sch = V(.12, .6, sg * .335), h = sch.clone().add(V(q[0], q[1], q[2])), a = ik(sch, h, .34, .32, k === 'l' && metRol ? V(-.25 + .3 * (1 - this.rol.kort), -.7 - .3 * (1 - this.rol.kort), .9 - .6 * (1 - this.rol.kort)) : k === 'l' && d.tel ? V(-.05, -1, .2 - .7 * (1 - d.k)) : V(-.25, -.7, sg * .9)), J = [sch, a.mid, a.end]; this.rol.mouw(k, J, this.arm[k], this.bo[k]);
      const n = a.end.clone().sub(a.mid).normalize(), H1 = this.hand[k], wijs = k === 'r' && d.wijs; H1.los.visible = !wijs; H1.wijs.visible = !!wijs; H1.g.position.copy(a.end).addScaledVector(n, .035); const x = V(1, 0, 0).addScaledVector(n, -n.x).normalize(); H1.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(x, n, x.clone().cross(n))); H1.g.scale.set(1, 1, k === 'r' ? -1 : 1);
      if (k === 'r') { this.greep.visible = metRol || !!d.racket; this.racket.visible = !!d.racket || this.rol.sRacket > .01; this.racket.scale.setScalar(metRol ? Math.max(.01, this.rol.sRacket) : 1); }
      if (k === 'l' && (d.tel || this.tel)) { if (!this.tel) this.lijf.add(this.tel = maakTelefoon(this.M)); this.tel.visible = !!d.tel; if (d.tel) { H1.los.visible = false; this.tel.position.copy(a.end).addScaledVector(n, .07); this.tel.rotation.set(hoek(d.k), -.08, .1, 'YZX'); } }
      if (k === 'l' && metRol && this.rol.draag.visible) { H1.los.visible = false; const D = this.rol.draag; D.position.copy(a.end).addScaledVector(n, .07); const o = G.om; D.rotation.set(.1 * o - .04 * (1 - o), (1 - o) * (PI - .42) - .12 * o, .2 + .1 * o + Math.sin(t * 1.7) * .03, 'YZX'); }
      /* Dit is Lucky's linkerhand (rechts in beeld). De handpalm ligt aan de buitenkant van de greep, de vingers slaan voorlangs naar links in beeld en de duim komt van achteren. */
      if (k === 'r' && (d.racket || metRol)) { const tik = Math.max(0, Math.sin((t % 3.2) * 9)) * ((t % 3.2) < .7 ? 1 : 0), a = metRol ? veer('hoek', d.rol ? .06 + Math.sin(t * 2.6) * .13   : (.5 + tik * .16) * (1 - G.duw) + .12 * G.duw, 260, 20) : .5 - this.zw * 1.15, om = V(.12, Math.cos(a), -Math.sin(a)).normalize(), kn = V(1, 0, 0).addScaledVector(n, .35); kn.addScaledVector(om, -om.dot(kn)).normalize(); const palm = kn.clone().cross(om), vl = V(1, 0, 0).addScaledVector(om, -om.x).normalize();
        this.racket.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(vl, om, vl.clone().cross(om))); this.racket.position.copy(H1.g.position); H1.g.quaternion.setFromRotationMatrix(new THREE.Matrix4().makeBasis(palm, om, kn.clone().negate())); H1.g.scale.set(1, 1, -1); H1.wijs.visible = H1.los.visible = false; if (metRol) { this.rol.stok.quaternion.copy(this.racket.quaternion); this.rol.stok.position.copy(this.racket.position); } } }
    const lm = veer('lamp', d.lamp ? 1 : 0, 220, 16); this.lamp.visible = lm > .02; this.lamp.scale.setScalar(Math.max(.01, lm)); this.lamp.rotation.y = Math.sin(t * 2) * .2; this.zweet.visible = !!d.zweet; const zt = (t * .7) % 1; this.zweet.position.y = 1.08 - zt * .3; this.zweet.scale.setScalar(Math.min(1, zt * 5) * (1 - smooth((zt - .8) * 5)));
    this.sch.scale.setScalar(.95 - hh * 1.4); this.sch.material.opacity = 1 - hh * 2.5;
    const c = this.cam, asp = c.aspect; if (this.doel.kader) { const [z0, z1, y0, y1] = this.doel.kader, H = Math.max(y1 - y0, (z1 - z0) / asp), D = H / 2 / Math.tan(c.fov * PI / 360), y = (y0 + y1) / 2, z = (z0 + z1) / 2; const zw = t * Math.PI * 2 / 3.4; this.g.rotation.x = Math.cos(zw) * -.026; this.g.position.set(0, .024 * (1 - Math.cos(zw)), -.02 * Math.cos(zw)); this.sch.visible = false; this.R.toneMappingExposure = 1.7; c.position.set(D, y + .12, z); c.lookAt(0, y, z); c.updateProjectionMatrix(); this.R.render(this.scene, c); return; } this.R.toneMappingExposure = 1.22; this.g.rotation.x = 0; this.g.position.z = 0; this.sch.visible = true; const top = this.doel.lamp || this.doel.zw || this.doel.hoog || this.naam === 'juich' ? 2.3 : this.doel.rol != null ? 1.86 : 1.78, tp = veer('top', this.vast || top, 60, 14), H0 = Math.max(tp + .16, veer('br0', this.doel.rol != null ? 2.12 : this.doel.tel ? 2.06 : 1.95, 60, 14) / asp), D = H0 / 2 / Math.tan(c.fov * PI / 360); const zc = this.doel.tel ? .13 : 0; c.position.set(D, H0 * .5 - .06 + .5, D * -.04 + zc); c.lookAt(0, H0 * .5 - .1, zc); c.updateProjectionMatrix(); this.R.render(this.scene, c);
  }
}

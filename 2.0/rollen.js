/* Lucy's twee rollen op het hoofdscherm: juf (Lessen) en sportief (Spellen), en de draai van de een naar de ander.
   p loopt van 0 (juf) naar 1 (sportief); halverwege staat ze met haar rug naar je toe en wisselt haar bril. */
import * as THREE from 'three';
import { V, clamp, smooth, stof, mesh, bol, canvas, kleurTex, maakHand } from './uiterlijk.js';
import { Tube, chain } from './speler.js';
const PI = Math.PI, DUUR = .95;
export const ROL = {
  juf: { r: [.3, .06, -.27], l: [.27, -.1, .22], kan: .03, draai: .1, buk: 0, lach: 1, open: .4, br: .035, brs: 0, dicht: 0, hop: .012, snel: 2.2, rol: 0 },
  sport: { r: [.26, .1, -.27], l: [.2, -.3, .3], kan: -.05, draai: -.04, buk: 0, lach: 1, open: .7, br: .035, brs: 0, dicht: 0, hop: .05, snel: 5.2, rol: 1 }
};
const plop = u => { u = clamp(u, 0, 1); return u <= 0 ? 0 : 1 + 2.2 * Math.pow(u - 1, 3) + 1.2 * Math.pow(u - 1, 2); };

export class Rollen {
  constructor(L, M, straal, EY, EZ) {
    this.p = 0; this.aan = 0; this.doel = 0; const kader = stof({ color: '#2b3bd8', roughness: .28 }, .3), hout = stof({ color: '#d9a05b', roughness: .55 }, .2), huid = stof({ color: '#f4c39d', roughness: .55 }, .28);
    /* zilver: een geschilderde glans, want echte spiegeling pakt het groen van de vloer mee; de donkere randen houden hem los van haar witte veren */
    const zilver = new THREE.MeshMatcapMaterial({ matcap: kleurTex(canvas(256, 256, (x, w) => { const g = x.createLinearGradient(40, 0, 110, w); [[0, '#8e99b0'], [.2, '#dfe5f0'], [.34, '#ffffff'], [.47, '#c3cbdb'], [.6, '#7a859e'], [.74, '#939db4'], [.88, '#d5dcea'], [1, '#79849c']].forEach(q => g.addColorStop(...q)); x.fillStyle = g; x.fillRect(0, 0, w, w); const r = x.createRadialGradient(128, 128, 70, 128, 128, 128); r.addColorStop(0, 'rgba(62,72,100,0)'); r.addColorStop(.6, 'rgba(62,72,100,.35)'); r.addColorStop(1, 'rgba(50,60,88,.95)'); x.fillStyle = r; x.fillRect(0, 0, w, w); })) });
    /* bril: twee ronde glazen, een brug en pootjes die om haar heen lopen */
    const b = this.bril = new THREE.Group(); L.add(b); const opz = (y, z, d) => { const r = straal(y) + d; return V(Math.sqrt(Math.max(.002, r * r - z * z)), y, z); }, buis = (P, r, dicht) => { mesh(b, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P, dicht), dicht ? 64 : 24, r, 10, dicht), zilver); };
    const glas = new THREE.MeshPhysicalMaterial({ color: '#dfeaff', transparent: true, opacity: .13, roughness: .04, envMapIntensity: 1.6, depthWrite: false });
    for (const s of [-1, 1]) {
      const R = [], c = s * .197, rz = .18, ry = .163; for (let i = 0; i < 40; i++) { const a = i / 40 * PI * 2; R.push(opz(EY + .008 + Math.sin(a) * ry, c + Math.cos(a) * rz, .054)); } buis(R, .019, true);
      const P = [], I = [], mid = opz(EY + .008, c, .064); P.push(...mid.toArray()); R.forEach(q => P.push(...q.toArray())); for (let i = 0; i < 40; i++) I.push(0, 1 + i, 1 + (i + 1) % 40); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); const q = mesh(b, g, glas); q.castShadow = false; q.renderOrder = 3;
      const y = EY + .045, a0 = Math.asin((Math.abs(c) + rz * .95) / (straal(y) + .052)), T = []; for (let i = 0; i <= 10; i++) { const u = i / 10, a = a0 + u * (1.75 - a0), r = straal(y) + .052 - .04 * smooth(u * 1.5); T.push(V(Math.cos(a) * r, y + .01 * u, s * Math.sin(a) * r)); } buis(T, .015, false);
    }
    buis([-1, -.4, .4, 1].map(u => opz(EY + .035 + .018 * (1 - u * u), u * .024, .058)), .016, false);
    /* aanwijsstok: hout, loopt uit in een spitse oranje punt */
    const st = this.stok = new THREE.Group(); L.add(st); mesh(st, new THREE.CylinderGeometry(.0125, .021, .62, 16), hout, [0, .21, 0]); mesh(st, new THREE.CylinderGeometry(.0008, .0125, .15, 16), stof({ color: '#f07f1a', roughness: .35 }, .3), [0, .595, 0]); mesh(st, new THREE.CylinderGeometry(.026, .028, .16, 16), kader, [0, -.03, 0]); mesh(st, bol, kader, [0, -.112, 0], [.028, .02, .028]);
    /* open boek: de hand hoort bij het boek, zodat vingers en duim er altijd echt omheen liggen (+x = naar de kijker, bladzijden naar voren) */
    const dr = this.draag = new THREE.Group(); L.add(dr); mesh(dr, maakHand({ skin: '#f4c39d', blush: '#e98d74' }, 1.75, 'boek'), M.huid); const bk = this.boek = new THREE.Group(); bk.position.set(.028, .052, 0); dr.add(bk);
    const kaft = stof({ color: '#1d2bb8', roughness: .45 }, .25), rand = stof({ color: '#efe6d2', roughness: .85 }, .1), W = .2, HB = .29, knik = u => .055 * u * u + .02 * u;
    const helft = (s, w, y0, y1, voor, achter, mat) => { const g = new THREE.BoxGeometry(1, 1, 1, 1, 1, 18), p = g.attributes.position; for (let i = 0; i < p.count; i++) { const u = s > 0 ? p.getZ(i) + .5 : .5 - p.getZ(i); p.setXYZ(i, p.getX(i) > 0 ? voor(u) : achter(u), p.getY(i) > 0 ? y1 : y0, s * u * w); } g.computeVertexNormals(); mesh(bk, g, mat); };
    const blad = s => kleurTex(canvas(400, 580, (x, w, h) => { x.fillStyle = '#fffdf6'; x.fillRect(0, 0, w, h); const g = x.createLinearGradient(s > 0 ? w : 0, 0, s > 0 ? w * .7 : w * .3, 0); g.addColorStop(0, 'rgba(90,80,120,.38)'); g.addColorStop(1, 'rgba(90,80,120,0)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
      const regel = (y, l) => { x.fillStyle = '#8b93c9'; x.beginPath(); x.roundRect(62, y, l, 20, 10); x.fill(); };
      if (s > 0) { x.fillStyle = '#2f9e63'; x.beginPath(); x.roundRect(60, 60, 280, 250, 18); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 11; x.strokeRect(92, 90, 216, 190); x.beginPath(); x.moveTo(92, 185); x.lineTo(308, 185); x.moveTo(200, 90); x.lineTo(200, 150); x.moveTo(200, 220); x.lineTo(200, 280); x.stroke(); [360, 412, 464].forEach((y, i) => regel(y, [270, 250, 170][i])); }
      else { x.fillStyle = '#f07f1a'; x.beginPath(); x.roundRect(62, 66, 220, 40, 14); x.fill(); [150, 202, 254, 306, 358, 410].forEach((y, i) => regel(y, [270, 240, 275, 190, 265, 220][i])); } }));
    /* voorkant van de kaft: titel en shuttle; die zien wij als ze zelf leest */
    const KL = '#1a2372', voor = kleurTex(canvas(420, 620, (x, w, h) => { x.fillStyle = KL; x.fillRect(0, 0, w, h); x.fillStyle = '#f58220'; x.fillRect(0, 0, 34, h); x.strokeStyle = 'rgba(255,255,255,.85)'; x.lineWidth = 8; x.beginPath(); x.roundRect(62, 34, w - 96, h - 68, 26); x.stroke(); x.fillStyle = '#fff'; x.textAlign = 'center'; x.font = '400 84px "Lilita One",Arial'; x.fillText('Regels', 226, 146);
      x.save(); x.translate(226, 300); x.rotate(.35); x.beginPath(); x.moveTo(-34, 62); x.lineTo(-84, -92); for (let i = 0; i < 4; i++) x.quadraticCurveTo(-63 + i * 42, -128, -42 + i * 42, -92); x.lineTo(34, 62); x.closePath(); x.fill(); x.strokeStyle = KL; x.lineWidth = 7; x.beginPath(); for (const q of [-1, 0, 1]) { x.moveTo(q * 14, 56); x.lineTo(q * 42, -88); } x.stroke(); x.fillStyle = '#f58220'; x.fillRect(-37, 60, 74, 18); x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 80, 36, 0, Math.PI); x.fill(); x.restore(); })), kv = stof({ map: voor, color: '#fff', roughness: .45 }, .15); kaft.color.set(KL);
    for (const s of [-1, 1]) { helft(s, W + .012, -.01, HB + .01, u => knik(u) + .004, u => knik(u) - .008, s > 0 ? [kaft, kv, kaft, kaft, kaft, kaft] : kaft); helft(s, W, 0, HB, u => knik(u) + .01 + .02 * Math.pow(Math.sin(PI * Math.min(1, Math.sqrt(u) * .8 + .02)), .7), u => knik(u) + .003, [new THREE.MeshStandardMaterial({ map: blad(s), roughness: .8 }), rand, rand, rand, rand, rand]); }
    /* blote onderarmen en zweetbandjes */
    this.arm = {}; this.band = {}; const bm = stof({ color: '#2b3bd8', roughness: .9 }, .25); for (const k of 'rl') { this.arm[k] = new Tube(huid, 18, 0, 4, 18); this.band[k] = new Tube(bm, 5, 2, 4, 18); L.add(this.arm[k].mesh, this.band[k].mesh); }
    /* sterretjes tijdens de draai */
    const sv = new THREE.Shape(); for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + PI / 2, r = i % 2 ? .46 : 1; sv[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } sv.closePath(); const sg = new THREE.ExtrudeGeometry(sv, { depth: .3, bevelEnabled: true, bevelSize: .16, bevelThickness: .16, bevelSegments: 3 }); sg.center();
    this.ster = []; const S = this.sterren = new THREE.Group(); L.parent.add(S); const km = [['#ffd23e', '#ffb400'], ['#ffffff', '#9fb4ff'], ['#ff9a35', '#f07f1a']].map(([c, e]) => new THREE.MeshStandardMaterial({ color: c, emissive: e, emissiveIntensity: .5, roughness: .25 })); for (let i = 0; i < 12; i++) { const m = mesh(S, sg, km[i % 3]); m.castShadow = false; this.ster.push(m); }
  }
  /* geeft terug hoe ver ze gedraaid is en hoe hoog ze springt */
  stap(dt, d, rustig) {
    const heeft = d.rol != null; if (heeft) { if (this.aan && !rustig && this.doel !== d.rol && this.bijDraai) this.bijDraai(); this.doel = d.rol; if (!this.aan || rustig) this.p = d.rol; } this.aan = heeft ? 1 : 0; const r = this.doel - this.p; this.p += Math.sign(r) * Math.min(Math.abs(r), dt / DUUR);
    const p = this.p, bezig = heeft && p > 0 && p < 1, e = p * p * p * (p * (6 * p - 15) + 10); this.kort = heeft ? smooth(clamp((p - .3) / .4, 0, 1)) : 0;
    this.bril.visible = heeft && p < .5; const s = heeft ? plop((.5 - p) / .28) : 0, k = heeft ? plop((p - .5) / .28) : 0; this.sStok = s; this.sRacket = k; this.stok.visible = this.draag.visible = s > .01; this.stok.scale.setScalar(Math.max(.01, s)); this.boek.scale.setScalar(Math.max(.01, s));
    this.sterren.visible = bezig; if (bezig) this.ster.forEach((m, i) => { const a = i / 12 * PI * 2 + e * 5, R = .62 + .24 * Math.sin(p * PI), y = .1 + ((i * 5) % 12) / 12 * 1.35 + p * .2; m.position.set(Math.cos(a) * R, y, Math.sin(a) * R); m.rotation.set(0, PI / 2 + Math.sin(i + p * 6) * .5, p * 6 + i); m.scale.setScalar((.035 + .018 * (i % 3)) * Math.sin(p * PI) + 1e-4); });
    return { draai: e * PI * 2, sprong: bezig ? Math.sin(p * PI) * .08 : 0, rek: bezig ? Math.sin(p * PI) * .07 - Math.sin(p * PI * 2) ** 2 * .05 : 0 };
  }
  /* af en toe zakt haar bril scheef, dan kijkt ze eroverheen, duwt hem recht en geeft een knipoog. Later draait ze haar boek even om: 0 = ze leest zelf, 1 = wij zien de bladzijden */
  gebaar(dt, rustig) {
    this.tj = this.aan && this.doel === 0 && this.p === 0 && !rustig ? (this.tj || 0) + dt : 0; const u = this.tj % 11, op = (a, b) => smooth(clamp((u - a) / (b - a), 0, 1));
    const zak = op(1, 2.1) - op(3, 3.2), duw = op(2.45, 2.95) - op(3.45, 4); const h = .15 * zak, EY = .9; this.bril.position.set(.035 * zak, EY * (1 - Math.cos(h)) - .08 * zak + .012 * (op(3.1, 3.25) - op(3.25, 3.5)), -EY * Math.sin(h)); this.bril.rotation.x = h; const om = op(5.2, 6.1) - op(8.6, 9.5); return { zak, duw, om, knip: u > 3.35 && u < 3.8 };
  }
  /* mouw schuift op: van lang met witte manchet naar kort met witte zoom */
  mouw(k, J, mouw, boord) {
    const q = this.kort, f = 1 - .6 * q; this.arm[k].mesh.visible = this.band[k].mesh.visible = q > .02;
    const PP = chain(...J, 18, 0, f); mouw.update(PP, PP.map((_, i) => .066 + (.012 + .012 * q) * i / 17)); boord.update(chain(...J, 4, f - .07 + .02 * q, f + .02 - .005 * q), [.079, .088, .088, .079].map(r => r + .004 * q));
    if (q > .02) { const A = chain(...J, 18, .2, 1); this.arm[k].update(A, A.map((_, i) => .055 - .009 * i / 17)); const z = Math.max(.02, q); this.band[k].update(chain(...J, 5, .83, .95), [.058, .067, .069, .067, .058].map(r => r * (.7 + .3 * z))); }
  }
}

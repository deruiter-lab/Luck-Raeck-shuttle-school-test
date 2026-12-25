/* Uiterlijk van de spelers: hoofd, haar, handen, schoenen, stof, racket en shuttle.
   Alles is met code gemodelleerd; +x = kijkrichting, +y = omhoog, +z = rechterkant. */
import * as THREE from 'three';
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
export const smooth = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
const g2 = (d, w) => Math.exp(-(d * d) / (w * w)), PI = Math.PI;
export const canvas = (w, h, f) => { const c = document.createElement('canvas'); c.width = w; c.height = h; f(c.getContext('2d'), w, h); return c; };
export const kleurTex = (c, o = {}) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return Object.assign(t, o); };
export const dataTex = (c, rx, ry) => { const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 4; return t; };

/* materiaal met zacht randlicht; huid krijgt een warme gloed in de overgang naar schaduw */
export function stof(o, rand = .25, warm = 0) {
  const m = new THREE.MeshStandardMaterial(Object.assign({ roughness: .75, metalness: 0 }, o));
  m.onBeforeCompile = s => {
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `
      float rnd = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);
      float op = 0.45 + 0.55 * clamp((vec4(normal, 0.0) * viewMatrix).y * 0.6 + 0.5, 0.0, 1.0);
      outgoingLight += (mix(diffuseColor.rgb, vec3(1.0), 0.35)) * rnd * op * ${rand.toFixed(3)};
      ${warm ? `float sch = 1.0 - clamp(length(reflectedLight.directDiffuse) * 0.9, 0.0, 1.0); outgoingLight += diffuseColor.rgb * vec3(1.0, 0.34, 0.2) * sch * ${warm.toFixed(3)};` : ''}
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'stof' + rand + '_' + warm; return m;
}

/* ---------- geometrie-hulpen ---------- */
/* verzamelt losse delen in één geometrie met kleur per punt */
export class Bundel {
  constructor() { this.p = []; this.c = []; this.i = []; }
  raster(nu, nv, f) {                                                  // f(u,v) -> [x,y,z,r,g,b]
    const b = this.p.length / 3, i0 = this.i.length; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) { const q = f(i / nu, j / nv); this.p.push(q[0], q[1], q[2]); this.c.push(q[3], q[4], q[5]); }
    for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = b + i * (nv + 1) + j, c = a + nv + 1; this.i.push(a, a + 1, c, c, a + 1, c + 1); }
    this.keer(b, i0); return this;
  }
  /* zorgt dat de buitenkant van elk deel naar buiten wijst */
  keer(b, i0) {
    const p = this.p, I = this.i, m = [0, 0, 0], n = p.length / 3 - b; for (let k = b * 3; k < p.length; k++) m[k % 3] += p[k] / n; let vol = 0;
    for (let k = i0; k < I.length; k += 3) { const [a, c, d] = [I[k], I[k + 1], I[k + 2]].map(q => [p[q * 3] - m[0], p[q * 3 + 1] - m[1], p[q * 3 + 2] - m[2]]); vol += a[0] * (c[1] * d[2] - c[2] * d[1]) - a[1] * (c[0] * d[2] - c[2] * d[0]) + a[2] * (c[0] * d[1] - c[1] * d[0]); }
    if (vol < 0) for (let k = i0; k < I.length; k += 3) { const t = I[k]; I[k] = I[k + 1]; I[k + 1] = t; }
  }
  /* buis langs punten met eigen breedte/dikte per punt; n = richting van de platte kant */
  lok(P, W, D, N, k0, k1, groef = 0, seg = 10) {
    const n = P.length - 1;
    return this.raster(n, seg, (u, v) => {
      const i = Math.round(u * n), t = P[Math.min(n, i + 1)].clone().sub(P[Math.max(0, i - 1)]).normalize(), nn = N[i].clone().addScaledVector(t, -N[i].dot(t)).normalize(), b = t.clone().cross(nn), a = v * PI * 2, g = 1 + groef * Math.cos(a * 5 + 1), q = P[i].clone().addScaledVector(b, Math.cos(a) * W[i] * g).addScaledVector(nn, Math.sin(a) * D[i] * g), m = smooth(u) * .8 + .2 * Math.max(0, Math.sin(a)) - Math.max(0, -groef * Math.cos(a * 5 + 1)) * 2.2;
      return [q.x, q.y, q.z, ...[0, 1, 2].map(c => Math.max(0, k0[c] + (k1[c] - k0[c]) * m))];
    });
  }
  klaar() {
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(this.p, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(this.c, 3)); g.setIndex(this.i);
    g.computeVertexNormals(); naad(g); return g;
  }
}
/* normalen gelijk maken waar punten samenvallen, zodat je geen naden ziet */
export function naad(g) {
  const p = g.attributes.position, n = g.attributes.normal, m = new Map();
  for (let i = 0; i < p.count; i++) { const k = Math.round(p.getX(i) * 2e4) + ',' + Math.round(p.getY(i) * 2e4) + ',' + Math.round(p.getZ(i) * 2e4); (m.get(k) || m.set(k, []).get(k)).push(i); }
  for (const l of m.values()) { if (l.length < 2) continue; const s = V(); for (const i of l) s.add(V(n.getX(i), n.getY(i), n.getZ(i))); s.normalize(); for (const i of l) n.setXYZ(i, s.x, s.y, s.z); }
}
export const rgb = h => { const c = new THREE.Color(h); return [c.r, c.g, c.b]; };
const mengen = (a, b, t) => a.map((x, i) => x + (b[i] - x) * t);
export function mesh(par, geo, m, pos, scale, rot) { const o = new THREE.Mesh(geo, m); if (pos) o.position.set(...pos); if (scale) o.scale.set(...scale); if (rot) o.rotation.set(...rot); o.castShadow = o.receiveShadow = true; par.add(o); return o; }
export const bol = new THREE.SphereGeometry(1, 24, 18);

/* ---------- hoofd ---------- */
const OOG = { x: .735, y: .015, z: .335, r: .222 };
/* vorm van het gezicht: van richting (x,y,z) op de eenheidsbol naar een punt op het hoofd */
function vorm(x, y, z) {
  const laag = smooth((.12 - y) / 1.1), voor = smooth((x + .1) / 1.0), az = Math.abs(z);
  let X = x * (.98 - .06 * laag), Y = y * 1.06, Z = z * (.955 - .27 * laag * smooth((1 - az * .35)));
  X += .075 * laag * voor;                                                              // kaak naar voren
  const G = (cy, cz, wy, wz) => g2(y - cy, wy) * g2(z - cz, wz) * voor;
  X += .19 * G(-.215, 0, .085, .085) + .075 * G(-.08, 0, .15, .07);                      // neus en neusrug
  X += .055 * (G(-.245, .085, .05, .05) + G(-.245, -.085, .05, .05));                     // neusvleugels
  X -= .085 * (G(.03, .335, .17, .17) + G(.03, -.335, .17, .17)) + .03 * G(.06, 0, .1, .12); // oogkassen
  X += .035 * G(.27, 0, .12, .5);                                                        // voorhoofd
  const wang = G(-.3, .5, .2, .2) + G(-.3, -.5, .2, .2); X += .05 * wang; Z += Math.sign(z) * .04 * wang; // wangen
  X += .05 * G(-.5, 0, .14, .22) + .075 * G(-.86, 0, .13, .2);                           // mondpartij en kin
  X -= .02 * G(-.68, 0, .05, .16);
  return [X, Y, Z];
}
/* diepte van het gezicht op hoogte y, breedte z */
export function opGezicht(y, z) {
  let a = y / 1.06, b = z; for (let i = 0; i < 7; i++) { const x = Math.sqrt(Math.max(.02, 1 - a * a - b * b)), p = vorm(x, a, b); a += (y - p[1]) * .9; b += (z - p[2]) * .9; }
  return vorm(Math.sqrt(Math.max(.02, 1 - a * a - b * b)), a, b)[0];
}
function oogTex(iris) {
  return kleurTex(canvas(1024, 512, (x, w, h) => {
    x.fillStyle = '#fbfaf6'; x.fillRect(0, 0, w, h); const r0 = 118, cx = w / 2, cy = h / 2;
    let g = x.createRadialGradient(cx, cy, r0, cx, cy, 300); g.addColorStop(0, 'rgba(214,190,184,.5)'); g.addColorStop(.35, 'rgba(230,214,208,.15)'); g.addColorStop(1, 'rgba(235,170,160,.55)'); x.fillStyle = g; x.fillRect(0, 0, w, h);
    const [r, gg, b] = rgb(iris).map(v => Math.round(Math.pow(v, 1 / 2.2) * 255)), k = (m, a = 1) => `rgba(${[r, gg, b].map(v => clamp(Math.round(v * m), 0, 255)).join()},${a})`;
    g = x.createRadialGradient(cx, cy + 25, 20, cx, cy, r0); g.addColorStop(0, k(1.7)); g.addColorStop(.55, k(1.15)); g.addColorStop(.85, k(.72)); g.addColorStop(1, k(.3)); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r0, 0, 7); x.fill();
    for (let i = 0; i < 90; i++) { const a = i / 90 * PI * 2 + Math.sin(i * 7) * .03, l = .62 + .3 * Math.abs(Math.sin(i * 3.7)); x.strokeStyle = i % 2 ? k(1.9, .3) : k(.5, .3); x.lineWidth = 2.5; x.beginPath(); x.moveTo(cx + Math.cos(a) * 55, cy + Math.sin(a) * 55); x.lineTo(cx + Math.cos(a) * r0 * l, cy + Math.sin(a) * r0 * l); x.stroke(); }
    x.strokeStyle = k(.22, .9); x.lineWidth = 9; x.beginPath(); x.arc(cx, cy, r0 - 3, 0, 7); x.stroke();
    x.fillStyle = '#0b0a12'; x.beginPath(); x.arc(cx, cy, 56, 0, 7); x.fill();
    g = x.createLinearGradient(0, cy - r0, 0, cy); g.addColorStop(0, 'rgba(0,0,0,.5)'); g.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r0, PI, 0); x.fill();
  }));
}
const mondTex = () => kleurTex(canvas(256, 256, x => {
  const g = x.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#4a0d18'); g.addColorStop(1, '#7c1f2c'); x.fillStyle = g; x.fillRect(0, 0, 256, 256);
  x.fillStyle = '#e8737c'; x.beginPath(); x.ellipse(128, 250, 82, 92, 0, 0, 7); x.fill(); x.fillStyle = 'rgba(160,40,54,.5)'; x.fillRect(125, 180, 6, 70);
  x.fillStyle = '#fffdf6'; x.beginPath(); x.roundRect(22, -20, 212, 88, 22); x.fill(); x.strokeStyle = 'rgba(150,140,150,.35)'; x.lineWidth = 2; for (const d of [-60, -30, 0, 30, 60]) { x.beginPath(); x.moveTo(128 + d, 0); x.lineTo(128 + d, 64); x.stroke(); }
}));

export function maakHoofd(c, R, M) {
  const g = new THREE.Group(), e = { g }, huid = rgb(c.skin), blos = rgb(c.blush);
  /* huid met kleurverloop: wangen, neuspunt en oren warmer, kaaklijn iets dieper */
  const B = new Bundel(); B.raster(84, 64, (u, v) => {
    const a = (u * 2 - 1) * PI, t = v * PI, x = Math.sin(t) * Math.cos(a), y = Math.cos(t), z = Math.sin(t) * Math.sin(a), p = vorm(x, y, z), vr = x > 0 ? 1 : 0;
    const w = vr * (g2(y + .28, .17) * (g2(z - .52, .19) + g2(z + .52, .19)) * .62 + g2(y + .22, .08) * g2(z, .1) * .42) + smooth((-y - .55) / .5) * .14;
    return [p[0] * R, p[1] * R, p[2] * R, ...mengen(huid, blos, clamp(w, 0, 1))];
  });
  if (c.sproeten) { const s = rgb(c.sproeten); [[-.2, .3], [-.27, .37], [-.2, .43], [-.29, .27], [-.33, .44], [-.25, .52], [-.15, .06], [-.19, -.05]].forEach(([y, z], i) => { for (const q of i < 6 ? [-1, 1] : [1]) { const zz = z * q + (q < 0 ? .015 : 0), x = opGezicht(y, zz); B.raster(6, 8, (u, v) => { const a = v * PI * 2, r = .017 * u; const yy = y + Math.sin(a) * r, z2 = zz + Math.cos(a) * r; return [(opGezicht(yy, z2) + .004) * R, yy * R, z2 * R, ...mengen(huid, s, .75)]; }); } }); }
  mesh(g, B.klaar(), M.huidKleur).castShadow = false;
  mesh(g, new THREE.SphereGeometry(R * .9, 16, 12), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })).receiveShadow = false;   // eenvoudige vorm voor de schaduw
  /* oren: schelp met rand */
  for (const s of [-1, 1]) {
    const o = new THREE.Group(); o.position.set(-.06 * R, -.09 * R, s * .9 * R); o.rotation.set(0, -s * .42, 0); g.add(o);
    mesh(o, bol, M.huid, [0, 0, 0], [.135 * R, .215 * R, .06 * R]);
    const P = [], n = 18; for (let i = 0; i <= n; i++) { const a = -1.9 + i / n * 4.6; P.push(V(-Math.cos(a) * -.105 * R, Math.sin(a) * .175 * R * (a < 0 ? .95 : 1), s * .045 * R)); }
    mesh(o, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 30, .027 * R, 8), M.huid); mesh(o, bol, M.blos, [.0, -.01 * R, s * .038 * R], [.062 * R, .105 * R, .026 * R]);
  }
  /* ogen met oogleden */
  const ot = stof({ map: oogTex(c.iris), roughness: .12, envMapIntensity: 1.1 }, .05); e.ogen = [];
  for (const s of [-1, 1]) {
    const o = new THREE.Group(); o.position.set(OOG.x * R, OOG.y * R, s * OOG.z * R); o.rotation.y = -s * .2; g.add(o); const r = OOG.r * R;
    const kijk = mesh(o, new THREE.SphereGeometry(r, 40, 28), ot); kijk.castShadow = false;
    const gl = new THREE.MeshBasicMaterial({ color: '#fff' }); mesh(o, bol, gl, [r * .945, r * .36, -r * .2], [r * .04, r * .125, r * .115], [0, .2, .36]).castShadow = false; mesh(o, bol, new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, opacity: .65 }), [r * .97, -r * .2, r * .22], [r * .03, r * .06, r * .055]).castShadow = false;
    const dome = new THREE.SphereGeometry(r * 1.07, 36, 14, 0, PI * 2, 0, PI / 2), boog = (rr, d, a0, a1, m) => { const P = []; for (let i = 0; i <= 24; i++) { const a = a0 + (a1 - a0) * i / 24; P.push(V(Math.cos(a) * rr, 0, Math.sin(a) * rr)); } return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 36, d, 8); };
    const lid = new THREE.Group(); o.add(lid); mesh(lid, dome, M.lid); mesh(lid, boog(r * 1.075, r * .062, -1.25, 1.25), M.wimper, [0, -r * .01, 0]).castShadow = false;
    if (c.wimpers) for (const w of [.62, .86, 1.08]) { const a = s * w; mesh(lid, new THREE.ConeGeometry(r * .045, r * .3, 6), M.wimper, [Math.cos(a) * r * 1.16, r * .07, Math.sin(a) * r * 1.16], null, [Math.sin(a) * 1.15, 0, -Math.cos(a) * 1.15]).castShadow = false; }
    const onder = new THREE.Group(); o.add(onder); onder.rotation.z = -.64; const od = mesh(onder, dome, M.lid); od.scale.y = -1; od.castShadow = false; onder.children[0].material = M.lidOm;
    /* wenkbrauw volgt het voorhoofd */
    const bb = new Bundel(), P = [], W = [], D = [], N = []; for (let i = 0; i <= 12; i++) { const u = i / 12, z = s * (.14 + u * .42), y = .365 + .05 * Math.sin(u * PI * .8) - .045 * u * u; P.push(V((opGezicht(y, z) + .012) * R, y * R, z * R)); W.push(R * .043 * Math.pow(Math.sin(PI * (.12 + u * .86)), .7) * (1 - u * .45) + .0001); D.push(R * .026); N.push(V(1, 0, z * .6)); }
    const k = rgb(c.hair), br = mesh(g, bb.lok(P, W, D, N, mengen(k, [0, 0, 0], .35), k, .06).klaar(), M.haar); br.castShadow = false;
    e.ogen.push({ kijk, lid, onder, br, s });
  }
  /* mond: een vlak dat over het gezicht ligt en elk beeld opnieuw gevormd wordt */
  const nU = 20, nV = 6, mg = new THREE.PlaneGeometry(1, 1, nU, nV); e.mond = mesh(g, mg, stof({ map: mondTex(), roughness: .45, side: THREE.DoubleSide }, 0)); e.mond.castShadow = false;
  const lp = []; for (let i = 0; i <= 44; i++) lp.push(V(i * .001, 0, 0)); const lipG = new THREE.BufferGeometry(), nL = 45, nS = 7; { const ix = []; for (let i = 0; i < nL - 1; i++) for (let j = 0; j < nS; j++) { const a = i * (nS + 1) + j, b = a + nS + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); } lipG.setIndex(ix); lipG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nL * (nS + 1) * 3), 3)); lipG.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nL * (nS + 1) * 3), 3)); }
  e.lip = mesh(g, lipG, M.lip); e.lip.castShadow = false; let oud = '';
  e.zetMond = (lach, open) => {
    const sl = lach.toFixed(2) + open.toFixed(2); if (sl === oud) return; oud = sl;
    const w = .255 + .03 * Math.max(0, lach) - .06 * open * (1 - Math.max(0, lach) * .6), cy = -.475 - open * .02, bg = u => lach * .085 * (u * u - .35), top = u => cy + bg(u) + open * .045 * (1 - u * u), bot = u => cy + bg(u) - open * .23 * Math.pow(Math.max(0, 1 - u * u), .62) - .004, p = mg.attributes.position;
    for (let j = 0, k = 0; j <= nV; j++) for (let i = 0; i <= nU; i++, k++) { const u = i / nU * 2 - 1, v = j / nV, y = top(u) + (bot(u) - top(u)) * v, z = u * w; p.setXYZ(k, (opGezicht(y, z) + .019) * R, y * R, z * R); } p.needsUpdate = true; mg.computeVertexNormals();
    const q = lipG.attributes.position, n = lipG.attributes.normal, pt = t => { const a = t * PI * 2, u = Math.cos(a), bv = Math.sin(a) > 0, y = bv ? top(u) : bot(u), z = u * w; return V((opGezicht(y, z) + .02) * R, y * R, z * R); };
    for (let i = 0, k = 0; i < nL; i++) { const t = i / (nL - 1), o = pt(t), tg = pt(t + .012).sub(pt(t - .012)).normalize(), nn = V(1, 0, o.z / R * .5).normalize(), b = tg.clone().cross(nn).normalize(), rr = R * (.015 + .012 * open) * (Math.abs(Math.cos(t * PI * 2)) > .97 ? .75 : 1); for (let j = 0; j <= nS; j++, k++) { const a = j / nS * PI * 2, d = b.clone().multiplyScalar(Math.cos(a)).addScaledVector(nn, Math.sin(a)); q.setXYZ(k, o.x + d.x * rr, o.y + d.y * rr, o.z + d.z * rr); n.setXYZ(k, d.x, d.y, d.z); } } q.needsUpdate = n.needsUpdate = true;
  };
  maakHaar(g, c, R, M); return e;
}

/* ---------- haar: tientallen losse plukken over de schedel ---------- */
function maakHaar(g, c, R, M) {
  if (c.style === 'kaal') return;
  const k1 = rgb(c.hairLicht), k0 = rgb(c.hair), kd = mengen(k0, [0, 0, 0], .45), H = new Bundel(); let z0 = 7; const rnd = () => (z0 = (z0 * 16807) % 2147483647) / 2147483647;
  const schedel = (d, h) => { const p = vorm(d.x, d.y, d.z); return V(p[0], p[1], p[2]).multiplyScalar(R).addScaledVector(d, h * R); };
  const haarlijn = d => d.y > (d.x > 0 ? .36 + .2 * smooth(d.x) - .1 * smooth((Math.abs(d.z) - .3) / .5) * smooth(d.x * 2) : .36 + d.x * 1.15) - (Math.abs(d.z) > .8 && d.x > -.05 && d.x < .3 ? .42 : 0);
  /* onderlaag: donker kapje zodat je nergens huid ziet tussen de plukken */
  H.raster(48, 28, (u, v) => { const a = (u * 2 - 1) * PI, hl = c.style === 'kort' ? .0 : -.02; let t = v * PI, d = V(Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)); let k = 0; while (!haarlijn(V(d.x, d.y - .05 + hl, d.z).normalize()) && k++ < 60 && t > .02) { t -= .035; d = V(Math.sin(t) * Math.cos(a), Math.cos(t), Math.sin(t) * Math.sin(a)); } const q = schedel(d, .028); return [q.x, q.y, q.z, ...kd]; });
  const pluk = (start, eind, hoog, br, n = 7, tip = .06, krul = 0) => {
    const P = [], W = [], D = [], N = []; for (let i = 0; i <= n; i++) { const u = i / n, d = start.clone().lerp(eind, u).normalize(), h = hoog(u); const p = schedel(d, h); if (krul) p.add(V(0, Math.sin(u * PI) * krul * R, 0)); P.push(p); const w = br * R * (Math.min(1, .55 + u * 2.4)) * Math.pow(1 - u, .55) + tip * br * R * (1 - u) + 1e-4; W.push(w); D.push(w * .5); N.push(d); }
    const j = .82 + rnd() * .36; H.lok(P, W, D, N, k0.map(x => x * j), k1.map(x => x * j), .07, 10);
  };
  if (c.style === 'kort') {
    const kruin = V(-.42, .9, .12).normalize(), N = 230;
    for (let i = 0; i < N; i++) {
      const y = 1 - (i + .5) / N * 1.75, a = i * 2.39996, r = Math.sqrt(1 - y * y), d = V(r * Math.cos(a), y, r * Math.sin(a)); if (!haarlijn(d)) continue;
      const boven = smooth((d.y - .45) / .4), weg = d.clone().sub(kruin); weg.addScaledVector(d, -weg.dot(d)).normalize(); const stroom = weg.multiplyScalar(1 - boven * .35).add(V(.35 * boven, 0, .5 * boven + (rnd() - .5) * .5)).add(V(0, -.55 * (1 - boven), 0)); stroom.addScaledVector(d, -stroom.dot(d)).normalize();
      const len = (.3 + .28 * boven) * (.8 + rnd() * .45), voor = smooth((d.x - .35) / .4) * boven, e = d.clone().addScaledVector(stroom, len * (1 - voor * .25)), lift = .05 + boven * (.13 + rnd() * .1) + voor * .12;
      pluk(d.clone().addScaledVector(stroom, -.08), e, u => .015 + lift * Math.sin(Math.min(1, u * 1.15) * PI * .62) + (1 - boven) * .02, .1 + .05 * boven, 7);
    }
  } else {
    const T = V(-.86, .5, 0).normalize();
    for (let i = 0; i < 54; i++) { const a = (i + .5) / 54 * PI * 2; let t = .02, d; const ax = V(-T.y, T.x, 0), bz = V(0, 0, 1), ri = ax.multiplyScalar(-Math.cos(a)).addScaledVector(bz, Math.sin(a)); do { t += .03; d = T.clone().multiplyScalar(Math.cos(t)).addScaledVector(ri, Math.sin(t)); } while (haarlijn(d) && t < 2.6); d = T.clone().multiplyScalar(Math.cos(t + .03)).addScaledVector(ri, Math.sin(t + .03)); if (t < .25) continue;
      const slerp = u => T.clone().multiplyScalar(Math.sin(u * t)).addScaledVector(d, Math.sin((1 - u) * t)).normalize(), P = [], W = [], D = [], N = []; for (let k = 0; k <= 12; k++) { const u = k / 12 * .97, q = slerp(u); P.push(schedel(q, .022 + .035 * Math.sin(u * PI) + .03 * u + rnd() * .003)); const w = R * (.105 * Math.sin(clamp(t * (1 - u), 0, 1.5)) + .03) * (u < .06 ? .4 + u * 10 : 1); W.push(w); D.push(w * .42); N.push(q); } const j = .85 + rnd() * .3; H.lok(P, W, D, N, k0.map(x => x * j), k1.map(x => x * j), .06, 10); }
  }
  mesh(g, H.klaar(), M.haar);
  if (c.band) {                                                       // hoofdband volgt de schedel
    const B = new Bundel(), kb = rgb(c.band), kr = rgb(c.shirt); B.raster(80, 14, (u, v) => { const a = u * PI * 2, w = v * PI * 2, d0 = V(Math.cos(a), .57 - .06 * Math.cos(a), Math.sin(a) * .97).normalize(), q = schedel(d0, .078), h = Math.sign(Math.sin(w)) * Math.pow(Math.abs(Math.sin(w)), .6) * .085, dd = Math.sign(Math.cos(w)) * Math.pow(Math.abs(Math.cos(w)), .6) * .026 + Math.sin(v * 90) * .0015; q.addScaledVector(d0, dd * R); q.y += h * R; q.x -= h * R * .12; return [q.x, q.y, q.z, ...(Math.abs(h) < .022 ? kr : kb)]; }); mesh(g, B.klaar(), M.badstof);
  }
}

/* ---------- handen ---------- */
function vinger(B, P, r, k, nagel) { const c = new THREE.CatmullRomCurve3(P), n = 12, Q = [], W = [], N = []; for (let i = 0; i <= n; i++) { const u = i / n; Q.push(c.getPoint(u)); W.push(r * (1 - .22 * u) * (u > .9 ? Math.sqrt(Math.max(.02, 1 - ((u - .9) / .1) ** 2)) : 1) * (1 + .06 * g2(u - .45, .08))); N.push(V(.2, .3, 1)); } B.lok(Q, W, W, N, k, nagel, 0, 10); }
export function maakHand(c, K, soort) {
  const B = new Bundel(), h = rgb(c.skin), t = mengen(h, rgb(c.blush), .35), m = .001 * K;
  const palm = (sx, sy, sz, cx, cy, cz) => B.raster(16, 20, (u, v) => { const a = u * PI, b = v * PI * 2, e = .8, s = Math.sin(a), q = x => Math.sign(x) * Math.abs(x) ** e; return [(cx + q(s * Math.cos(b)) * sx) * m, (cy - q(Math.cos(a)) * sy) * m, (cz + q(s * Math.sin(b)) * sz) * m, ...h]; });
  if (soort === 'greep') {                                             // vingers om de steel (steel = y-as)
    palm(15, 41, 30, -22, 0, -4);
    [[-27, 0], [-9, .08], [9, .1], [27, .16]].forEach(([y, d], i) => { const P = [], R = [26, 27, 27, 26][i]; for (let k = 0; k <= 6; k++) { const a = 2.55 - k / 6 * (3.55 - d); P.push(V(Math.cos(a) * R * m, (y + k * 1.2) * m, Math.sin(a) * R * m)); } vinger(B, P, [9.2, 10.3, 10.6, 9.8][i] * m, h, t); });
    vinger(B, [V(-24 * m, 18 * m, -24 * m), V(-8 * m, 33 * m, -29 * m), V(12 * m, 42 * m, -23 * m), V(25 * m, 45 * m, -8 * m)], 11.5 * m, h, t);
  } else {                                                             // ontspannen hand: vingers langs +y, handpalm naar +x
    palm(15, 38, 33, 0, 22, 0);
    [[-24, .86], [-8, 1], [9, .96], [24, .78]].forEach(([z, l]) => vinger(B, [V(0, 44 * m, z * m), V(4 * m, (44 + 22 * l) * m, z * 1.08 * m), V(17 * m, (44 + 38 * l) * m, z * 1.04 * m), V(34 * m, (44 + 43 * l) * m, z * .96 * m)], 9.6 * m, h, t));
    vinger(B, [V(4 * m, 8 * m, -26 * m), V(16 * m, 24 * m, -40 * m), V(28 * m, 42 * m, -38 * m), V(36 * m, 54 * m, -30 * m)], 11 * m, h, t);
  }
  return B.klaar();
}

/* ---------- schoen: zool, bovenwerk, veters ---------- */
export function maakSchoen(c, K, M) {
  const g = new THREE.Group(), L = .225 * K, x0 = -.072 * K, br = u => .0385 * K * (.74 + .36 * Math.sin(clamp((u - .12) / .9, 0, 1) * PI * .8)) * Math.pow(Math.sin(PI * clamp(.075 + u * .86, 0, 1)), .36), veer = u => .012 * K * Math.max(0, u - .7) ** 2 * 6;
  const wit = rgb('#ffffff'), kl = rgb(c.shoe), kd = mengen(kl, [0, 0, .02], .45), gom = rgb(c.zool), Z = new Bundel(), top = u => K * (.03 + .056 * smooth(1 - (u - .02) / .62) + .012 * Math.sin(u * PI)) * Math.pow(Math.sin(PI * clamp(.06 + u * .91, 0, 1)), .42);
  const omtrek = (f, extra) => (u, v) => { const a = u * PI * 2, t = (1 - Math.cos(a)) / 2; return [t, Math.sign(Math.sin(a)) * (br(t) + extra)]; };
  Z.raster(56, 10, (u, v) => { const [t, z] = omtrek(0, .0035 * K)(u), pr = [[0, 0], [.9, 0], [1, .1], [1.03, .3], [1.0, .33], [1.02, .45], [1.05, .75], [1, 1], [.93, 1.06], [.5, 1.06], [0, 1.06]][Math.round(v * 10)], x = x0 + ((t - .5) * (pr[0] > .9 ? pr[0] : pr[0]) + .5) * L, y = -.072 * K + pr[1] * .024 * K + veer(t), k = v < .35 ? gom : v < .5 ? kl : wit; return [x, y, z * pr[0], ...k]; });
  const U = new Bundel(); U.raster(40, 26, (u, v) => { const t = u, a = v * PI, h = top(t), w = br(t) * 1.0, e = .72, ca = Math.cos(a), sa = Math.sin(a), y = Math.pow(sa, e) * h, z = Math.sign(ca) * Math.pow(Math.abs(ca), e) * w * (1 - .16 * sa * sa); let k = kl; const zij = Math.abs(ca) > .3 && sa > .25; if (t > .83) k = mengen(kl, wit, .92); else if (t < .13) k = kd; else if (zij && ((t - sa * .16 > .3 && t - sa * .16 < .36) || (t - sa * .16 > .41 && t - sa * .16 < .47))) k = wit; else if (t > .42 && t < .8 && sa > .93) k = wit; return [x0 + (.012 + t * .976) * L, -.049 * K + y + veer(t), z, ...k]; });
  mesh(g, Z.klaar(), M.zool); mesh(g, U.klaar(), M.schoen);
  const V1 = new Bundel(), lk = rgb(c.veter); for (let i = 0; i < 5; i++) { const t = .45 + i * .067, y = -.049 * K + top(t) + veer(t) + .0025 * K, w = br(t) * .46, P = [], W = [], N = []; for (let j = 0; j <= 8; j++) { const q = j / 8 * 2 - 1; P.push(V(x0 + (t + q * .012 * (i % 2 ? 1 : -1)) * L, y - Math.abs(q) ** 2.4 * .0085 * K, q * w)); W.push(.0034 * K); N.push(V(0, 1, 0)); } V1.lok(P, W, W, N, lk, lk, 0, 8); }
  for (const s of [-1, 1]) { const P = [], W = [], N = []; for (let j = 0; j <= 14; j++) { const a = j / 14 * PI * 2; P.push(V(x0 + .45 * L + Math.sin(a) * .006 * K, .012 * K + Math.sin(a) * .008 * K, s * (.013 - .013 * Math.cos(a)) * K)); W.push(.0024 * K); N.push(V(1, .3, 0)); } V1.lok(P, W, W, N, lk, lk, 0, 6); }
  mesh(g, V1.klaar(), M.badstof);
  const kr = mesh(g, new THREE.TorusGeometry(.036 * K, .0105 * K, 10, 28), M.kraag, [-.003 * K, .012 * K, 0], [1.12, .98, 1.1], [PI / 2, .16, 0]); kr.castShadow = false; return g;
}

/* ---------- racket ---------- */
export function maakRacket(c, K, SL, M) {
  const g = new THREE.Group(), B = new Bundel(), k1 = rgb(c.racket), wit = rgb('#ffffff'), kz = rgb('#15163c'), k = K, a0 = .105 * k, b0 = .13 * k;
  B.raster(80, 8, (u, v) => { const a = u * PI * 2, w = v * PI * 2, cy = Math.sin(a) * b0 * (Math.sin(a) < 0 ? 1.03 : 1), cz = Math.cos(a) * a0, n = V(0, Math.sin(a) / b0, Math.cos(a) / a0).normalize(), r = .0068 * k, f = Math.sin(w) * .0098 * k, h = Math.cos(w) * r, s = Math.abs(Math.cos(a)), kl = s > .86 && Math.sin(a) > -.2 ? wit : Math.sin(a) < -.75 ? kz : k1; return [f, SL + cy + n.y * h, cz + n.z * h, ...kl]; });
  const st = (y0, y1, r0, r1, f, n = 8) => B.raster(n, 14, (u, v) => { const a = v * PI * 2, r = (r0 + (r1 - r0) * u) * k; return [Math.cos(a) * r, (y0 + (y1 - y0) * u) * k, -Math.sin(a) * r, ...f(u)]; });
  st(.095, .335, .0055, .0055, u => u < .2 ? kz : u > .55 && u < .72 ? k1 : wit, 24); st(.335, .368, .0055, .0095, () => kz); st(.075, .1, .0165, .0075, () => k1);
  mesh(g, B.klaar(), M.lak);
  mesh(g, new THREE.CylinderGeometry(.0165 * k, .0185 * k, .165 * k, 18, 40), M.grip, [0, -.006 * k, 0]); mesh(g, new THREE.CylinderGeometry(.021 * k, .0205 * k, .012 * k, 18), M.lakDonker, [0, -.092 * k, 0]);
  const tx = kleurTex(canvas(512, 640, (x, w, h) => { x.clearRect(0, 0, w, h); x.strokeStyle = 'rgba(255,255,255,1)'; x.lineWidth = 4.2; const n = 21, m = 22; for (let i = 1; i < n; i++) { const p = i / n * w; x.beginPath(); x.moveTo(p, 0); x.lineTo(p, h); x.stroke(); } for (let i = 1; i < m; i++) { const p = i / m * h; x.beginPath(); x.moveTo(0, p); x.lineTo(w, p); x.stroke(); } x.globalAlpha = .5; x.fillStyle = c.racket; x.font = '900 190px "Lilita One",Arial'; x.textAlign = 'center'; x.fillText('LR', w / 2, h / 2 + 66); }));
  const s = mesh(g, new THREE.CircleGeometry(1, 48), new THREE.MeshStandardMaterial({ map: tx, transparent: true, side: THREE.DoubleSide, depthWrite: false, roughness: .4, emissive: '#fff', emissiveMap: tx, emissiveIntensity: .25 }), [0, SL, 0], [a0 * .99, b0 * .99, 1], [0, PI / 2, 0]); s.castShadow = false;
  /* snaren geven een lichte, open schaduw */
  const sn = []; for (let i = -4; i <= 4; i++) { const z = i / 5 * a0, h = b0 * Math.sqrt(1 - (z / a0) ** 2); sn.push(z, h); } const sb = new Bundel(); for (let i = 0; i < sn.length; i += 2) sb.raster(1, 4, (u, v) => { const w = v * PI * 2; return [Math.cos(w) * .001 * k, SL + (u * 2 - 1) * sn[i + 1], sn[i] + Math.sin(w) * .001 * k, 1, 1, 1]; }); mesh(g, sb.klaar(), M.snaar);
  return g;
}

/* ---------- vogeltje (speler Mik): +x = vliegrichting, k = halve lengte ---------- */
export function maakVogel(k) {
  const g = new THREE.Group(), blauw = stof({ color: '#5cc0ff', roughness: .8 }, .35), donker = stof({ color: '#2b8fe0', roughness: .8, side: THREE.DoubleSide }, .3), buik = stof({ color: '#eaf6ff', roughness: .85 }, .3), snavel = stof({ color: '#f5a623', roughness: .5 }, .15), zwart = stof({ color: '#1d1d55', roughness: .2 }, .1), b = (m, p, s, o = g) => mesh(o, bol, m, p.map(v => v * k), s.map(v => v * k));
  b(blauw, [0, 0, 0], [.95, .68, .64]); b(buik, [.12, -.16, 0], [.76, .56, .56]); b(blauw, [.78, .5, 0], [.54, .52, .52]);
  for (const s of [-1, 1]) { b(zwart, [1.13, .62, s * .3], [.12, .14, .1]); const h = b(buik, [1.22, .67, s * .33], [.04, .045, .035]); h.castShadow = false; }
  mesh(g, new THREE.ConeGeometry(.17 * k, .5 * k, 12), snavel, [1.45 * k, .42 * k, 0], null, [0, 0, -PI / 2]);
  for (const s of [-1, 0, 1]) mesh(g, bol, donker, [-1.12 * k, .14 * k, s * .13 * k], [.5 * k, .07 * k, .16 * k], [0, s * .3, -.22]);
  const vleugels = [-1, 1].map(s => { const o = new THREE.Group(); o.position.set(-.05 * k, .3 * k, s * .42 * k); g.add(o); b(donker, [-.08, 0, s * .62], [.5, .09, .74], o); b(blauw, [.02, .05, s * .4], [.36, .08, .45], o); return { o, s }; });
  return { g, vleugels };
}

/* ---------- nylon shuttle ---------- */
export function maakShuttle(k) {
  const g = new THREE.Group(), pr = []; for (let i = 0; i <= 14; i++) { const u = i / 14; pr.push(new THREE.Vector2((.0125 + .0205 * Math.pow(u, .82)) * k, (.012 + .066 * u) * k)); }
  const t = kleurTex(canvas(1024, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.34)'; x.fillRect(0, 0, w, h); x.fillStyle = '#fff'; const n = 16; for (let i = 0; i < n; i++) { const c = (i + .5) / n * w; x.fillRect(c - 7, 0, 14, h); } for (const [y, d] of [[0, 34], [70, 12], [115, 12], [160, 14], [215, 26], [270, 11], [310, 11], [350, 11], [400, 30], [455, 57]]) x.fillRect(0, y, w, d); x.globalCompositeOperation = 'destination-out'; for (let i = 0; i < n; i++) for (const y of [38, 86, 131, 178]) { x.fillStyle = 'rgba(0,0,0,.75)'; x.beginPath(); x.roundRect(i / n * w - 20, y, 40, 26, 6); x.fill(); } }));
  const rok = mesh(g, new THREE.LatheGeometry(pr, 40), new THREE.MeshStandardMaterial({ map: t, transparent: true, side: THREE.DoubleSide, roughness: .35, emissive: '#fff', emissiveMap: t, emissiveIntensity: .22 })); rok.renderOrder = 3;
  const m = (c, r) => new THREE.MeshStandardMaterial({ color: c, roughness: r }), kp = []; for (let i = 0; i <= 12; i++) { const a = i / 12 * PI / 2; kp.push(new THREE.Vector2(Math.sin(a) * .0142 * k, (-Math.cos(a) * .0135 + .002) * k)); } kp.push(new THREE.Vector2(.0142 * k, .009 * k));
  mesh(g, new THREE.LatheGeometry(kp, 28), m('#fff9ec', .45)); mesh(g, new THREE.CylinderGeometry(.0147 * k, .0147 * k, .006 * k, 28), m('#159a4e', .5), [0, .0095 * k, 0]); mesh(g, new THREE.TorusGeometry(.0329 * k, .0011 * k, 8, 40), m('#ffffff', .4), [0, .078 * k, 0], null, [PI / 2, 0, 0]);
  return g;
}

/* ---------- stoftexturen ---------- */
export const weefsel = canvas(64, 64, x => { x.fillStyle = '#808080'; x.fillRect(0, 0, 64, 64); for (let i = 0; i < 64; i += 8) for (let j = 0; j < 64; j += 8) { x.fillStyle = (i + j) / 8 % 2 ? '#5c5c5c' : '#a8a8a8'; x.beginPath(); x.arc(i + 4, j + 4, 2.6, 0, 7); x.fill(); } });
export const ribbel = canvas(64, 16, x => { const g = x.createLinearGradient(0, 0, 64, 0); for (let i = 0; i <= 8; i++) g.addColorStop(i / 8, i % 2 ? '#fff' : '#444'); x.fillStyle = g; x.fillRect(0, 0, 64, 16); });
export const tapeTex = canvas(64, 256, x => { x.fillStyle = '#999'; x.fillRect(0, 0, 64, 256); for (let y = -64; y < 300; y += 32) { const g = x.createLinearGradient(0, y, 0, y + 12); g.addColorStop(0, '#111'); g.addColorStop(1, '#bbb'); x.fillStyle = g; x.beginPath(); x.moveTo(0, y); x.lineTo(64, y + 32); x.lineTo(64, y + 42); x.lineTo(0, y + 10); x.fill(); } });
export function shirtTex(c, logo) {
  return kleurTex(canvas(2048, 1024, (x, w, h) => {
    const g = x.createLinearGradient(0, 0, 0, h); g.addColorStop(0, c.shirt); g.addColorStop(.6, c.shirt); g.addColorStop(1, c.shirt2); x.fillStyle = g; x.fillRect(0, 0, w, h);
    /* schuine sportbanen, vanuit de zij */
    x.globalAlpha = .55; x.fillStyle = c.shirt2; for (const cx of [512, 1536]) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { x.beginPath(); const y = 560 + i * 105, a = 330 - i * 36; x.moveTo(cx + s * 520, y - 190); x.lineTo(cx + s * (520 - a), y + 10); x.lineTo(cx + s * (520 - a), y + 40); x.lineTo(cx + s * 520, y - 120); x.fill(); } x.globalAlpha = 1;
    for (const cx of [0, 1024, 2048]) { x.fillStyle = c.shirt2; x.beginPath(); x.moveTo(cx - 70, 0); x.quadraticCurveTo(cx - 40, 500, cx - 96, h); x.lineTo(cx + 96, h); x.quadraticCurveTo(cx + 40, 500, cx + 70, 0); x.fill(); x.strokeStyle = '#fff'; x.lineWidth = 12; for (const s of [-1, 1]) { x.beginPath(); x.moveTo(cx + s * 72, 0); x.quadraticCurveTo(cx + s * 42, 500, cx + s * 98, h); x.stroke(); } }
    x.fillStyle = '#fff'; x.fillRect(0, h - 26, w, 9);
    x.textAlign = 'center'; if (logo) { const lw = 330, lh = lw * logo.height / logo.width; x.drawImage(logo, 1536 - lw / 2, 262, lw, lh); x.drawImage(logo, 512 - 190, 215, 380, 380 * logo.height / logo.width); }
    x.font = '900 330px "Lilita One",Arial'; x.lineWidth = 26; x.lineJoin = 'round'; x.strokeStyle = c.shirt2; x.strokeText(c.num, 512, 740); x.fillText(c.num, 512, 740);
  }));
}
export const broekTex = c => kleurTex(canvas(512, 256, (x, w, h) => { x.fillStyle = c.broek; x.fillRect(0, 0, w, h); for (const cx of [0, 512]) { x.fillStyle = c.shirt; x.fillRect(cx - 34, 0, 68, h); x.fillStyle = '#fff'; x.fillRect(cx - 42, 0, 9, h); x.fillRect(cx + 33, 0, 9, h); } x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(0, h - 26, w, 4); x.fillStyle = 'rgba(0,0,0,.25)'; x.fillRect(0, h - 9, w, 9); }));
export const sokTex = c => kleurTex(canvas(64, 256, (x, w, h) => { x.fillStyle = '#fff'; x.fillRect(0, 0, w, h); x.fillStyle = c.shirt; x.fillRect(0, 34, w, 22); x.fillRect(0, 68, w, 10); }));

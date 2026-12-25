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
/* De 'vieze sok'-greep als één vloeiend lichaam: botjes met een huid eromheen (afstandsveld), en vingertoppen die plat tegen de rand drukken. Maten in mm, vingers langs +y, handpalm +x, duimkant +z. */
let knijpGeo = null;
function knijpVorm() {
  if (knijpGeo) return knijpGeo; const cx = KNIJP[0];
  const bot = L => L.slice(1).map((q, i) => [...L[i], ...q]);
  /* de buiging is verdeeld: pols, handrug schuin omlaag, knokkels, vingers recht omlaag */
  const [px, py] = POLS, rest = [[[px, py, 0, 21.6], [px - 9, py + 9, 1, 19]], [[px - 5, py + 7, 9, 15], [-3, 48, 21, 11.8]], [[px - 6, py + 6, 3, 15.5], [-7, 50, 6, 12.2]], [[px - 6, py + 6, -5, 15.5], [-5, 47, -9, 11.8]], [[px - 5, py + 6, -11, 14], [0, 41, -23, 10.2]],
    [[-7, 50, 6, 11.8], [-8, 62, 7, 10.4], [-3, 75, 7.5, 9.6], [9, 82, 7, 9.2], [21, 77, 6.5, 8.6], [29, 65, 6, 8]], [[-5, 47, -9, 11.4], [-5, 60, -8.5, 9.9], [1, 71, -8.5, 9.2], [12, 76, -9, 8.8], [22, 70, -9.5, 8.2], [28, 58, -10, 7.6]], [[0, 41, -23, 9.8], [-7, 55, -31, 8.4], [-11, 71, -37, 7.6], [-10, 85, -41, 6.7]]].flatMap(bot);
  const wijs = bot([[-3, 48, 21, 11.6], [-6, 60, 22.5, 10.6], [-3, 74, 23, 9.9], [5, 86, 21.8, 9.2], [13, 95, 20.6, 8.6], [19.2, 102, 20, 8]]), duim = bot([[px - 3, py + 12, 16, 14.5], [46, 36, 28, 12], [48.5, 54, 29.5, 11.2], [47, 71, 26.5, 10.7], [42, 87, 23, 10], [35.6, 102, 20, 9.2]]);
  const kap = (x, y, z, q) => { const dx = q[4] - q[0], dy = q[5] - q[1], dz = q[6] - q[2], px = x - q[0], py = y - q[1], pz = z - q[2], t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return Math.hypot(px - dx * t, py - dy * t, pz - dz * t) - q[3] - (q[7] - q[3]) * t; };
  const zmin = (p, q, k) => { const h = Math.max(k - Math.abs(p - q), 0) / k; return Math.min(p, q) - h * h * k * .25; }, zmax = (p, q, k) => -zmin(-p, -q, k);
  const veld = (x, y, z) => { const k = 11 - 9.6 * smooth((y - 34) / 20); let d = 1e3, w = 1e3, u = 1e3; for (const q of rest) d = zmin(d, kap(x, y, z, q), k); for (const q of wijs) w = zmin(w, kap(x, y, z, q), .5); for (const q of duim) u = zmin(u, kap(x, y, z, q), .5);
    if (y > 84) { w = zmax(w, x - (cx - .9), 2.5); u = zmax(u, cx + .9 - x, 2.5); } return zmin(zmin(d, w, k), u, 16 - 15.5 * smooth((y - 40) / 25)); };
  const o = [-31, -30, -56], st = 2.1, n = [48, 73, 53], I = (i, j, l) => i + n[0] * (j + n[1] * l), F = new Float32Array(n[0] * n[1] * n[2]); for (let l = 0; l < n[2]; l++) for (let j = 0; j < n[1]; j++) for (let i = 0; i < n[0]; i++) F[I(i, j, l)] = veld(o[0] + i * st, o[1] + j * st, o[2] + l * st);
  const P = [], N = [], X = [], id = new Int32Array(F.length).fill(-1);
  for (let l = 0; l < n[2] - 1; l++) for (let j = 0; j < n[1] - 1; j++) for (let i = 0; i < n[0] - 1; i++) {
    let sx = 0, sy = 0, sz = 0, m = 0; const h = (a, b, c) => F[I(i + a, j + b, l + c)], rand = (a, b, c, e, f, g) => { const p = h(a, b, c), q = h(e, f, g); if (p < 0 === q < 0) return; const t = p / (p - q); sx += a + (e - a) * t; sy += b + (f - b) * t; sz += c + (g - c) * t; m++; };
    for (let a = 0; a < 2; a++) for (let b = 0; b < 2; b++) { rand(0, a, b, 1, a, b); rand(a, 0, b, a, 1, b); rand(a, b, 0, a, b, 1); } if (!m) continue;
    let x = o[0] + (i + sx / m) * st, y = o[1] + (j + sy / m) * st, z = o[2] + (l + sz / m) * st, e = .4, gx, gy, gz, L; for (let r = 0; r < 2; r++) { gx = veld(x + e, y, z) - veld(x - e, y, z); gy = veld(x, y + e, z) - veld(x, y - e, z); gz = veld(x, y, z + e) - veld(x, y, z - e); L = Math.hypot(gx, gy, gz) || 1; const d = veld(x, y, z); x -= gx / L * d; y -= gy / L * d; z -= gz / L * d; }
    id[I(i, j, l)] = P.length / 3; P.push(x, y, z); N.push(gx / L, gy / L, gz / L); }
  const vlak = (a, b, c, d, om) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; om ? X.push(a, b, c, a, c, d) : X.push(a, c, b, a, d, c); };
  for (let l = 1; l < n[2] - 1; l++) for (let j = 1; j < n[1] - 1; j++) for (let i = 1; i < n[0] - 1; i++) { const p = F[I(i, j, l)] < 0;
    if (p !== F[I(i + 1, j, l)] < 0) vlak(id[I(i, j - 1, l - 1)], id[I(i, j, l - 1)], id[I(i, j, l)], id[I(i, j - 1, l)], p); if (p !== F[I(i, j + 1, l)] < 0) vlak(id[I(i - 1, j, l - 1)], id[I(i - 1, j, l)], id[I(i, j, l)], id[I(i, j, l - 1)], p); if (p !== F[I(i, j, l + 1)] < 0) vlak(id[I(i - 1, j - 1, l)], id[I(i, j - 1, l)], id[I(i, j, l)], id[I(i - 1, j, l)], p); }
  return knijpGeo = { P, N, X };
}
function knijpHand(c, K) {
  const { P, N, X } = knijpVorm(), m = .001 * K, p = [], q = [...N], k = [], x = [...X], h = rgb(c.skin), t = mengen(h, rgb(c.blush), .42), nk = mengen(mengen(h, rgb(c.blush), .3), [1, 1, 1], .42), [cx, cy, cz] = KNIJP;
  for (let i = 0; i < P.length; i += 3) { p.push((P[i] - POLS[0]) * m, (P[i + 1] - POLS[1]) * m, P[i + 2] * m); const top = Math.exp(-((P[i] - cx) ** 2 + (P[i + 1] - cy - 5) ** 2 + (P[i + 2] - cz) ** 2) / 380), kn = .45 * Math.exp(-((P[i] + 12) ** 2 + (P[i + 1] - 74) ** 2 + (P[i + 2] - 23) ** 2) / 70), w = Math.min(1, top + kn); k.push(...[0, 1, 2].map(j => h[j] + (t[j] - h[j]) * w)); }
  /* nagels op duim en wijsvinger */
  for (const [nx, ny, nz, ax, ay, az, hk] of [[cx - 14.6, cy + 1.5, cz + .6, 2.1, 7, 5.4, -.62], [cx + 16.4, cy, cz + 1, 2.3, 8, 6.2, .3]]) { const b = p.length / 3, U = 14, W = 18; for (let i = 0; i <= U; i++) for (let j = 0; j <= W; j++) { const a = i / U * PI, f = j / W * PI * 2, ex = Math.sin(a) * Math.cos(f), ey = Math.cos(a), ez = Math.sin(a) * Math.sin(f), c0 = Math.cos(hk), s0 = Math.sin(hk), X0 = ex * ax, Y0 = ey * ay, nX = ex / ax, nY = ey / ay, l = Math.hypot(nX, nY, ez / az); p.push((nx - POLS[0] + X0 * c0 - Y0 * s0) * m, (ny - POLS[1] + X0 * s0 + Y0 * c0) * m, (nz + ez * az) * m); q.push((nX * c0 - nY * s0) / l, (nX * s0 + nY * c0) / l, ez / az / l); k.push(...nk); } for (let i = 0; i < U; i++) for (let j = 0; j < W; j++) { const a = b + i * (W + 1) + j, d = a + W + 1; x.push(a, a + 1, d, d, a + 1, d + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(q, 3)); g.setAttribute('color', new THREE.Float32BufferAttribute(k, 3)); g.setIndex(x); return g;
}
export const KNIJP = [27, 96, 20], POLS = [41, 3];                                    // plek (mm) waar duim en wijsvinger elkaar raken
export function maakHand(c, K, soort) {
  if (soort === 'knijp') return knijpHand(c, K);
  const B = new Bundel(), h = rgb(c.skin), t = mengen(h, rgb(c.blush), .35), m = .001 * K;
  const palm = (sx, sy, sz, cx, cy, cz) => B.raster(16, 20, (u, v) => { const a = u * PI, b = v * PI * 2, e = .8, s = Math.sin(a), q = x => Math.sign(x) * Math.abs(x) ** e; return [(cx + q(s * Math.cos(b)) * sx) * m, (cy - q(Math.cos(a)) * sy) * m, (cz + q(s * Math.sin(b)) * sz) * m, ...h]; });
  if (soort === 'greep') {                                             // vingers om de steel (steel = y-as)
    palm(15, 41, 30, -22, 0, -4);
    [[-27, 0], [-9, .08], [9, .1], [27, .16]].forEach(([y, d], i) => { const P = [], R = [26, 27, 27, 26][i]; for (let k = 0; k <= 6; k++) { const a = 2.55 - k / 6 * (3.55 - d); P.push(V(Math.cos(a) * R * m, (y + k * 1.2) * m, Math.sin(a) * R * m)); } vinger(B, P, [9.2, 10.3, 10.6, 9.8][i] * m, h, t); });
    vinger(B, [V(-24 * m, 18 * m, -24 * m), V(-8 * m, 33 * m, -29 * m), V(12 * m, 42 * m, -23 * m), V(25 * m, 45 * m, -8 * m)], 11.5 * m, h, t);
  } else if (soort === 'boks') {                                       // gesloten vuist: knokkels naar +y, vingers opgerold tegen de handpalm (+x), duim erover (+z)
    palm(25, 35, 34, 10, 19, 0);
    [[-25, .92], [-8.5, 1], [8.5, 1.02], [25, .96]].forEach(([z, l]) => vinger(B, [V(-4 * m, 36 * m, z * m), V(4 * m, 47 * l * m, z * m), V(24 * m, 49 * l * m, z * m), V(38 * m, 42 * l * m, z * m), V(40 * m, 27 * m, z * m), V(30 * m, 17 * m, z * m), V(18 * m, 18 * m, z * m)], 10.6 * m, h, t));
    vinger(B, [V(4 * m, 0, 26 * m), V(20 * m, 10 * m, 36 * m), V(38 * m, 22 * m, 35 * m), V(50 * m, 30 * m, 20 * m), V(52 * m, 31 * m, 2 * m)], 11 * m, h, t);
  } else if (soort === 'wijs') {                                       // wijsvinger gestrekt, rest gekromd
    palm(15, 38, 33, 0, 22, 0); vinger(B, [V(0, 44 * m, -24 * m), V(2 * m, 70 * m, -26 * m), V(3 * m, 94 * m, -27 * m), V(3 * m, 112 * m, -27 * m)], 10.4 * m, h, t);
    [[-7, 1], [9, .96], [24, .86]].forEach(([z, l]) => vinger(B, [V(0, 44 * m, z * m), V(12 * m, 64 * l * m, z * m), V(32 * m, 60 * l * m, z * m), V(34 * m, 40 * m, z * m), V(20 * m, 30 * m, z * m)], 9.8 * m, h, t));
    vinger(B, [V(4 * m, 8 * m, -26 * m), V(20 * m, 22 * m, -32 * m), V(35 * m, 36 * m, -18 * m), V(40 * m, 44 * m, -2 * m)], 11 * m, h, t);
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

/* ---------- nylon shuttle ----------
   Maten van een echte (in meters, k vergroot): dop 26 mm, rok 66 mm breed, samen 85 mm lang. Twee uitvoeringen:
   'dicht' met echte ribben en gaatjes voor dichtbij, 'ver' met een getekende rok die op afstand rustig blijft. */
export const ROK = { onder: .0135, rand: .0768, r: u => .0126 + .0206 * (.72 * u + .28 * u * u) };
const RIB = 16;
function rokDicht(k) {
  const P = [], N = [], I = [], { onder: y0, rand: y1, r } = ROK, H = y1 - y0, hol = .0011;
  /* elke 'veer' staat iets bol, met een zacht golvende bovenrand, zoals bij een geperste nylon rok */
  const punt = (a, u) => { const f = (a / (PI * 2) * RIB) % 1, b = Math.sin(PI * ((f + 1) % 1)), top = Math.max(0, u - .4) / .6, R = r(u) + hol * b * top; return V(Math.cos(a) * R, y0 + H * u + .0017 * (b - .6) * top ** 3, Math.sin(a) * R); };
  const buis = (pt, n, w, d, dicht) => { const b = P.length / 3, m = 6; for (let i = 0; i <= n; i++) { const u = i / n, q = pt(u), t = pt(Math.min(1, u + .004)).sub(pt(Math.max(0, u - .004))).normalize(), uit = V(q.x, 0, q.z).normalize(); uit.addScaledVector(t, -uit.dot(t)).normalize(); const z = t.clone().cross(uit), ww = typeof w === 'function' ? w(u) : w, dd = typeof d === 'function' ? d(u) : d; for (let j = 0; j <= m; j++) { const a = j / m * PI * 2, c = Math.cos(a), s = Math.sin(a); P.push((q.x + z.x * c * ww + uit.x * s * dd) * k, (q.y + z.y * c * ww + uit.y * s * dd) * k, (q.z + z.z * c * ww + uit.z * s * dd) * k); const nn = z.clone().multiplyScalar(c / ww).addScaledVector(uit, s / dd).normalize(); N.push(nn.x, nn.y, nn.z); } } for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = b + i * (m + 1) + j, c = a + m + 1; I.push(a, c, a + 1, c, c + 1, a + 1); } };
  const stap = PI * 2 / RIB;
  for (let i = 0; i < RIB; i++) {
    buis(u => punt(i * stap, u), 22, u => .00115 - .0005 * u, u => .00105 - .0004 * u);                                    // stevige rib, van dop tot rand
    for (const f of [.2, .4, .6, .8]) buis(u => punt((i + f) * stap, .435 + .565 * u), 9, .00034, .00036);                     // fijne draden in het dichte deel
  }
  const ring = (u, w, d) => buis(q => punt(q * PI * 2, u), RIB * 7, w, d);
  for (const u of [.13, .235, .335]) ring(u, .00055, .0005);                                                                  // open deel: alleen dwarsringen
  ring(.03, .0016, .0011); ring(.43, .0011, .0008);
  for (let i = 1; i <= 13; i++) ring(.43 + i * .0405, .0004, .00036); ring(1, .00085, .00075);
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setIndex(I); return g;
}
/* Tweede vorm voor de danseres: dezelfde rok, maar om haar taille en ruim over broek en benen (maten in meters bij schaal DANS.g) */
export const DANS = { g: 5.3, lang: .62, rx: d => .158 + .43 * d - .15 * d * d, rz: d => .187 + .4 * d - .17 * d * d };
function dansVorm(g, k) {
  const p = g.attributes.position, q = new Float32Array(p.count * 3); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), u = (y / k - ROK.onder) / (ROK.rand - ROK.onder), c = clamp(u, 0, 1), d = c * DANS.lang, r = ROK.r(c) * k * DANS.g; q[i * 3] = x * (DANS.rx(d) / r - 1); q[i * 3 + 1] = ROK.onder * k + u * DANS.lang / DANS.g - y; q[i * 3 + 2] = z * (DANS.rz(d) / r - 1); }
  g.morphTargetsRelative = true; g.morphAttributes.position = [new THREE.Float32BufferAttribute(q, 3)]; return g;
}
let rokGeo = null;
export function maakShuttle(k) {
  const g = new THREE.Group(), pr = []; for (let i = 0; i <= 18; i++) { const u = i / 18; pr.push(new THREE.Vector2(ROK.r(u) * k, (ROK.onder + (ROK.rand - ROK.onder) * u) * k)); }
  /* ver weg */
  const t = kleurTex(canvas(1024, 512, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = 'rgba(255,255,255,.62)'; x.fillRect(0, 0, w, h * .57); x.fillStyle = 'rgba(255,255,255,.16)'; x.fillRect(0, h * .57, w, h * .43); x.fillStyle = '#fff'; for (let i = 0; i < RIB; i++) { const c = (i + .5) / RIB * w; x.beginPath(); x.moveTo(c - 6, 0); x.lineTo(c + 6, 0); x.lineTo(c + 13, h); x.lineTo(c - 13, h); x.fill(); } for (const [u, d] of [[1, 16], [.43, 16], [.335, 9], [.235, 9], [.13, 9], [.03, 22]]) x.fillRect(0, (1 - u) * h - (u < 1 ? d / 2 : 0), w, d); x.globalAlpha = .8; for (let i = 1; i < 13; i += 2) x.fillRect(0, (.57 - i * .0405) * h, w, 5); }));
  const ver = mesh(g, new THREE.LatheGeometry(pr, 40), new THREE.MeshStandardMaterial({ map: t, transparent: true, side: THREE.DoubleSide, roughness: .35, emissive: '#fff', emissiveMap: t, emissiveIntensity: .2 })); ver.renderOrder = 3;
  /* dichtbij */
  const dicht = new THREE.Group(); g.add(dicht); rokGeo = rokGeo || {}; const nylon = new THREE.MeshPhysicalMaterial({ color: '#ffffff', roughness: .34, sheen: .3, sheenColor: '#ffffff', emissive: '#f4f6ff', emissiveIntensity: .13, envMapIntensity: 1.1 });
  const net = mesh(dicht, rokGeo[k] = rokGeo[k] || dansVorm(rokDicht(k), k), nylon);
  /* dun, doorschijnend nylon tussen de draden */
  const film = new THREE.Mesh(dansVorm(new THREE.LatheGeometry(pr.slice(8).map(p => new THREE.Vector2(p.x + .0003 * k, p.y)), 48), k), new THREE.MeshStandardMaterial({ color: '#ffffff', transparent: true, opacity: .2, side: THREE.DoubleSide, depthWrite: false, roughness: .3 })); film.renderOrder = 3; dicht.add(film);
  /* dop: kurk met wit leer, gewelfd, met een smal groen bandje */
  const dop = new THREE.Group(); g.add(dop); const kp = [[0, -.0118]]; for (let i = 1; i <= 16; i++) { const a = i / 16 * PI / 2; kp.push([Math.sin(a) ** .92 * .01315, .0012 - Math.cos(a) * .013]); } kp.push([.0132, .0045], [.01315, .0082], [.0130, .0096]);
  const bobbel = dataTex(canvas(128, 128, x => { x.fillStyle = '#808080'; x.fillRect(0, 0, 128, 128); let z = 11; const r = () => (z = z * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 900; i++) { const c = 105 + r() * 60 | 0; x.fillStyle = `rgba(${c},${c},${c},.6)`; x.beginPath(); x.arc(r() * 128, r() * 128, .8 + r() * 1.6, 0, 7); x.fill(); } })); bobbel.wrapS = bobbel.wrapT = THREE.RepeatWrapping; bobbel.repeat.set(5, 2);
  mesh(dop, new THREE.LatheGeometry(kp.map(p => new THREE.Vector2(p[0] * k, p[1] * k)), 48), new THREE.MeshPhysicalMaterial({ color: '#f7f1e2', roughness: .52, bumpMap: bobbel, bumpScale: .35, clearcoat: .22, clearcoatRoughness: .45 }));
  const bp = [[.0129, .0080], [.0137, .0083], [.01385, .0088], [.01385, .0131], [.0137, .0136], [.0127, .0139], [.0108, .0141], [0, .0141]]; mesh(dop, new THREE.LatheGeometry(bp.map(p => new THREE.Vector2(p[0] * k, p[1] * k)), 48), new THREE.MeshPhysicalMaterial({ color: '#0f8f45', roughness: .4, clearcoat: .4, clearcoatRoughness: .3 }));
  /* groene tailleband, alleen bij de danseres */
  const bw = new THREE.TorusGeometry(1, .075, 10, 56); bw.rotateX(PI / 2); const band = mesh(g, bw, new THREE.MeshPhysicalMaterial({ color: '#0f8f45', roughness: .4, clearcoat: .4, clearcoatRoughness: .3 }), [0, (ROK.onder + .001) * k, 0], [(DANS.rx(0) + .004) / DANS.g, .32 / DANS.g, (DANS.rz(0) + .004) / DANS.g]); band.visible = false;
  dicht.visible = false; g.userData = { dans: v => { net.morphTargetInfluences[0] = film.morphTargetInfluences[0] = v; band.visible = v > .85; }, lod: b => { ver.visible = !b; dicht.visible = b; }, dop }; return g;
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

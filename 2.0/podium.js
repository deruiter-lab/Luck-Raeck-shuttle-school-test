/* Podium: één 3D-zaal met twee spelers waarin elke scène van de les wordt afgespeeld */
import * as THREE from 'three';
import { Player } from './speler.js';
import { clamp, smooth, maakShuttle } from './uiterlijk.js';
import { maakHal, omgeving } from './hal.js';
const V = (x, y, z) => new THREE.Vector3(x, y, z), rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;

export async function maakPodium(beeld, logo) {
/* de tekenaar kan opnieuw worden gemaakt: een telefoon laat het 3D-beeld soms los (bijvoorbeeld als de app op de achtergrond stond) */
let R, kwijt = 0; const maakR = () => { const n = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' }); n.shadowMap.enabled = true; n.shadowMap.type = THREE.PCFShadowMap; n.toneMapping = THREE.NeutralToneMapping; n.toneMappingExposure = 1.0; n.domElement.addEventListener('webglcontextrestored', () => { if (n === R) dispatchEvent(new Event('beeldterug')); }); return n; }; R = maakR();
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.0;
const dpr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(dpr); beeld.prepend(R.domElement);
const scene = new THREE.Scene(); scene.background = new THREE.Color('#cfdcf5'); scene.fog = new THREE.Fog('#cfdcf5', 22, 50);
scene.environment = omgeving(R); scene.environmentIntensity = .42;
scene.add(new THREE.HemisphereLight('#eef3ff', '#a7a08c', .4));
const zon = new THREE.DirectionalLight('#fff0d8', 3.3); zon.position.set(-4, 9, 6.5); zon.castShadow = true; zon.shadow.mapSize.set(2048, 2048); zon.shadow.radius = 4; zon.shadow.bias = -.0003; zon.shadow.normalBias = .014;
Object.assign(zon.shadow.camera, { left: -8.5, right: 8.5, top: 7, bottom: -5.5, near: 1, far: 24 }); scene.add(zon);
const tegen = new THREE.DirectionalLight('#c4d8ff', 1.35); tegen.position.set(4, 5, -7); scene.add(tegen);

/* ---------- weerspiegeling in de vloer: een tweede, kleinere opname van onderaf, zacht vervaagd ---------- */
const SP = { aan: true, rt: new THREE.WebGLRenderTarget(512, 512, { samples: 0 }), cam: new THREE.PerspectiveCamera(), u: { spT: { value: null }, spM: { value: new THREE.Matrix4() }, spA: { value: 1 } } }; SP.u.spT.value = SP.rt.texture; SP.cam.matrixAutoUpdate = false;
const spiegel = (m, kracht) => {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, SP.u); s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nuniform mat4 spM; varying vec4 vSp; varying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\nvec4 wpS = modelMatrix * vec4(transformed, 1.0); vWp = wpS.xyz; vSp = spM * wpS;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform sampler2D spT; uniform float spA; varying vec4 vSp; varying vec3 vWp;').replace('#include <opaque_fragment>', `
      vec2 su = vSp.xy / vSp.w * 0.5 + 0.5; vec3 sp = vec3(0.0); float fr = pow(1.0 - clamp(normalize(cameraPosition - vWp).y, 0.0, 1.0), 2.0);
      for (int i = 0; i < 6; i++) { float a = float(i) * 2.4, q = sqrt(float(i)) * 0.0042; sp += texture2D(spT, su + vec2(cos(a) * q, sin(a) * q * 1.7)).rgb; } sp /= 6.0;
      outgoingLight -= reflectedLight.directSpecular * 0.85; outgoingLight = mix(outgoingLight, sp, spA * ${kracht.toFixed(2)} * (0.22 + 1.1 * fr));
      #include <opaque_fragment>`);
  }; m.customProgramCacheKey = () => 'sp' + kracht; return m;
};
const hal = maakHal(scene, logo, spiegel);
/* contactschaduw onder schoenen en shuttle */
const vt = new THREE.CanvasTexture((() => { const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, 'rgba(0,18,12,.95)'); g.addColorStop(.45, 'rgba(0,18,12,.42)'); g.addColorStop(1, 'rgba(0,18,12,0)'); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; })());
const vlekken = Array.from({ length: 7 }, () => { const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ map: vt, transparent: true, depthWrite: false })); o.rotation.order = 'YXZ'; o.rotation.x = -Math.PI / 2; o.position.y = .011; o.renderOrder = 1; scene.add(o); return o; });
function contact(J, d, i) { for (const s of 'RL') { const f = J.F[s], o = vlekken[i++], h = clamp(1 - (f.y + J.air) / .22, 0, 1), w = -f.yaw * Math.PI / 180 + (d < 0 ? Math.PI : 0); o.position.x = f.x + Math.cos(w) * .05; o.position.z = f.z - Math.sin(w) * .05; o.rotation.y = w; o.scale.set(.46, .24, 1); o.material.opacity = .8 * h; } const o = vlekken[i]; o.position.x = J.hipC.x; o.position.z = J.hipC.z; o.scale.set(1.15, .85, 1); o.material.opacity = .34 * clamp(1.5 - J.hipC.y, .2, 1); }
function weerspiegel() {
  const c = SP.cam; c.projectionMatrix.copy(cam.projectionMatrix); c.projectionMatrixInverse.copy(cam.projectionMatrixInverse); cam.updateMatrixWorld();
  const p = V(0, 0, 0).setFromMatrixPosition(cam.matrixWorld), d = V(0, 0, -1).transformDirection(cam.matrixWorld), u = V(0, 1, 0).transformDirection(cam.matrixWorld); p.y *= -1; d.y *= -1; u.y *= -1;
  const z = d.clone().negate(), x = u.clone().cross(z).negate(); c.matrixWorld.makeBasis(x.negate(), u, z).setPosition(p); c.matrixWorldInverse.copy(c.matrixWorld).invert(); c.matrix.copy(c.matrixWorld); c.matrixWorldAutoUpdate = false;
  SP.u.spM.value.multiplyMatrices(c.projectionMatrix, c.matrixWorldInverse);
  const verberg = [...hal.vloer, ...vlekken, spoor, tik].filter(o => o.visible); verberg.forEach(o => o.visible = false);
  const tm = R.toneMapping; R.shadowMap.autoUpdate = false; R.toneMapping = THREE.NoToneMapping; R.setRenderTarget(SP.rt); R.clear(); R.render(scene, c); R.setRenderTarget(null); R.toneMapping = tm; R.shadowMap.autoUpdate = true; verberg.forEach(o => o.visible = true);
}

/* ---------- shuttle ---------- */
const sh = maakShuttle(2);
scene.add(sh);
const SN = 22, sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SN * 6), 3)); sg.setAttribute('color', new THREE.BufferAttribute(new Float32Array(SN * 8), 4)); { const ix = []; for (let i = 0; i < SN - 1; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } sg.setIndex(ix); }
const spoor = new THREE.Mesh(sg, new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, side: THREE.DoubleSide, depthWrite: false })); spoor.frustumCulled = false; scene.add(spoor);
const tik = new THREE.Mesh(new THREE.RingGeometry(.8, 1, 32), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, side: THREE.DoubleSide, depthWrite: false })); scene.add(tik);

const spelers = { }, KL = {
  blauw: { skin: '#f3bd96', blush: '#e8806c', lid: '#eab089', lip: '#b9544d', sproeten: '#b9713f', hair: '#6b3d1f', hairLicht: '#b9793f', wimper: '#3a2113', iris: '#3b8fd9', shirt: '#2b3bd8', shirt2: '#1a2391', broek: '#15184f', shoe: '#2f55f0', zool: '#f0a050', veter: '#ffffff', racket: '#2f55f0', grip: '#f4f5fa', num: '7', style: 'kort', logo },
  oranje: { skin: '#a96b43', blush: '#a8452f', lid: '#95592f', lip: '#8a3a33', hair: '#24140e', hairLicht: '#5d3622', wimper: '#140a07', wimpers: 1, iris: '#7a4a22', shirt: '#f07f1a', shirt2: '#c4560a', broek: '#15184f', band: '#ffffff', shoe: '#f58a24', zool: '#ffffff', veter: '#ffffff', racket: '#f07f1a', grip: '#22245e', num: '21', style: 'pony', logo }
}; { const leeg = { rootAt: () => [0, 0], foot: () => ({ x: 0, z: 0, yaw: 0, y: 0, sw: 0 }) }; spelers.blauw = new Player(scene, KL.blauw, 1, null, leeg); spelers.oranje = new Player(scene, KL.oranje, -1, null, leeg); }
/* wie er in het oranje staat: gewoon Oranje, of Noor, Mo of Lisa in de wedstrijd */
const TEGEN = { gewoon: spelers.oranje }; function zetTegen(w = 'gewoon') {
  const a = KL.oranje, b = KL.blauw, L = { noor: { ...a, skin: '#f0c09c', blush: '#e88a76', lid: '#e5ab87', lip: '#b8574f', hair: '#c98a3c', hairLicht: '#f2cf84', wimper: '#5a3a1c', iris: '#4f9a6a', num: '4' }, mo: { ...b, skin: '#d9a075', blush: '#cf7258', lid: '#c98f66', lip: '#a4524a', sproeten: null, hair: '#17110e', hairLicht: '#3b2c24', wimper: '#0d0908', iris: '#5b3b20', shirt: a.shirt, shirt2: a.shirt2, shoe: a.shoe, racket: a.racket, num: '9' }, lisa: a }[w];
  if (!TEGEN[w]) TEGEN[w] = w === 'lisa' ? TEGEN.gewoon : new Player(scene, L, -1, null, { rootAt: () => [0, 0], foot: () => ({ x: 0, z: 0, yaw: 0, y: 0, sw: 0 }) });
  if (spelers.oranje === TEGEN[w]) return; spelers.oranje.root.visible = false; spelers.oranje = TEGEN[w]; sc = null; }
/* ---------- camera ---------- */
const cam = new THREE.PerspectiveCamera(34, 1, .1, 80); let C = null, sc = null;
const meetCam = new THREE.PerspectiveCamera();
/* schuif de camera zo ver naar achteren dat alle punten in beeld passen */
function pas(d, dir, up, fov, punten, mx, my, min, max) {
  meetCam.fov = fov; meetCam.aspect = cam.aspect; meetCam.updateProjectionMatrix(); meetCam.up.copy(up);
  for (let D = min; D < max; D += .2) { meetCam.position.copy(d).addScaledVector(dir, D); meetCam.lookAt(d); meetCam.updateMatrixWorld(); if (punten.every(p => { const q = p.clone().project(meetCam); return Math.abs(q.x) < mx && Math.abs(q.y) < my && q.z < 1; })) return D; }
  return max;
}
/* beeld van boven: hele baan recht in beeld, links en rechts blijven gelijk; landt de shuttle bij een lijn, dan van boven dichterbij */
let hoog = false; const mist = scene.fog;
/* iets dikkere lijnen, alleen als de hele baan van boven in beeld is */
const dik = new THREE.Group(); { const m = new THREE.MeshBasicMaterial({ color: '#5f86ff' }), l = (x0, x1, z0, z1) => { const o = new THREE.Mesh(new THREE.PlaneGeometry(Math.max(.09, x1 - x0), Math.max(.09, z1 - z0)), m); o.rotation.x = -Math.PI / 2; o.position.set((x0 + x1) / 2, .011, (z0 + z1) / 2); dik.add(o); }; for (const k of [-1, 1]) { for (const z of [3.03, 2.57]) l(-6.7, 6.7, k * z, k * z); for (const x of [6.68, 5.92, 2]) l(k * x, k * x, -3.05, 3.05); l(Math.min(k * 2, k * 6.7), Math.max(k * 2, k * 6.7), 0, 0); } const nt = new THREE.Mesh(new THREE.PlaneGeometry(.12, 6.1), new THREE.MeshBasicMaterial({ color: '#ffffff' })); nt.rotation.x = -Math.PI / 2; nt.position.y = 1.57; dik.add(nt); } dik.visible = false; scene.add(dik);
const HOEK = [-7.3, 7.3].flatMap(x => [-3.5, 3.5].map(z => V(x, 0, z)));
function vanBoven(t, s) {
  const Y = V(0, 1, 0), dir = V(0, 1, .16).normalize(), k = sc.land && t > sc.land.t + .3 && sc.cam && sc.cam(t, s, cam.aspect);
  if (k) { const l = sc.land.p, d = V(l.x - Math.sign(l.x) * .7, 0, l.z * .75), r = 2.7; return { p: d.clone().addScaledVector(dir, pas(d, dir, Y, 30, [V(d.x - r, 0, d.z), V(d.x + r, 0, d.z)], .96, .9, 4, 30)), d, up: Y, fov: 30 }; }
  const d = V(0, 0, 0); return { p: d.clone().addScaledVector(dir, pas(d, dir, Y, 30, HOEK, .99, .9, 12, 60)), d, up: Y, fov: 30 };
}
/* camera houdt beide spelers, de rackets en de shuttle in beeld; een scène kan extra punten of een eigen stand geven */
function doelCamera(t, s) {
  if (hoog) return vanBoven(t, s);
  const asp = cam.aspect, Y = V(0, 1, 0), k = sc.cam && sc.cam(t, s, asp); if (k) return k;
  const b = sc.voetB.rootAt(t), o = sc.voetO.rootAt(t), smal = clamp((1.7 - asp) / .8, 0, 1), h = -smal * .84, dir = V(Math.sin(h), .22, Math.cos(h)).normalize(), P = [];
  for (const [x, z] of [b, o]) P.push(V(x - .6, 0, z), V(x + .6, 0, z), V(x, 1.95, z)); const Bb = spelers.blauw.solve(t).blade, Bo = spelers.oranje.solve(t).blade; for (const q of [Bb, Bo]) P.push(V(q.x - .12, q.y, q.z), V(q.x + .12, q.y, q.z));
  P.push(V(clamp(s.p.x, -7.4, 7.4), Math.min(s.p.y, 2.9), s.p.z), ...(sc.extra || []), ...Object.values(sc.extra4 || {}).flatMap(e => { const [x, z] = e.feet.rootAt(t); return [V(x - .7, 0, z), V(x + .7, 0, z), V(x, 1.95, z)]; })); const xs = P.map(p => p.x), cx = (Math.min(...xs) + Math.max(...xs)) / 2, d = V(cx - smal * .2, 1.18, 0);
  return { p: d.clone().addScaledVector(dir, pas(d, dir, Y, 32, P, .95, .93, 4.6, 26)), d, up: Y, fov: 32 };
}
function zetCamera(t, s, dt) {
  const g = doelCamera(t, s); mist.near = hoog ? 300 : 22; mist.far = hoog ? 400 : 50; dik.visible = hoog && g.d.x === 0; const k = !C || dt < 0 ? 1 : 1 - Math.exp(-dt * 2.8); if (!C) C = { p: g.p.clone(), d: g.d.clone() }; C.p.lerp(g.p, k); C.d.lerp(g.d, k);
  cam.position.copy(C.p); cam.fov = g.fov || 32; cam.up.copy(g.up); const sm = sc.smash ? t - sc.smash : -1; if (sm > 0 && sm < .22 && !rustig) cam.position.y += Math.sin(sm * 90) * .03 * (1 - sm / .22); cam.lookAt(C.d); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
/* krijtring waar de shuttle neerkomt */
const plek = new THREE.Mesh(new THREE.RingGeometry(.2, .25, 48), new THREE.MeshBasicMaterial({ color: '#fff', transparent: true, depthWrite: false })); plek.rotation.x = -Math.PI / 2; plek.position.y = .02; plek.visible = false; plek.renderOrder = -3; scene.add(plek);
const vlak = Array.from({ length: 6 }, () => { const o = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, toneMapped: false })); o.rotation.x = -Math.PI / 2; o.visible = false; scene.add(o); return o; }); vlak.forEach((o, i) => { o.renderOrder = i - 10; });
const sh2 = maakShuttle(2); sh2.visible = false; scene.add(sh2);
/* rode cirkel om iets aan te wijzen */
const merk = new THREE.Group(); { const m = (c, r0, r1, z) => { const o = new THREE.Mesh(new THREE.RingGeometry(r0, r1, 56), new THREE.MeshBasicMaterial({ color: c, depthTest: false, transparent: true })); o.renderOrder = 9 + z; merk.add(o); }; m('#ffffff', .8, 1.08, 0); m('#e3262f', .86, 1.02, 1); } merk.visible = false; scene.add(merk);
/* maatjes voor dubbelspel, pas gemaakt als ze nodig zijn */
const extra = {}; function maatjes(wie) { if (wie.includes('coach') && !extra.coach) { const l = { rootAt: () => [0, 0], foot: () => ({ x: 0, z: 0, yaw: 0, y: 0, sw: 0 }) }, p = extra.coach = new Player(scene, { ...KL.blauw, skin: '#e9b792', sproeten: null, hair: '#3b3230', hairLicht: '#8d8078', wimper: '#241c1a', iris: '#5b7f5a', shirt: '#1f7a55', shirt2: '#12523a', broek: '#23262f', shoe: '#e8ebf2', zool: '#2b2f3a', veter: '#2b2f3a', num: ' ' }, 1, null, l); p.racket.visible = false; const h = p.hand.R.children[0]; h.geometry = p.los.geometry; }
  if (extra.b2 || !wie.some(w => w !== 'coach')) return; const { oranje: a, blauw: b } = KL, l = { rootAt: () => [0, 0], foot: () => ({ x: 0, z: 0, yaw: 0, y: 0, sw: 0 }) };
  extra.b2 = new Player(scene, { ...a, skin: '#f0c09c', blush: '#e88a76', lid: '#e5ab87', lip: '#b8574f', hair: '#c98a3c', hairLicht: '#f2cf84', wimper: '#5a3a1c', iris: '#4f9a6a', shirt: b.shirt, shirt2: b.shirt2, shoe: b.shoe, zool: '#ffffff', racket: '#8fb0ff', num: '12' }, 1, null, l);
  extra.o2 = new Player(scene, { ...b, skin: '#d9a075', blush: '#cf7258', lid: '#c98f66', lip: '#a4524a', sproeten: null, hair: '#17110e', hairLicht: '#3b2c24', wimper: '#0d0908', iris: '#5b3b20', shirt: a.shirt, shirt2: a.shirt2, shoe: a.shoe, racket: '#ffb45e', num: '9' }, -1, null, l); }
let spiegelAan = true, beurt = false, bord = '', opBord = null;
/* losse dop, een afgebroken stukje rok en hulplijnen */
const sh3 = maakShuttle(2); sh3.children.forEach(o => { if (o !== sh3.userData.dop) o.visible = false; }); sh3.visible = false; scene.add(sh3);
const stuk = new THREE.Group(); { const m = new THREE.MeshStandardMaterial({ color: '#ffffff', roughness: .4, side: THREE.DoubleSide, emissive: '#fff', emissiveIntensity: .15 }), b = (w, h, x, y) => { const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, .004), m); o.position.set(x, y, 0); stuk.add(o); }; for (const x of [-.018, 0, .018]) b(.005, .05, x, 0); for (const y of [-.018, -.004, .01, .023]) b(.04, .004, 0, y); } stuk.visible = false; stuk.scale.setScalar(1.7); scene.add(stuk);
const staven = Array.from({ length: 8 }, () => { const o = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 10), new THREE.MeshBasicMaterial({ color: '#fff', toneMapped: false })); o.visible = false; scene.add(o); return o; });
function staafjes(L) { staven.forEach((o, i) => { const l = L && L[i]; o.visible = !!l; if (!l) return; const a = V(l[0], l[1], l[2]), b = V(l[3], l[4], l[5]), d = b.clone().sub(a), n = d.length(); o.position.copy(a).add(b).multiplyScalar(.5); o.quaternion.setFromUnitVectors(V(0, 1, 0), d.normalize()); o.scale.set(l[7] || .014, n, l[7] || .014); o.material.color.set(l[6] || '#e3262f'); }); }
let deelNu = -1;
function teken(t, dt) {
  if (sc.deel) { const n = sc.deel(t); if (n !== deelNu) { deelNu = n; C = null; for (const w of ['blauw', 'oranje']) Object.assign(spelers[w], { tp: null, hy: null }); } }
  zon.position.set(...(sc.zon || [-4, 9, 6.5])); const s = sc.shuttle(t), vb = sc.verberg || ''; if (sc.stand) { const w = sc.stand(t), k = w.join() + (sc.namenBord || ''); if (k !== bord) { bord = k; hal.score(w[0], w[1], sc.namenBord, w[2]); if (dt > 0 && opBord) opBord(); } }
  spelers.blauw.root.visible = !vb.includes('b'); spelers.oranje.root.visible = !vb.includes('o'); hal.dak.visible = !sc.geenDak && !hoog; hal.buur.visible = !!sc.buur; hal.voor.forEach(o => { o.visible = !sc.buur; }); sh.visible = s.zicht !== false; sh.scale.setScalar(hoog ? 1.9 : sc.groot || 1); sh.position.copy(s.p); sh.quaternion.setFromUnitVectors(V(0, -1, 0), s.dir); sh.position.addScaledVector(s.dir, -.02);
  const kb = sc.kijkB && sc.kijkB(t), ko = sc.kijkO && sc.kijkO(t), Jb = spelers.blauw.apply(t, kb || s.p, dt), Jo = spelers.oranje.apply(t, ko || s.p, dt); contact(Jb, 1, 0); contact(Jo, -1, 3); for (let i = 0; i < 3; i++) { if (vb.includes('b')) vlekken[i].material.opacity = 0; if (vb.includes('o')) vlekken[i + 3].material.opacity = 0; }
  for (const w in extra) { const p = extra[w], d = sc.extra4 && sc.extra4[w]; p.root.visible = !!d; if (d) p.apply(t, d.kijk && d.kijk(t) || s.p, dt); }
  /* spelers die ergens heen lopen (van helft wisselen, de trainer): de hele speler wordt gedraaid en verplaatst */
  for (const [w, p] of [...Object.entries(spelers), ...Object.entries(extra)]) { const f = sc.loop && sc.loop[w]; if (!f) { if (sc.loop) { p.root.position.set(0, 0, 0); p.root.rotation.y = 0; } if (w === 'coach') p.root.scale.setScalar(1.2); continue; } const [x, z, a] = f(t), g = w === 'coach' ? 1.2 : 1, i0 = w === 'blauw' ? 0 : w === 'oranje' ? 3 : -1; p.root.scale.setScalar(g); p.root.rotation.y = a; p.root.position.set(x, 0, z); if (i0 >= 0) for (let i = i0; i < i0 + 3; i++) { const v = vlekken[i].position, X = v.x, Z = v.z; v.x = x + X * Math.cos(a) + Z * Math.sin(a); v.z = z - X * Math.sin(a) + Z * Math.cos(a); vlekken[i].rotation.y += a; } }
  staafjes(typeof sc.staven === 'function' ? sc.staven(t) : sc.staven);
  if (s.rol) sh.rotateY(s.rol); if (s.plet) sh.scale.multiply(s.plet);
  const dl = sc.dopLos && sc.dopLos(t); sh3.visible = !!dl; if (sc.dopLos) sh.userData.dop.visible = !dl; if (dl) { sh3.position.copy(dl.p); sh3.scale.copy(sh.scale); sh3.quaternion.setFromUnitVectors(V(0, -1, 0), dl.dir); } const sk = sc.stuk && sc.stuk(t); stuk.visible = !!sk; if (sk) { stuk.position.copy(sk.p); stuk.rotation.set(sk.a, sk.a * .7, sk.a * 1.3); }
  sh2.visible = !!sc.shuttle2; sh2.scale.setScalar(hoog ? 1.9 : 1.45); if (sc.shuttle2) { const q = sc.shuttle2(t); sh2.position.copy(q.p); sh2.quaternion.setFromUnitVectors(V(0, -1, 0), q.dir); if (q.rol) sh2.rotateY(q.rol); }
  hal.schud(sc.net && t > sc.net.t && t < sc.net.t + 1.6 ? .11 * Math.exp(-(t - sc.net.t) * 3) : 0, t, sc.net ? sc.net.z : 0);
  const vk = typeof sc.vlakken === 'function' ? sc.vlakken(t) : sc.vlakken; vlak.forEach((o, i) => { const v = vk && vk[i]; o.visible = !!v; if (v) { o.position.set((v[0] + v[1]) / 2, .013, (v[2] + v[3]) / 2); o.scale.set(v[1] - v[0], v[3] - v[2], 1); o.material.color.set(v[4] || '#ffd34d'); o.material.opacity = (v[5] || .55) * (.86 + .14 * Math.sin(t * 3.4)); } });
  if (sc.haak) sc.haak(t, { sh, spelers, dt });
  const sv = vlekken[6]; sv.position.x = s.p.x; sv.position.z = s.p.z; sv.scale.set(.2, .2, 1); sv.material.opacity = s.zicht !== false ? .75 * clamp(1 - s.p.y / 1.6, 0, 1) : 0;
  zetCamera(t, s, dt); hal.wandB.visible = cam.position.x > -9.6;
  { const g = Math.max(sh.scale.x, 1) * .18 / (cam.position.distanceTo(sh.position) * 2 * Math.tan(cam.fov * Math.PI / 360)); sh.userData.lod(g > .085); }
  const f = s.f, P = sg.attributes.position, Q = sg.attributes.color; spoor.visible = !!f;
  if (f) { const len = f.snel ? .2 : .26; for (let i = 0; i < SN; i++) { const u = i / (SN - 1), q = sc.pos(f, Math.max(f.t0, t - len * (1 - u))), q2 = sc.pos(f, Math.max(f.t0, t - len * (1 - u) - .01)), side = q.clone().sub(q2).cross(cam.position.clone().sub(q)); side.lengthSq() > 1e-12 ? side.setLength((f.snel ? .055 : .034) * (hoog ? 2.2 : 1) * u) : side.set(0, 0, 0); P.setXYZ(i * 2, q.x + side.x, q.y + side.y, q.z + side.z); P.setXYZ(i * 2 + 1, q.x - side.x, q.y - side.y, q.z - side.z); const a = u * u * (f.snel ? .85 : .55); Q.setXYZW(i * 2, 1, 1, 1, a); Q.setXYZW(i * 2 + 1, 1, 1, 1, a); } P.needsUpdate = Q.needsUpdate = true; }
  const h = sc.raak.find(r => t >= r.t && t < r.t + .2); tik.visible = !!h; if (h) { const u = (t - h.t) / .2; tik.position.copy(h.p); tik.scale.setScalar(.06 + u * (h.t === sc.smash ? .42 : .24)); tik.material.opacity = (1 - u) * .9; tik.quaternion.copy(cam.quaternion); }
  const mk = (sc.merk || []).find(m => t >= m.t0 && t < m.t1); merk.visible = !!mk; if (mk) { const q = typeof mk.p === 'function' ? mk.p(t) : mk.p, u = smooth((t - mk.t0) * 5); merk.position.copy(q); merk.quaternion.copy(cam.quaternion); merk.scale.setScalar((mk.r || .3) * (hoog ? 1.7 : 1) * (1.5 - u * .5) * (1 + Math.sin(t * 7) * .04)); }
  const l = sc.land && t - sc.land.t; plek.visible = !!sc.land && l > .12; if (plek.visible) { plek.position.x = sc.land.p.x; plek.position.z = sc.land.p.z; const u = smooth(l * 2.2); plek.scale.setScalar(.5 + u * .75 + Math.sin(l * 4) * .05); plek.material.opacity = u * .95; }
  SP.u.spA.value = spiegelAan ? 1 : 0; SP.u.spA.value = spiegelAan && !hoog ? 1 : 0; if (spiegelAan && !hoog && (dt <= 0 || (beurt = !beurt))) weerspiegel(); R.render(scene, cam);
}
function kies(def, t) { sc = def; deelNu = -1; if (def.extra4) { maatjes(Object.keys(def.extra4)); for (const w in def.extra4) Object.assign(extra[w], def.extra4[w], { tp: null, hy: null, doe: def.doe && def.doe[w] }); } for (const w in extra) { extra[w].root.rotation.set(0, 0, 0); extra[w].root.position.set(0, 0, 0); } for (const w of ['blauw', 'oranje']) { const p = spelers[w]; p.doe = def.doe && def.doe[w]; p.schuif = 0; p.root.rotation.set(0, 0, 0); p.root.position.set(0, 0, 0); p.root.scale.setScalar(1); } sh.userData.dop.visible = true; sh.userData.dans(0); sh.renderOrder = 0; Object.assign(spelers.blauw, { pose: def.poseB, feet: def.voetB, tp: null, hy: null }); Object.assign(spelers.oranje, { pose: def.poseO, feet: def.voetO, tp: null, hy: null }); C = null; teken(t || 0, -1); }
let W = 0, HH = 0; function maat() { const r = beeld.getBoundingClientRect(); if (r.width < 2 || r.height < 2 || (r.width === W && r.height === HH)) return false; W = r.width; HH = r.height; if (fotoPr) { R.setPixelRatio(fotoPr); fotoPr = 0; } R.setSize(W, HH, false); cam.aspect = W / HH; const f = 380 / Math.sqrt(W * HH); SP.rt.setSize(Math.round(W * f), Math.round(HH * f)); C = null; return true; }
/* plaatje van een scène voor de antwoordkaarten */
/* staat er echt iets op het doek? Direct na het tekenen negen puntjes teruglezen: alles zwart = leeg, ook als de telefoon zegt dat het werkt */
function leeg() { try { const g = R.getContext(), b = new Uint8Array(4), w = g.drawingBufferWidth, h = g.drawingBufferHeight; g.bindFramebuffer(g.FRAMEBUFFER, null); for (let i = 1; i < 4; i++) for (let j = 1; j < 4; j++) { b.fill(0); g.readPixels(Math.floor(w * i / 4), Math.floor(h * j / 4), 1, 1, g.RGBA, g.UNSIGNED_BYTE, b); if (b[0] + b[1] + b[2] > 6) return false; } return true; } catch (e) { return true; } }
/* is het beeld weg? Dan een nieuwe tekenaar maken; zaal, spelers en scène blijven gelijk. Geeft true als er weer beeld is */
function herstel(nu, dwing) {
  if (dwing) kwijt = nu; else if (!R.getContext().isContextLost()) { kwijt = 0; return false; } if (!kwijt) { kwijt = nu + 250; return false; } if (nu < kwijt) return false;
  kwijt = nu + 1500; let n; try { n = maakR(); if (n.getContext().isContextLost()) throw 0; } catch (e) { return false; }
  const oud = R, pr = fotoPr || oud.getPixelRatio(); R = n; fotoPr = 0; R.setPixelRatio(pr); oud.domElement.replaceWith(R.domElement); try { oud.dispose(); } catch (e) { } try { oud.forceContextLoss(); } catch (e) { } scene.environment = omgeving(R); W = HH = 0; kwijt = 0; maat(); return true;
}
let fotoPr = 0;
function foto(def, t, b, h) { const hg = hoog; hoog = false; if (!fotoPr) { fotoPr = R.getPixelRatio(); R.setPixelRatio(1); R.setSize(b, h, false); W = HH = 0; } cam.aspect = b / h; kies(def, t); for (let i = 0; i < 3; i++) teken(t, -1); const u = R.domElement.toDataURL('image/jpeg', .9); hoog = hg; return R.getContext().isContextLost() ? '' : u; }
/* plek van een punt in de zaal op het scherm */
const opScherm = p => { const q = p.clone().project(cam); return { x: (q.x * .5 + .5) * W, y: (-q.y * .5 + .5) * HH, zicht: q.z < 1 && Math.abs(q.x) < 1 && Math.abs(q.y) < 1 }; };
/* waar op de vloer wijst een tik (pixels binnen het beeld)? */
const straal = new THREE.Raycaster(), grond = new THREE.Plane(V(0, 1, 0), 0); const opVloer = (x, y) => { straal.setFromCamera(new THREE.Vector2(x / W * 2 - 1, 1 - y / HH * 2), cam); return straal.ray.intersectPlane(grond, V(0, 0, 0)); };
return { get R() { return R; }, zetTegen, punt: V, herstel, leeg, opVloer, spelers, boven: v => { hoog = v; C = null; }, teken, kies, maat, foto, opScherm, score: (a, b) => { bord = ''; hal.score(a, b); }, spiegel: v => { spiegelAan = v; }, dpr, zetBord: f => { opBord = f; }, hoofd: w => (spelers[w] || extra[w]).head.g.getWorldPosition(V(0, 0, 0)), warm: () => R.compileAsync(scene, cam).catch(() => { }) };
}

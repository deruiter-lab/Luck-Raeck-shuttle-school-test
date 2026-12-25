/* Sporthal, shuttle, camera en bediening */
import * as THREE from 'three';
import { maakRally, DUUR, HIT, LAND } from './rally.js';
import { clamp, smooth, maakShuttle } from './uiterlijk.js';
import { maakHal, omgeving } from './hal.js';
const $ = i => document.getElementById(i), V = (x, y, z) => new THREE.Vector3(x, y, z), beeld = $('beeld');
await Promise.race([document.fonts.load('40px "Lilita One"'), new Promise(r => setTimeout(r, 1500))]).catch(() => { });
const logo = await new Promise(ok => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => ok(null); i.src = 'logo.png'; });

const R = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
R.shadowMap.enabled = true; R.shadowMap.type = THREE.PCFShadowMap; R.toneMapping = THREE.NeutralToneMapping; R.toneMappingExposure = 1.0;
let dpr = Math.min(devicePixelRatio || 1, 2); R.setPixelRatio(dpr); beeld.prepend(R.domElement);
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

const rally = maakRally(scene, {
  /* Blauw is Mik, net als in de app: lang, kaal, zwarte kniebrace en een vogeltje om zijn hoofd */
  blauw: { schaal: 1.1, hoofd: .92, brace: 1, vogel: 1, skin: '#eab68e', blush: '#de8068', lid: '#dfa77d', lip: '#b0584c', hair: '#5a3a28', hairLicht: '#8a5c3c', wimper: '#3a2113', iris: '#3b8fd9', shirt: '#2b3bd8', shirt2: '#1a2391', broek: '#15184f', shoe: '#2f55f0', zool: '#f0a050', veter: '#ffffff', racket: '#2f55f0', grip: '#f4f5fa', num: '7', style: 'kaal', logo },
  oranje: { skin: '#a96b43', blush: '#a8452f', lid: '#95592f', lip: '#8a3a33', hair: '#24140e', hairLicht: '#5d3622', wimper: '#140a07', wimpers: 1, iris: '#7a4a22', shirt: '#f07f1a', shirt2: '#c4560a', broek: '#15184f', band: '#ffffff', shoe: '#f58a24', zool: '#ffffff', veter: '#ffffff', racket: '#f07f1a', grip: '#22245e', num: '21', style: 'pony', logo }
});

/* ---------- camera ---------- */
const cam = new THREE.PerspectiveCamera(34, 1, .1, 80); let stand = 'zij', draai = 0, C = null;
const meetCam = new THREE.PerspectiveCamera();
/* schuif de camera zo ver naar achteren dat alle punten in beeld passen */
function pas(d, dir, up, fov, punten, mx, my, min, max) {
  meetCam.fov = fov; meetCam.aspect = cam.aspect; meetCam.updateProjectionMatrix(); meetCam.up.copy(up);
  for (let D = min; D < max; D += .2) { meetCam.position.copy(d).addScaledVector(dir, D); meetCam.lookAt(d); meetCam.updateMatrixWorld(); if (punten.every(p => { const q = p.clone().project(meetCam); return Math.abs(q.x) < mx && Math.abs(q.y) < my && q.z < 1; })) return D; }
  return max;
}
function doelCamera(t, s) {
  const asp = cam.aspect, b = rally.blauw.feet.rootAt(t), o = rally.oranje.feet.rootAt(t), smal = clamp((1.5 - asp) / .8, 0, 1), Y = V(0, 1, 0);
  if (stand === 'top') { const st = asp < 1, up = st ? V(1, 0, 0) : V(0, 0, -1), dir = V(0, 1, 0), D = pas(V(0, 0, 0), dir, up, 34, [V(-6.9, 0, -3.3), V(6.9, 0, 3.3), V(-6.9, 0, 3.3), V(6.9, 0, -3.3)], .97, .97, 9, 40); return { p: V(0, D, 0), d: V(0, 0, 0), up }; }
  if (stand === 'mee') return { p: V(b[0] - 3.9 - smal * .9, 2.65 + smal * .25, 2.35), d: V(b[0] + 3.3, 1.25, -.15), up: Y, fov: 40 + smal * 8 };
  /* opzij: beide spelers in beeld; op een staande telefoon iets schuin, zodat ze groter zijn */
  const h = -smal * .75, dir = V(Math.sin(h), .2, Math.cos(h)).normalize(), P = []; for (const [x, z, h] of [[...b, 2.3], [...o, 1.9]]) P.push(V(x - .75, 0, z), V(x + .75, 0, z), V(x - .6, h, z), V(x + .6, h, z)); const Bb = rally.blauw.solve(t).blade, Bo = rally.oranje.solve(t).blade; for (const q of [Bb, Bo]) P.push(V(q.x - .12, q.y, q.z), V(q.x + .12, q.y, q.z)); P.push(V(clamp(s.p.x, -5.2, 5.2), Math.min(s.p.y, 3.3), s.p.z));
  const d = V((b[0] + o[0]) / 2 * (1 - smal * .25) - smal * .7, 1.5, 0); return { p: d.clone().addScaledVector(dir, pas(d, dir, Y, 34, P, .97, .9, 5, 17)), d, up: Y };
}
function zetCamera(t, s, dt) {
  const g = doelCamera(t, s), k = !C || dt < 0 ? 1 : 1 - Math.exp(-dt * 3.2);
  if (!C || C.stand !== stand) C = { stand, p: g.p.clone(), d: g.d.clone() }; C.p.lerp(g.p, k); C.d.lerp(g.d, k);
  const off = C.p.clone().sub(C.d); if (stand !== 'top') off.applyAxisAngle(V(0, 1, 0), draai); cam.position.copy(C.d).add(off);
  cam.fov = g.fov || 34; cam.up.copy(g.up);
  const sm = t - HIT.smash; if (sm > 0 && sm < .22 && !rustig) cam.position.y += Math.sin(sm * 90) * .03 * (1 - sm / .22);
  cam.lookAt(C.d); cam.updateProjectionMatrix();
}

/* ---------- beeld op tijd t ---------- */
const TEKST = [[0, 'Service', 'onderhands en hoog'], [HIT.clear - .45, 'Clear', 'hoog en ver naar achteren'], [HIT.smash - .4, 'Smash', 'hard naar beneden'], [HIT.blok - .02, 'Verdedigen', 'kort terug over het net'], [HIT.netdrop - .35, 'Netdrop', 'net over het net'], [LAND, 'Punt voor Mik!', '']];
const slagen = [['serve', 'serve'], ['clear', 'clear'], ['smash', 'smash'], ['blok', 'blok'], ['netdrop', 'netdrop']]; let laatst = -1, stand0 = -1, beurt = false;
function toon(t, dt) {
  hal.dak.visible = stand !== 'top';
  const s = rally.shuttle(t); sh.visible = s.zicht; sh.position.copy(s.p); sh.quaternion.setFromUnitVectors(V(0, -1, 0), s.dir); sh.position.addScaledVector(s.dir, -.02);
  const Jb = rally.blauw.apply(t, s.ligt && t > LAND + .3 ? V(3, 1.4, 6) : s.p, dt), Jo = rally.oranje.apply(t, s.p, dt); contact(Jb, 1, 0); contact(Jo, -1, 3); const sv = vlekken[6]; sv.position.x = s.p.x; sv.position.z = s.p.z; sv.scale.set(.2, .2, 1); sv.material.opacity = s.zicht ? .75 * clamp(1 - s.p.y / 1.6, 0, 1) : 0; const na = t > LAND + .5 ? 1 : 0; if (na !== stand0) { stand0 = na; hal.score(5 + na, 5); }
  zetCamera(t, s, dt);
  const f = s.f, P = sg.attributes.position, Q = sg.attributes.color; spoor.visible = !!f;
  if (f) { const len = f.snel ? .2 : .26; for (let i = 0; i < SN; i++) { const u = i / (SN - 1), q = rally.pos(f, Math.max(f.t0, t - len * (1 - u))), q2 = rally.pos(f, Math.max(f.t0, t - len * (1 - u) - .01)), tg = q.clone().sub(q2), side = tg.cross(cam.position.clone().sub(q)); side.lengthSq() > 1e-12 ? side.setLength((f.snel ? .05 : .03) * u) : side.set(0, 0, 0); P.setXYZ(i * 2, q.x + side.x, q.y + side.y, q.z + side.z); P.setXYZ(i * 2 + 1, q.x - side.x, q.y - side.y, q.z - side.z); const a = u * u * (f.snel ? .85 : .5); Q.setXYZW(i * 2, 1, 1, 1, a); Q.setXYZW(i * 2 + 1, 1, 1, 1, a); } P.needsUpdate = Q.needsUpdate = true; }
  const h = slagen.find(([k]) => t >= HIT[k] && t < HIT[k] + .2); tik.visible = !!h; if (h) { const u = (t - HIT[h[0]]) / .2; tik.position.copy(rally.raak[h[1]]); tik.scale.setScalar(.06 + u * (h[0] === 'smash' ? .42 : .24)); tik.material.opacity = (1 - u) * .9; tik.quaternion.copy(cam.quaternion); }
  let i = TEKST.length - 1; while (t < TEKST[i][0]) i--; if (i !== laatst) { laatst = i; $('slag').firstChild.textContent = TEKST[i][1]; $('slag').lastChild.textContent = TEKST[i][2]; }
  SP.u.spA.value = SP.aan ? 1 : 0; if (SP.aan && (dt <= 0 || (beurt = !beurt))) weerspiegel(); R.render(scene, cam);   // spiegeling elk tweede beeld
}
function maat() { const r = beeld.getBoundingClientRect(); if (!r.width || !r.height) return; R.setSize(r.width, r.height, false); cam.aspect = r.width / r.height; const f = 380 / Math.sqrt(r.width * r.height); SP.rt.setSize(Math.round(r.width * f), Math.round(r.height * f)); C = null; if (!loopt || oudAan) toon(t, -1); }

/* ---------- afspelen en bediening ---------- */
const rustig = matchMedia('(prefers-reduced-motion: reduce)').matches; let t = rustig ? HIT.smash : .3, loopt = false, traag = false, oudAan = false, vorig = 0, meet = [], verlaagd = 0;
new ResizeObserver(maat).observe(beeld);
const knop = () => { $('speel').textContent = loopt ? 'Pauze' : 'Afspelen'; };
const begin = () => { $('start').hidden = true; };
$('speel').onclick = () => { loopt = !loopt; begin(); knop(); }; $('start').onclick = () => { loopt = true; begin(); knop(); }; 
$('traag').onclick = e => { traag = !traag; e.target.setAttribute('aria-pressed', traag); };
$('tijd').oninput = e => { begin(); t = e.target.value / 1000 * DUUR; loopt = false; knop(); toon(t, -1); };
$('cams').onclick = e => { const c = e.target.dataset.c; if (!c) return; stand = c; draai = 0; for (const b of $('cams').children) b.setAttribute('aria-pressed', b === e.target); toon(t, -1); };
let sleep = null; beeld.onpointerdown = e => { sleep = [e.clientX, draai]; }; addEventListener('pointermove', e => { if (sleep) { draai = clamp(sleep[1] - (e.clientX - sleep[0]) * .008, -1.1, 1.1); if (!loopt) toon(t, 0); } }); for (const n of ['pointerup', 'pointercancel']) addEventListener(n, () => { sleep = null; });
/* huidige animatie: dezelfde rally met de code uit de app */
let herhaal; function speelOud() { clearTimeout(herhaal); $('oud').innerHTML = OUD.scene({ pl: { a: OUD.B(75), b: OUD.O(265) }, shots: [{ who: 'a', st: 'serve' }, { who: 'b', st: 'clear' }, { who: 'a', st: 'smash' }, { who: 'b', st: 'lob', dur: 1000 }, { who: 'a', st: 'net' }, { land: 215 }], seed: 'demo' }, 'Huidige animatie: rally van opzij'); OUD.anim($('oud').firstElementChild, () => { if (!rustig) herhaal = setTimeout(() => oudAan && speelOud(), 1200); }); }
function kies(o) { oudAan = o; $('oud').hidden = !o; $('slag').hidden = o; if (o) begin(); $('k-nu').setAttribute('aria-pressed', o); $('k-nieuw').setAttribute('aria-pressed', !o); for (const b of document.querySelectorAll('footer button,#tijd')) { b.disabled = o; b.style.opacity = o ? .4 : ''; } if (o) { speelOud(); $('fps').textContent = 'Zo beweegt de rally nu in de app (versie 1.034).'; } else { clearTimeout(herhaal); vorig = 0; meet = []; $('fps').textContent = 'Veeg over het beeld om de camera te draaien.'; } }
$('k-nu').onclick = () => kies(true); $('k-nieuw').onclick = () => kies(false);
window.PROEF = { R, meetBeeld, SP, scene, zetCamera, close(x, wie, ax, ay, az, f) { loopt = false; t = x; toon(x, -1); const h = rally[wie].head.g.getWorldPosition(V(0, 0, 0)), m = V(h.x, h.y - f * .5, h.z); cam.position.set(m.x + ax, m.y + ay, m.z + az); cam.up.set(0, 1, 0); cam.fov = 30; cam.lookAt(m); cam.updateProjectionMatrix(); if (SP.aan) weerspiegel(); R.render(scene, cam); }, toon, zet(x, c) { loopt = false; if (c) stand = c; t = x; C = null; toon(x, -1); }, rally, stop() { loopt = false; } };
zetCamera(t, rally.shuttle(t), -1); await R.compileAsync(scene, cam).catch(() => { }); knop(); toon(t, -1); $('meld').textContent = ''; $('start').hidden = false;
/* meet pas na het opstarten, neemt het middelste beeld van twee seconden (haperingen tellen niet mee) en verlaagt pas na twee trage metingen */
/* echte tekentijd: teken vijf beelden en wacht tot de videochip klaar is; zo zie je of het toestel te traag is of alleen begrensd wordt */
const px = new Uint8Array(4); function tekentijd() { const g = R.getContext(), n = performance.now(); for (let i = 0; i < 5; i++) { toon(t, 0); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); } return (performance.now() - n) / 5; }
let getikt = false, werk = 0; addEventListener('pointerdown', () => { if (!getikt) { getikt = true; meet = []; wacht = 30; } }, true);
let traagN = 0, wacht = 90, fps0 = 0, klaar = false;
const TRAP = [
  () => { SP.aan = true; R.setPixelRatio(dpr); },
  () => { SP.aan = false; },
  () => { R.setPixelRatio(Math.min(dpr, 1.4)); maat(); },
  () => { R.setPixelRatio(1); maat(); }];
function meetBeeld(echt) {
  if (!(echt > 0) || echt > .25) { meet = []; wacht = Math.max(wacht, 20); return; } if (wacht > 0) { wacht--; return; }
  meet.push(echt); if (meet.length < 120) return; const m = meet.slice().sort((a, b) => a - b)[60], fps = Math.round(1 / m); meet = [];
  if (fps < 48) { werk = tekentijd(); wacht = Math.max(wacht, 10); if (werk < 14) { traagN = 0; $('fps').textContent = `${fps} beelden per seconde, vol detail. Tekenen kost ${werk.toFixed(0)} ms: je toestel kan 60 aan, maar het systeem houdt het op . ${getikt ? 'Staat de energiebesparingsmodus aan?' : 'Tik één keer op het beeld.'}`; if (verlaagd) { verlaagd = 0; TRAP[0](); maat(); } return; } }
  if (fps < 48 && !klaar) {
    if (verlaagd && fps < fps0 * 1.12) { klaar = true; verlaagd--; TRAP.slice(0, verlaagd + 1).forEach(f => f()); maat(); wacht = 60; }   // deze stap hielp niet (toestel begrenst zelf, bijvoorbeeld energiebesparing): die stap terugdraaien
    else if (++traagN >= 2 && verlaagd < 3) { traagN = 0; fps0 = fps; TRAP[++verlaagd](); wacht = 60; }
  } else traagN = 0;
  $('fps').textContent = `Op dit toestel: ${fps} beelden per seconde, ${verlaagd ? `detail ${verlaagd} stap${verlaagd > 1 ? 'pen' : ''} verlaagd` : 'vol detail'}. Veeg om de camera te draaien.`;
}
(function lus(nu) {
  requestAnimationFrame(lus); if (oudAan) return; const echt = vorig ? (nu - vorig) / 1000 : 0; vorig = nu; if (!loopt) { meet = []; wacht = 20; return; }
  const dt = Math.min(echt, .05) * (traag ? .25 : 1); t += dt; if (t >= DUUR) t -= DUUR;
  toon(t, dt); $('tijd').value = t / DUUR * 1000;
  meetBeeld(echt);
})(0);

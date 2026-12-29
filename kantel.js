/* "Draai je telefoon": Lucy houdt een telefoon vast en kantelt hem van liggend naar rechtop en weer terug */
import * as THREE from 'three';
import { clamp, smooth, stof, mesh, canvas, kleurTex, maakHand } from './uiterlijk.js';
const PI = Math.PI, RONDE = 3.9, mix = (a, b, k) => a + (b - a) * k;
/* 0 = liggend, 1 = rechtop, met een klein beetje doorveren bij het rechtop zetten */
const recht = t => { const u = t % RONDE; if (u < .75) return 0; if (u < 1.5) { const k = (u - .75) / .75; return smooth(k) + .07 * Math.sin(k * PI) * k * k; } if (u < 3.1) return 1; return 1 - smooth((u - 3.1) / .8); };
/* houding van het hele lijf: liggend kijkt ze scheef mee, rechtop straalt ze */
export const kantelstand = (basis, t, rustig) => { const k = rustig ? 1 : recht(t), q = clamp(k, 0, 1); return { ...basis, k, l: [mix(.4, .4, q), mix(.0, -.1, q), mix(.13, .2, q)], kan: mix(-.09, .035, q), draai: mix(-.1, -.02, q), open: mix(.12, .75, q), lach: mix(.7, 1, q), br: mix(.05, .035, q), brs: mix(.1, 0, q) }; };
/* telefoon met hand als één geheel: +x = naar de kijker, +y = bovenkant van de telefoon; oorsprong = pols */
export function maakTelefoon(M) {
  const g = new THREE.Group(); g.add(new THREE.Mesh(maakHand({ skin: '#f4c39d', blush: '#e98d74' }, 1.75, 'telefoon'), M.huid)); g.children[0].castShadow = g.children[0].receiveShadow = true;
  const f = new THREE.Group(); f.position.set(.0285, .215, 0); f.rotation.y = PI / 2; g.add(f); /* hierbinnen: x = rechts, y = boven, z = naar de kijker */
  const W = .196, H = .392, D = .012, vorm = (w, h, r) => { const s = new THREE.Shape(), x = w / 2, y = h / 2; s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, -y + r, r, -PI / 2, 0); s.lineTo(x, y - r); s.absarc(x - r, y - r, r, 0, PI / 2); s.lineTo(-x + r, y); s.absarc(-x + r, y - r, r, PI / 2, PI); s.lineTo(-x, -y + r); s.absarc(-x + r, -y + r, r, PI, PI * 1.5); return s; };
  const kast = new THREE.ExtrudeGeometry(vorm(W - .01, H - .01, .03), { depth: D, bevelEnabled: true, bevelSize: .005, bevelThickness: .005, bevelSegments: 4, curveSegments: 10 }); kast.translate(0, 0, -D / 2); mesh(f, kast, stof({ color: '#ffffff', roughness: .35 }, .2));
  const vlak = (w, h, r, z, m) => { const q = new THREE.ShapeGeometry(vorm(w, h, r), 10), p = q.attributes.position, u = q.attributes.uv; for (let i = 0; i < p.count; i++) u.setXY(i, p.getX(i) / w + .5, p.getY(i) / h + .5); const e = mesh(f, q, m); e.position.z = z; e.castShadow = false; return e; };
  vlak(W - .014, H - .014, .026, D / 2 + .0056, stof({ color: '#12143a', roughness: .3 }, .1));
  /* het scherm: een klein hoofdscherm van de app, zodat je ziet wat boven is */
  const beeld = kleurTex(canvas(352, 744, (x, w, h) => { const v = (k, a, b, c, d, r) => { x.fillStyle = k; x.beginPath(); x.roundRect(a, b, c, d, r); x.fill(); }; v('#5a70f5', 0, 0, w, h, 0); v('#2536c4', 0, 0, w, 150, 0); v('#5a70f5', 24, 92, 144, 70, 22); v('#1a2595', 184, 100, 144, 50, 18); v('#fff', 24, 34, 150, 28, 14);
    x.save(); x.translate(w / 2, 300); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(-34, 62); x.lineTo(-84, -82); for (let i = 0; i < 4; i++) x.quadraticCurveTo(-63 + i * 42, -118, -42 + i * 42, -82); x.lineTo(34, 62); x.closePath(); x.fill(); x.fillStyle = '#f58220'; x.fillRect(-37, 60, 74, 18); x.fillStyle = '#fff'; x.beginPath(); x.arc(0, 80, 36, 0, PI); x.fill(); x.restore();
    v('#f58220', 34, 452, w - 68, 96, 30); x.fillStyle = '#fff'; x.beginPath(); x.moveTo(w / 2 - 20, 474); x.lineTo(w / 2 + 26, 500); x.lineTo(w / 2 - 20, 526); x.fill(); for (let i = 0; i < 3; i++) v('#fff', 24 + i * 106, 584, 92, 116, 18); }));
  vlak(W - .03, H - .03, .02, D / 2 + .0064, new THREE.MeshBasicMaterial({ map: beeld, toneMapped: false }));
  g.scale.setScalar(1.15); return g;
}
export const hoek = k => (1 - k) * PI * .5;

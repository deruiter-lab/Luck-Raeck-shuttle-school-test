/* Het hintlampje in 3D, met hetzelfde materiaal als Lucy. Boven Lucy staat dit echte model; lampje.js bevat er een foto van voor de knop en de tekstballon.
   Iets veranderd? Maak die foto dan opnieuw met maaklamp.js (tools/shuttle-school-2.0-tests). De voorkant wijst naar +x. */
import * as THREE from 'three';
import { mesh, bol, stof, V } from './uiterlijk.js';
export function maakLamp(ouder) {
  const g = new THREE.Group(); ouder.add(g); const glas = stof({ color: '#ffcf24', emissive: '#ffa800', emissiveIntensity: .3, roughness: .16, envMapIntensity: 1.5 }, .3, .1), blauw = stof({ color: '#2b3bd8', roughness: .45 }, .15), wit = stof({ color: '#fffdf8', roughness: .38 }, .14), oranje = stof({ color: '#f07f1a', emissive: '#f07f1a', emissiveIntensity: .25, roughness: .4 }, .2), glans = new THREE.MeshBasicMaterial({ color: '#fff' });
  /* bol met een korte, dikke hals */
  const pr = [[0, .262], [.075, .25], [.143, .208], [.183, .14], [.188, .066], [.16, -.004], [.118, -.058], [.096, -.1], [.094, -.122]].map(q => new THREE.Vector2(Math.max(1e-4, q[0]), q[1])); mesh(g, new THREE.LatheGeometry(new THREE.SplineCurve(pr.reverse()).getPoints(40), 48), glas);
  /* voet: witte draad met een blauwe rand, net als de dop van Lucy */
  mesh(g, new THREE.TorusGeometry(.094, .024, 14, 40), blauw, [0, -.124, 0], null, [PI2, 0, 0]);
  [[.084, -.164], [.077, -.204]].forEach(([r, y]) => mesh(g, new THREE.TorusGeometry(r - .02, .026, 14, 40), wit, [0, y, 0], null, [PI2 + .06, 0, 0])); mesh(g, new THREE.CylinderGeometry(.066, .058, .1, 28), wit, [0, -.18, 0]); mesh(g, bol, blauw, [0, -.232, 0], [.044, .026, .044]);
  /* glansplekjes zoals in de ogen van Lucy */
  const plek = (a, h, r) => { const s = Math.cos(h) * r; return V(Math.cos(a) * s, .09 + Math.sin(h) * r, Math.sin(a) * s); }, boog = []; for (let i = 0; i <= 10; i++) boog.push(plek(.78 - i * .035, .1 + i * .075, .181)); mesh(g, new THREE.TubeGeometry(new THREE.CatmullRomCurve3(boog), 24, .0135, 10), glans); for (const e of [boog[0], boog[10]]) mesh(g, bol, glans, e.toArray(), [.0135, .0135, .0135]); mesh(g, bol, glans, plek(.8, -.12, .181).toArray(), [.014, .014, .014]);
  for (let i = 0; i < 5; i++) { const a = (i / 4 - .5) * 2.7; mesh(g, new THREE.CapsuleGeometry(.021, .052, 6, 14), oranje, [0, .085 + Math.cos(a) * .282, Math.sin(a) * .282], null, [a, 0, 0]); }
  g.traverse(o => { if (o.isMesh) o.castShadow = o.receiveShadow = false; }); return g;
}
const PI2 = Math.PI / 2;

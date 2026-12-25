/* Losse scène uit Shuttle-school 2.0: de rally uit "Het doel van badminton", met Mik als speler */
import { maakPodium } from './podium.js';
import { maakRally, HIT, LAND, DUUR } from './rally.js';
import { V } from './uiterlijk.js';
const $ = i => document.getElementById(i), beeld = $('podium'), rustig = matchMedia('(prefers-reduced-motion: reduce)').matches;
const wacht = ms => new Promise(r => setTimeout(r, ms));
/* start alles; stap(tekst) meldt waar we zijn, zodat een fout of vastloper te herleiden is. Niets hier wacht onbegrensd. */
window.startRally = async function (stap) {
stap('letters'); await Promise.race([document.fonts.load('40px "Lilita One"'), wacht(1500)]).catch(() => { });
stap('logo'); const logo = await Promise.race([new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'v3/logo.png'; }), wacht(4000).then(() => null)]);
/* een telefoon kan het 3D-beeld tijdens het opbouwen loslaten: dan nog een keer proberen */
let pod; for (let n = 1; !pod; n++) {
  stap('zaal en spelers' + (n > 1 ? `, poging ${n}` : '')); await wacht(30);
  try { pod = await maakPodium(beeld, logo); if (pod.R.getContext().isContextLost()) throw new Error('3D-beeld losgelaten'); }
  catch (e) { pod = null; beeld.querySelectorAll('canvas').forEach(c => c.remove()); if (n > 2) throw e; await wacht(700); }
}
stap('rally'); await wacht(20); const r = maakRally(pod.spelers);
const scene = {
  poseB: r.poseB, voetB: r.voetB, poseO: r.poseO, voetO: r.voetO, pos: r.pos, shuttle: r.shuttle, smash: HIT.smash,
  raak: Object.entries(r.raak).map(([s, p]) => ({ t: HIT[s], p })), land: { t: LAND, p: V(.72, 0, .24) },
  doe: { blauw: { knijp: t => t < HIT.serve - .16 } }, kijkB: t => t > LAND + .45 && t < 9.3 ? V(2.5, 1.5, 7) : null,
  namenBord: ['MIK', 'ORANJE'], stand: t => t > LAND + .5 ? [5, 2, 0] : [4, 2, 0]
};
const TEKST = [[0, 'Service', 'Mik slaat onderhands en hoog.'], [HIT.clear - .45, 'Clear', 'Oranje slaat hoog en ver naar achteren.'], [HIT.smash - .4, 'Smash', 'Mik springt en slaat hard naar beneden.'], [HIT.blok - .02, 'Verdedigen', 'Oranje houdt de shuttle nog net in het spel.'], [HIT.netdrop - .35, 'Netdrop', 'Mik tikt de shuttle zacht over het net.'], [LAND, 'Punt voor Mik!', 'De shuttle ligt bij Oranje op de grond.']];

let t = rustig ? HIT.smash : .3, loopt = !rustig, traag = false, hoog = false, vorig = 0, nu1 = -1;
/* ---------- tekst, naambordjes en knoppen ---------- */
function plak(el, wie) {
  const h = pod.hoofd(wie); h.y += wie === 'blauw' ? .72 : .36; const p = pod.opScherm(h), w = el.offsetWidth, b = beeld.clientWidth;
  el.style.opacity = p.zicht ? 1 : 0; el.style.transform = `translate(${Math.max(4, Math.min(b - w - 4, p.x - w / 2))}px,${Math.max(4, p.y - (hoog ? 44 : 27))}px)`;
}
function rest() {
  plak($('nb'), 'blauw'); plak($('no'), 'oranje'); $('punt').classList.toggle('aan', t > LAND + .5 && t < 9.6); $('tijd').value = t / DUUR * 1000;
  let i = TEKST.length - 1; while (t < TEKST[i][0]) i--; if (i !== nu1) { nu1 = i; $('slag').textContent = TEKST[i][1]; $('uitleg').textContent = TEKST[i][2]; }
}
const toon = dt => { pod.teken(t, dt); rest(); }, knop = () => { $('speel').textContent = loopt ? 'Pauze' : 'Afspelen'; };
$('speel').onclick = () => { loopt = !loopt; knop(); };
$('traag').onclick = () => { traag = !traag; $('traag').setAttribute('aria-pressed', traag); };
$('tijd').oninput = e => { t = e.target.value / 1000 * DUUR; loopt = false; knop(); toon(-1); };
$('hoog').onclick = () => { hoog = !hoog; $('hoog').setAttribute('aria-pressed', hoog); pod.boven(hoog); toon(-1); };

/* ---------- snelheid: is het toestel te traag, dan eerst de spiegeling uit en daarna minder scherp ---------- */
let meet = [], over = 40, trap = 0, traagN = 0;
const px = new Uint8Array(4);
function tekentijd() { const g = pod.R.getContext(), n = performance.now(); for (let i = 0; i < 4; i++) { pod.teken(t, 0); g.readPixels(0, 0, 1, 1, g.RGBA, g.UNSIGNED_BYTE, px); } return (performance.now() - n) / 4; }
function scherpte(v) { pod.R.setPixelRatio(v); }
function past(e) {
  if (!(e > 0) || e > .25) { meet = []; over = Math.max(over, 20); return; } if (over > 0) { over--; return; }
  meet.push(e); if (meet.length < 90) return; const m = meet.sort((a, b) => a - b)[45]; meet = [];
  if (m < 1 / 48 || trap > 2) { traagN = 0; return; }
  if (++traagN < 2 || tekentijd() < 14) { over = 10; return; }                  // het systeem begrenst zelf (energiebesparing): detail houden
  traagN = 0; over = 40; trap++; if (trap === 1) pod.spiegel(false); else scherpte(trap === 2 ? Math.min(pod.dpr, 1.4) : 1);
}

/* ---------- na de slaapstand laat een telefoon het 3D-beeld soms los: dan een nieuw doek ---------- */
let weg = 0, dwing = false, kijkOp = [];
const weer = () => { dwing = true; vorig = 0; const n = performance.now(); kijkOp = [n + 600, n + 2000, n + 5000]; };
const slaapt = () => { weg = weg || Date.now(); }, wakker = () => { if (document.hidden) return; if (weg && Date.now() - weg > 900) weer(); weg = 0; };
document.addEventListener('visibilitychange', () => document.hidden ? slaapt() : wakker()); addEventListener('pagehide', slaapt); addEventListener('pageshow', wakker); addEventListener('beeldterug', weer);
function lus(nu) {
  requestAnimationFrame(lus); const e = vorig ? (nu - vorig) / 1000 : 0, n = performance.now(); vorig = nu;
  if (kijkOp.length && n > kijkOp[0]) { kijkOp.shift(); pod.teken(t, 0); if (pod.leeg()) dwing = true; }
  if (pod.herstel(n, dwing)) toon(-1); dwing = false; const mt = pod.maat();
  if (!loopt) { meet = []; over = 20; if (mt) toon(-1); return; }
  t += Math.min(e, .05) * (traag ? .25 : 1); if (t >= DUUR) t -= DUUR; toon(mt ? -1 : Math.min(e, .05) * (traag ? .25 : 1)); past(e);
}
stap('eerste beeld'); await wacht(20); pod.maat(); pod.kies(scene, t); rest(); knop(); stap(''); $('laden').remove(); for (const b of document.querySelectorAll('button,input')) b.disabled = false;
window.SCENE = { pod, scene, zet(x) { loopt = false; knop(); t = x; toon(-1); }, get staat() { return { t, loopt, trap }; } };
requestAnimationFrame(lus);
};

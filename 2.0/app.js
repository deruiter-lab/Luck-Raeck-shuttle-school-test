/* Shuttle-school 2.0, niveau 1 tot en met 5: lesroute, uitleg, vragen, eindtoets en diploma */
import * as N1 from './niveau1.js';
import * as N2 from './niveau2.js';
import * as N3 from './niveau3.js';
import * as N4 from './niveau4.js';
import * as N5 from './niveau5.js';
import { STEM } from './stem.js';
import { Lucky } from './lucky.js';
import { maakPodium } from './podium.js';
import { maakScenes } from './scenes.js';
import { INTRO, KOPJES } from './intro.js';
import { omgeving } from './hal.js';
import { opening, plaatjeVan, ACHTER } from './opening.js';
import { maakSpelen, RACKET } from './spelen.js';
import { rondleiding, BEGIN, MOMENT } from './rondleiding.js';
import { LAMPBEELD } from './lampje.js';
import { maakDiploma, bewaar as bewaarBeeld, print as printBeeld } from './diploma.js';
import { instellingen as insBlad, tempo, vanzelfNa } from './instellingen.js';
const $ = i => document.getElementById(i), app = $('app'), pan = $('paneel'), rustig = matchMedia('(prefers-reduced-motion: reduce)').matches, wacht = ms => new Promise(r => setTimeout(r, ms));
const IC = { vraag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.2c5 0 9 3.5 9 7.9s-4 7.9-9 7.9c-1 0-2-.1-2.9-.4L4.8 20.8l.8-4C4 15.3 3 13.3 3 11.1c0-4.4 4-7.9 9-7.9z"/><path d="M9.8 9.1a2.3 2.3 0 1 1 3.4 2c-.8.4-1.200.8-1.200 1.5"/><path d="M12 15.3v.01" stroke-width="2.9"/></svg>', bewaar: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3.5v11M7.5 10.2 12 14.7l4.5-4.5M4.5 16v2.5a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V16"/></svg>', print: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M7 8.5V3.5h10v5M7 17H5a2 2 0 0 1-2-2v-4.5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2V15a2 2 0 0 1-2 2h-2M7 14h10v6.5H7z"/></svg>', hoor: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 9.2A9.3 9.3 0 1 1 16.2 3.7" stroke-width="2.3"/><path d="M16.9 .9l.2 3.9-3.9.5" stroke-width="2.3"/><path d="M6.9 10.6v2.8h1.9l2.9 2.3V8.3L8.8 10.6z" fill="currentColor" stroke-width="1.3"/><path d="M14.3 9.7a3.4 3.4 0 0 1 0 4.6" stroke-width="1.8"/></svg>', kijk: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M20.6 9.2A9.3 9.3 0 1 1 16.2 3.7" stroke-width="2.3"/><path d="M16.9 .9l.2 3.9-3.9.5" stroke-width="2.3"/><path d="M9.9 8.4v7.2l6-3.6z" fill="currentColor" stroke-width="1.6"/></svg>', luid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5V5.5L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.3 6.3a8 8 0 0 1 0 11.4"/></svg>', stil: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5V5.5L7.5 9.5z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>', terug: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>', lamp: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6.3 6.3 0 0 0-3.6 11.4c.6.5.9 1.1.9 1.8V17h5.4v-.8c0-.7.3-1.3.9-1.8A6.3 6.3 0 0 0 12 3z" fill="#ffd34d"/><path d="M9.8 20.5h4.4"/></svg>', sh: '<svg viewBox="0 0 24 30" width="28" height="35"><path d="M3 2l4.5 17h9L21 2l-3.6 2.4L14.6 2 12 4.4 9.4 2 6.6 4.4z" fill="#fff"/><path d="M7.3 18.5h9.4v3H7.3z" fill="#1fa45a"/><path d="M7.3 21.5h9.4a4.7 5.5 0 0 1-9.4 0z" fill="#fff"/></svg>' };

/* ---------- opslag: zelfde vorm als Shuttle-school 1.x, zodat voortgang bewaard blijft ---------- */
/* de testserver deelt zijn adres met de echte app: daar een eigen sleutel, zodat ze elkaars voortgang nooit raken */
const SLEUTEL = /^\/[^/]*-test\//i.test(location.pathname) ? 'shuttleschool-2-test-v1' : 'shuttleschool-v1'; let S = { profiles: {}, current: null, auto: true };
try { const r = localStorage.getItem(SLEUTEL); if (r) S = Object.assign(S, JSON.parse(r)); } catch (e) { }
const bewaar = () => { try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) { } };
const P = () => { const n = S.current || 'Speler', p = S.profiles[n] || (S.profiles[n] = {}); for (const [k, v] of Object.entries({ shuttles: 0, lessons: {}, passed: {}, best: {}, unlock: 1, opfris: {}, bak: [], passedAt: {} })) if (p[k] == null) p[k] = v; return p; };
/* niveaus: nv is het niveau dat nu open staat */
const NIV = { 1: N1, 2: N2, 3: N3, 4: N4, 5: N5 }; let nv = 1, LESSEN = N1.LESSEN, NAAM = N1.NAAM; const zetNiveau = n => { nv = n; LESSEN = NIV[n].LESSEN; NAAM = NIV[n].NAAM; }, nivOpen = n => n === 1 || alles || !!P().passed[n - 1] || (P().unlock || 1) >= n, hoogste = () => { let n = 1; while (NIV[n + 1] && (P().passed[n] || (P().unlock || 1) > n)) n++; return n; };
const klaarMet = l => !!P().lessons[l.id], lesOpen = i => alles || !i || klaarMet(LESSEN[i - 1]) || klaarMet(LESSEN[i]), toetsOpen = () => alles || LESSEN.every(klaarMet); let alles = false;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
IC.lamp = `<img class="lampje" src="${LAMPBEELD}" alt="" draggable="false">`; IC.huis = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11.5L12 4l9 7.5M5.5 10v9.5h13V10"/><path d="M10 19.5v-5h4v5"/></svg>'; IC.ster = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 17.5l-5.9 3.2 1.2-6.6L2.5 9.5l6.6-.9z"/></svg>'; IC.slot = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><rect x="5" y="11" width="14" height="9" rx="2.5" fill="currentColor"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>'; IC.tand = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2.3"/><circle cx="9" cy="17" r="2.3"/></svg>';

/* ---------- stem van Bree, met mondbeweging voor Lucy ---------- */
const stem = { aan: true, pl: new Audio(), id: 0, blob: new Map(), env: new Map(), ctx: null, golf: null };
stem.pl.preservesPitch = true;
const plat = t => t.replace(/<[^>]+>/g, '');
/* STEM: tekst -> [bank, opname, begintijden van de volgende zinnen]. Eerst de hele tekst; bestaat die niet, dan de langste reeks zinnen die samen is ingesproken. Zie stem.js */
const schoon = t => plat(t).replace(/&shy;/g, '').replace(/ · /g, '. ').replace(/\s+/g, ' ').trim();
function opnames(t) {
  t = schoon(t); if (!t) return []; if (STEM[t]) return [STEM[t]]; const Z = t.split(/(?<=[.!?…])\s+(?=[+A-ZÀ-Ý0-9])/), R = [];
  for (let i = 0; i < Z.length;) { let j = Z.length; while (j > i && !STEM[Z.slice(i, j).join(' ')]) j--; if (j > i) { R.push(STEM[Z.slice(i, j).join(' ')]); i = j; } else { (window.STIL = window.STIL || new Set()).add(Z[i]); i++; } } return R.length ? R : null;
}
/* opnames per les, pas opgehaald als ze nodig zijn */
const BANK = {}, geladen = {}; const laad = k => geladen[k] || (geladen[k] = import(`./opnames-${k}.js`).then(m => { Object.assign(BANK, m.O); }).catch(() => { delete geladen[k]; })); const voorlaad = L => { const w = window.STIL; L.forEach(t => t && (opnames(String(t)) || []).forEach(o => laad(o[0]))); window.STIL = w; };
/* alleen wat deze les nodig heeft; de rest komt vanzelf zodra een zin aan de beurt is (haal) */
const lesTekst = l => [...l.s.map(x => x.z.join(' ')), ...l.v.flatMap(v => [v.q && metKeuze(v), v.why, v.h, ...(['mc', 'plaat', 'tekst', 'getal'].includes(v.t) ? v.o.map(x => plat([].concat(x).pop()) + '?') : [])])];
const nodig = (...L) => { voorlaad(['Goed zo!', 'Top!', 'Helemaal goed!', 'Knap!', 'Bijna!', 'Foutloos!', 'De volgende les is open.']); L.forEach(l => voorlaad(lesTekst(l))); };
async function haal([bank, h]) { if (!stem.blob.has(h)) stem.blob.set(h, laad(bank).then(() => Uint8Array.from(atob(BANK[h]), c => c.charCodeAt(0)).buffer).then(b => ({ url: URL.createObjectURL(new Blob([b], { type: 'audio/mpeg' })), b })).catch(() => { stem.blob.delete(h); return null; })); return stem.blob.get(h); }
/* iPhone: het afspeelelement moet op de tik zelf even starten, daarna mag het altijd */
const STIL = 'data:audio/wav;base64,UklGRrQBAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YZABAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICA'; let los = false;
function klank() { try { if (navigator.audioSession && !S.nosound && navigator.audioSession.type !== 'playback') navigator.audioSession.type = 'playback'; } catch (e) { } if (!los && !stem.golf) { los = true; stem.pl.src = STIL; /* alleen een echte weigering telt: start Lucy intussen, dan is dit geluidje gewoon afgebroken */ stem.pl.play().catch(e => { if (e.name === 'NotAllowedError') los = false; }); } if (!stem.ctx) { const A = window.AudioContext || window.webkitAudioContext; if (A) try { stem.ctx = new A(); } catch (e) { } } if (stem.ctx && stem.ctx.state !== 'running') stem.ctx.resume().catch(() => { }); }
async function omhul(h, b) { if (stem.env.has(h) || !stem.ctx) return; stem.env.set(h, null); try { const a = await stem.ctx.decodeAudioData(b.slice(0)), d = a.getChannelData(0), n = Math.floor(a.sampleRate / 40), e = []; for (let i = 0; i < d.length; i += n) { let s = 0; for (let j = i; j < Math.min(d.length, i + n); j += 4) s += d[j] * d[j]; e.push(Math.sqrt(s / (n / 4))); } const m = Math.max(...e) || 1; stem.env.set(h, e.map(x => Math.min(1, x / m * 1.5))); } catch (e) { } }
function zwijg() { stem.id++; stem.pl.pause(); stem.golf = null; document.querySelectorAll('.leest').forEach(e => e.classList.remove('leest')); }
/* zinnen = [[tekst, element of elementen per zin], ...]; belooft true als alles is uitgesproken */
async function lees(zinnen, toch) {
  zwijg(); const id = stem.id; if (!stem.aan && !toch) return false; const L = zinnen.flatMap(([t, el]) => (opnames(t) || []).map(o => [o, el])); L.forEach(([o]) => haal(o));
  const licht = el => { document.querySelectorAll('.leest').forEach(e => e.classList.remove('leest')); if (el) el.classList.add('leest'); };
  for (const [o, el] of L) { const h = o[1], c = await haal(o); while (weg() && id === stem.id) await wacht(200); if (id !== stem.id) return false; if (!c) continue; omhul(h, c.b); const E = Array.isArray(el) ? el : [el]; licht(E[0]);
    /* bij de uitleg licht de zin op die nu klinkt */
    let nu = 0; const kl = E.length > 1 && o[2] && setInterval(() => { if (id !== stem.id) return clearInterval(kl); let i = 0; while (i < o[2].length && stem.pl.currentTime >= o[2][i]) i++; if (i !== nu && E[i]) licht(E[nu = i]); }, 60);
    const ok = await new Promise(r => { const p = stem.pl; p.src = c.url; p.defaultPlaybackRate = p.playbackRate = tempo(S); p.onended = () => r(true); p.onerror = () => r(true); p.onpause = () => { if (id !== stem.id) r(false); }; stem.golf = h; p.play().then(() => { los = true; }, () => r(false)); }); if (kl) clearInterval(kl); stem.golf = null; if (!ok || id !== stem.id) return false; }
  document.querySelectorAll('.leest').forEach(e => e.classList.remove('leest')); return true;
}
function toon(f, d, t0 = 0, type = 'triangle', v = .16) { const c = stem.ctx; if (!c || S.nosound) return; const o = c.createOscillator(), g = c.createGain(), t = c.currentTime + t0; o.type = type; o.frequency.setValueAtTime(f, t); g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v, t + .012); g.gain.exponentialRampToValueAtTime(.001, t + d); o.connect(g).connect(c.destination); o.start(t); o.stop(t + d + .02); klonk = performance.now(); }
const geluid = { klap: () => { toon(1500, .05, 0, 'square', .1); toon(420, .09, .005, 'square', .13); }, tik: () => toon(720, .07, 0, 'square', .06), goed: () => { toon(659, .18); toon(880, .18, .09); toon(1319, .4, .18); }, fout: () => { toon(262, .22, 0, 'sine'); toon(208, .4, .13, 'sine'); }, feest: (t0 = 0) => [523, 659, 784, 1047, 1319].forEach((f, i) => toon(f, .4, t0 + i * .11)),
  ster: n => [784, 988, 1319].slice(0, n).forEach((f, i) => toon(f, .35, .28 + (i + 1) * .22, 'triangle', .15)) };
/* Eén zacht, droog tikje voor alle knoppen (Jos: subtiel, anders gaat het irriteren). Eén plek voor alle knoppen: alleen bij een echte tik, en nooit bovenop het geluid van een antwoord */
let klonk = 0, tikje = null;
document.addEventListener('touchstart', () => { }, { passive: true }); /* anders laat de iPhone een ingedrukte knop niet zien */
geluid.klik = () => { const c = stem.ctx; if (!c || S.nosound) return; if (!tikje || tikje.sampleRate !== c.sampleRate) { const n = Math.floor(c.sampleRate * .02), d = (tikje = c.createBuffer(1, n, c.sampleRate)).getChannelData(0); for (let i = 0; i < n; i++) { const t = i / c.sampleRate; d[i] = Math.min(1, t / .0006) * ((Math.random() * 2 - 1) * .55 * Math.exp(-t / .0016) + Math.sin(2 * Math.PI * 1150 * t) * .6 * Math.exp(-t / .0038)); } }
  const b = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); b.buffer = tikje; f.type = 'lowpass'; f.frequency.value = 3800; g.gain.value = .16; b.connect(f); f.connect(g); g.connect(c.destination); b.start(c.currentTime + .001); };
/* Eén zachte zoef als Lucy omdraait van juf naar sportief of terug: ruis die met de draai aanzwelt en wegebt. Stil als de appgeluiden uit staan of Lucy praat; bij snel wisselen gaat de vorige eerst weg */
let zoefRuis = null, zoefNu = null;
geluid.zoef = () => { const c = stem.ctx; if (zoefNu) { const { b, g, c: k } = zoefNu; zoefNu = null; try { g.gain.setTargetAtTime(0, k.currentTime, .02); b.stop(k.currentTime + .12); } catch (e) { } } if (!c || S.nosound || stem.golf) return;
  if (!zoefRuis || zoefRuis.sampleRate !== c.sampleRate) { const n = Math.floor(c.sampleRate * .8), d = (zoefRuis = c.createBuffer(1, n, c.sampleRate)).getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; }
  const D = .62, t = c.currentTime + .1, b = c.createBufferSource(), f = c.createBiquadFilter(), l = c.createBiquadFilter(), v = c.createGain(), g = c.createGain(); b.buffer = zoefRuis; f.type = 'bandpass'; f.Q.value = 1.1; f.frequency.setValueAtTime(380, t); f.frequency.exponentialRampToValueAtTime(1350, t + D * .5); f.frequency.exponentialRampToValueAtTime(420, t + D); l.type = 'lowpass'; l.frequency.value = 2600;
  v.gain.setValueAtTime(0, c.currentTime); for (let i = 1; i <= 16; i++) v.gain.linearRampToValueAtTime(.13 * Math.pow(Math.sin(i / 16 * Math.PI), 2), t + D * i / 16); b.connect(f); f.connect(l); l.connect(v); v.connect(g); g.connect(c.destination); b.start(t); b.stop(t + D + .02); const ik = zoefNu = { b, g, c }; b.onended = () => { if (zoefNu === ik) zoefNu = null; }; };
app.addEventListener('click', e => { const b = e.isTrusted && e.target.closest('button,label.pil,summary'); if (!b || b.disabled) return; klank(); if (!b.matches('.keus,#mik button')) return geluid.klik(); const n = performance.now(); setTimeout(() => { if (klonk < n) geluid.klik(); }, 0); }, true);

/* ---------- Lucky en podium ---------- */
let lucky, pod, M, foto = {}, cur = null, tijd = 0, speelt = false, stopOp = 0, bijStop = null, scherm = 'start';
function zetScherm(s) { scherm = s; app.dataset.scherm = s; if (s !== 'start' && $('opbg')) $('opbg').remove(); }
/* Lucky springt naar de plek die het scherm voor hem vrijhoudt */
function plaatsLucky(glij = true) {
  const sl = app.querySelector('#rond .slot') || pan.querySelector('.slot'), c = $('lucky'); c.hidden = !sl; if (!sl || !lucky) return; const a = app.getBoundingClientRect(), r = sl.getBoundingClientRect(), o = c.getBoundingClientRect(); if (r.width < 4 || r.height < 4) return;
  const w = Math.round(r.width), h = Math.round(r.height); c.style.width = w + 'px'; c.style.height = h + 'px'; c.style.left = r.left - a.left + 'px'; c.style.top = r.top - a.top + 'px'; lucky.maat(w, h); lucky.teken(0);
  if (glij && !rustig && o.width > 4) c.animate([{ transform: `translate(${o.left - r.left}px,${o.top - r.top}px) scale(${o.height / h})` }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(.3,1.25,.5,1)' });
}
/* stand op het bord: standaard 4 – 2, want even hoort bij serveren van rechts */
let bordNu = [4, 2]; const beginStand = s => { bordNu = s || [4, 2]; pod.score(...bordNu); }, erbij = w => pod.score(bordNu[0] + (w === 'b'), bordNu[1] + (w === 'o'));
/* speel scène n af tot 'tot'; daarna bijStop */
/* knopje rechtsboven: van boven kijken of gewoon; blijft zo tijdens de les of toets */
let hoog = false; const DICHT = ['spel', 'momentT', 'tossT', 'standT', 'vakNa', 'dubT', 'dubNaT', 'grip', 'sok', 'rok', 'tel1', 'telplus', 'tel21', 'fhbh', 'highfive', 'fh', 'dopin', 'dopuit', 'invak', 'oplijn', 'tot21', 'tot30', 'b2018', 'b2120', 'b2929', 'zegstand', 'handen', 'partij', 'b2117', 'b2221', 'b2928', 'b75', 'even', 'oneven', 'dubeven', 'vakV', 'vakNa', 'standV', 'standNa', 'plafond', 'driefout', 'arm', 'b1412', 'wissel', 'wisselLaat', 'laag115', 'svchoog', 'dopraak', 'rokraak', 'spin', 'svcnetrand', 'voetstil', 'svcstap', 'ontvlijn', 'svcstop', 'svcmis', 'goedmis', 'stand2020', 'gameF', 'b2422', 'netdoor', 'doorzwaai', 'overnet', 'randsnaar', 'slinger', 'drieraak', 'storen', 'rokstuk', 'doplos', 'stukdop', 'plafondO', 'pauzes', 'b2115', 'coachen', 'toss', 'tossV', 'tossW', 'voorbereid', 'roepstand', 'uitslag5', 'driegames', 'netkaal', 'nethoogte', 'maten', 'svcoprand', 'svcoprandU', 'beidefout', 'beidefoutU', 'tot15', 'tot15v', 'wissel8', 'b1514', 'b2020', 'paal', 'nterug', 'ondernet', 'doorofover', 'rallyoprand', 'rallyoprandU', 'letmeer', 'nietgezien', 'kapot', 'wangedrag', 'berisp', 'straf', 'standruzie'];
IC.boven = '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"><path d="M3 9h28v16H3zM17 6v22M11 9v16M23 9v16M3 17h8M23 17h8"/></svg>'; IC.gewoon = '<svg viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M9 16h16l6 11H3zM17 8v19M12 8h10M12 12h10"/></svg>';
function zetHoog(n) { const kan = !DICHT.includes(n), b = $('hoog'); b.disabled = !kan; pod.boven(kan && hoog); b.innerHTML = kan && hoog ? IC.gewoon + '<small>Gewoon</small>' : IC.boven + '<small>Boven</small>'; b.setAttribute('aria-label', hoog ? 'Bekijk gewoon' : 'Bekijk van boven'); }
$('hoog').onclick = e => { e.stopPropagation(); hoog = !hoog; zetHoog(Object.keys(M.scenes).find(k => M.scenes[k] === cur)); pod.teken(tijd, -1); labels(); };
function speel(n, van, tot, na) { zetHoog(n); cur = M.scenes[n]; tijd = van; stopOp = tot; bijStop = na; speelt = true; pod.maat(); pod.kies(cur, van); if (rustig && !cur.lus) { tijd = tot; pod.kies(cur, tot); speelt = false; const f = bijStop; bijStop = null; f && f(); } labels(); }
/* ga verder in dezelfde scène, tot tijdstip 'tot' */
function verder(tot, na) { stopOp = tot; bijStop = na; speelt = true; if (rustig || tijd >= tot) { tijd = Math.max(tijd, tot); speelt = false; pod.teken(tijd, -1); labels(); bijStop = null; if (na) na(); } }
function plak(el, p, dy, zij = 0) { const W = el.offsetWidth, B = $('podium').clientWidth; if (zij) p.x += zij * (W / 2 + 22); el.style.opacity = p.zicht ? 1 : 0; el.style.transform = `translate(${Math.max(4, Math.min(B - W - 4, p.x - W / 2))}px,${Math.max(4, p.y + dy)}px)`; }
const boven = (w, d) => { const h = pod.hoofd(w).clone(); h.y += d; return pod.opScherm(h); };
let wk = '';
function labels() {
  const vb = cur.verberg || ''; for (const [w, el, k] of [['blauw', $('nb'), 'b'], ['oranje', $('no'), 'o']]) { const p = boven(w, .36); if (vb.includes(k) || cur.geenNaam) p.zicht = false; plak(el, p, hoog ? -44 : -27); }
  const L = [...(cur.wolken || []).filter(q => tijd >= q.t0 && tijd < q.t1).map(q => ['wolkje ' + (q.k || ''), q.x, () => boven(q.w, .5), -66]), ...(cur.tik == null ? cur.labels || [] : []).map(q => ['wijzer ' + (q[2] < 0 ? 'li' : q[2] ? 're' : ''), q[0], () => pod.opScherm(q[1]), -16, q[2]]), ...(cur.namen4 ? [['naam m1', scherm4[0], () => boven('b2', .36), hoog ? -44 : -27], ['naam m2', scherm4[1], () => boven('o2', .36), hoog ? -44 : -27]] : []), ...(cur.trainer ? [['naam m3', 'Trainer', () => boven('coach', .4), hoog ? -44 : -27]] : [])], sl = L.map(l => l[0] + l[1]).join('|');
  if (spelen && spelen.bezig) spelen.plaatsMik();
  if (sl !== wk) { wk = sl; $('los').innerHTML = L.map(l => `<span class="${l[0]}">${l[1]}</span>`).join(''); } [...$('los').children].forEach((el, i) => { if (el.classList.contains('m1')) el.style.background = '#2536c4'; if (el.classList.contains('m2')) el.style.background = '#b9560a'; if (el.classList.contains('m3')) el.style.background = '#12523a'; plak(el, L[i][2](), L[i][3], L[i][4]); });
  const wd = cur.woord && cur.woord(tijd); $('woord').hidden = !wd; $('nb').hidden = !!wd && !cur.woordNaam; if (cur.namen4) { const E = [$('nb'), ...$('los').querySelectorAll('.m1'), $('no'), ...$('los').querySelectorAll('.m2')]; for (const [a, c] of [[0, 1], [2, 3]]) if (E[a] && E[c]) { const p = E[a].getBoundingClientRect(), q = E[c].getBoundingClientRect(); if (Math.abs(p.top - q.top) < p.height + 3 && p.left < q.right + 4 && q.left < p.right + 4) { const h = p.top < q.top ? E[a] : E[c], l = h === E[a] ? q : p; h.style.transform = h.style.transform.replace(/,[^,]*px\)/, `,${Math.max(4, l.top - $('podium').getBoundingClientRect().top - p.height - 4)}px)`); } } } if (wd) $('woord').textContent = wd;
}
let scherm4 = ['Je maatje', 'De ander'];
const namen = (a, b) => { $('nb').textContent = a; $('no').textContent = b; };
const punt = aan => { $('punt').classList.toggle('aan', !!aan); if (aan) $('punt').textContent = aan; };
const metSpans = Z => Z.map((z, i) => `<span data-z="${i}">${z}</span>`).join(' '), zinnen = Z => [[Z.join(' '), Z.map((z, i) => pan.querySelector(`[data-z="${i}"]`))]];
const voort = (n, t) => { const b = $('baan'); b.firstElementChild.style.width = n / t * 100 + '%'; b.setAttribute('aria-valuemax', t); b.setAttribute('aria-valuenow', n); };

/* ---------- schermen ---------- */
/* hint van Lucy: doorzichtig kaartje over het onderste deel van de animatie; de vraag blijft staan. Bij een vraag met plaatjes is er geen animatie en staat de hint onder de vraag */
function hint(t) {
  const p = $('tip'), k = $('hint'); if (p) p.remove(); if (k) k.setAttribute('aria-expanded', !!t); if (!t) return; const e = document.createElement('div'); e.id = 'tip'; if (t.length > 150) e.className = 'lang'; e.setAttribute('role', 'status'); e.innerHTML = '<p></p><i aria-hidden="true">' + IC.lamp + '</i><button aria-label="Sluit de hint"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg></button>';
  e.firstChild.textContent = t; if (scherm === 'plaat') pan.querySelector('.spreek').append(e); else $('podium').append(e); e.onclick = q => { q.stopPropagation(); wissel(t); };
}
function wissel(t) { if ($('tip')) { hint(); lucky.zet('denk'); zwijg(); } else { hint(t); lucky.zet('hint'); lees([[t]]); } }
let beurt = 0; const nieuw = () => { zwijg(); hint(); punt(0); bijStop = null; if (scherm === 'beeld' && cur && ['plek', 'plekRaak', 'plaats', 'plaatsRaak'].some(k => cur === M.scenes[k])) hoog = false; tikken = null; $('podium').classList.remove('tik'); return ++beurt; };
/* openingsscherm: staat er meteen; wie al op Start tikt voordat alles geladen is, gaat vanzelf door */
const kaching = (v = .5) => { const a = stem.ctx; if (!a || S.nosound) return; try { const t = a.currentTime + .01, uit = a.createGain(); uit.gain.value = .32 * v; uit.connect(a.destination); const n = Math.floor(a.sampleRate * .06), b = a.createBuffer(1, n, a.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 4); const r = a.createBufferSource(), f = a.createBiquadFilter(), g = a.createGain(); r.buffer = b; f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 1.2; g.gain.value = 1.1; r.connect(f); f.connect(g); g.connect(uit); r.start(t);
  [[.075, 1], [.16, .75]].forEach(([dt, amp], k) => { const t2 = t + dt; [[2093, 1], [2637, .55], [3136, .42], [4186, .22], [5588, .12]].forEach(([hz, m]) => { const o = a.createOscillator(), e = a.createGain(); o.type = 'sine'; o.frequency.value = hz * (k ? 1.122 : 1); e.gain.setValueAtTime(0, t2); e.gain.linearRampToValueAtTime(m * .45 * amp, t2 + .004); e.gain.exponentialRampToValueAtTime(.0004, t2 + (k ? 1.1 : .6)); o.connect(e); e.connect(uit); o.start(t2); o.stop(t2 + 1.2); }); }); } catch (e) { } };
let straks = null;
function start(terug) {
  nieuw(); speelt = false; zetScherm('start'); if (!$('opbg')) app.insertAdjacentHTML('afterbegin', ACHTER); if (lucky) lucky.zet('racket');
  const kent = S.current && S.profiles[S.current] && S.profiles[S.current].rond;
  opening(pan, { S, bewaar, nieuw: !kent && !terug,
    /* zelf = zonder tik geprobeerd: weigert het toestel dat, dan blijft de ballon om een tik vragen */
    async hoi(Z, zelf, klinkt) {
      if (!zelf) { klank(); klinkt(); } const w = lees([[Z.join(' ')]], !zelf), id = stem.id; let klaar = false; w.then(() => { klaar = true; });
      while (zelf && !klaar && id === stem.id) { if (stem.golf && stem.pl.currentTime > .05) return klinkt(); await wacht(60); }
    }, kiezer: o => app.classList.toggle('kiezer', o), geluid: v => { S.auto = v; S.nosound = !v; bewaar(); klank(); zetStem(v); if (v) kaching(); }, lees: Z => { klank(); lees([[Z.join(' ')]], true); }, naam: () => { klank(); if (S.auto) lees([['Vul eerst je voornaam in.']]); },
    begin: (n, keus) => { klank(); zwijg(); if (S.current === 'Speler' && S.profiles.Speler && !S.profiles[n] && !S.profiles.Speler.shuttles) { S.profiles[n] = S.profiles.Speler; delete S.profiles.Speler; } S.current = n; const p = P(); if (keus) { const oud = p.photo; if (keus.photo) p.photo = keus.photo; else { p.av = keus.av; delete p.photo; } try { localStorage.setItem(SLEUTEL, JSON.stringify(S)); } catch (e) { if (oud) p.photo = oud; else delete p.photo; } } bewaar(); zetStem(S.auto !== false);
      const door = () => { straks = null; app.classList.remove('kiezer'); zetNiveau(hoogste()); route(); if (terug === 'inst' && !rond && scherm === 'route') instellingen(); }; if (window.APP.klaar) return door(); straks = door; const b = $('ja').firstElementChild; b.textContent = 'Even laden…'; } });
  plaatsLucky(false);
}
/* sommige telefoons vergroten nadruk een tweede keer: meet dat en trek het recht */
function meetNadruk() { const p = document.createElement('p'); p.className = 'zeg'; p.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap'; p.innerHTML = '<span><i style="font-style:normal">Hx</i><strong>Hx</strong></span>'; app.append(p); const [a, b] = [p.querySelector('i'), p.querySelector('strong')], h = e => e.getBoundingClientRect().height; app.style.removeProperty('--sf'); const f = h(b) / h(a); if (f > 1.03 || f < .97) app.style.setProperty('--sf', f.toFixed(3)); p.remove(); }
addEventListener('resize', meetNadruk); setTimeout(meetNadruk, 1200);
/* ---------- introductie van een niveau: vanzelf als de eerste les van dat niveau opengaat (i = die les), daarna via het gekozen niveau in de lesroute ---------- */
const openLes = i => { les = i; if ($('mel')) $('mel').remove(); !(P().intro || {})[nv] && !LESSEN.some(klaarMet) ? intro(nv, i) : uitleg(0); };
function intro(n, i) {
  nieuw(); veeg(); speelt = false; T = null; zetNiveau(n); zetScherm('intro'); lucky.zet('uitleg'); const I = INTRO[n], p = P(), deel = (kop, k, L) => L.length ? `<section class="${k}"><h3>${kop}</h3>${L.map(z => `<p data-z>${z}</p>`).join('')}</section>` : '';
  pan.innerHTML = `<div class="ik"><div class="slot links"></div><div><h1>Niveau ${n}</h1><p class="sub">${NAAM}</p></div></div><div class="ib"><p class="zeg" data-z>${I.zin}</p>${deel(KOPJES[1], 'nu', I.nu)}</div><div class="rij"><button class="rond" id="luister" aria-label="Lees voor">${IC.hoor}</button><button class="go" id="verder">${i == null ? 'Naar de lessen' : `Start les ${i + 1}`}</button></div>`;
  plaatsLucky(false); const Z = () => [...pan.querySelectorAll('[data-z]')].map(e => [e.textContent, e]); $('luister').onclick = () => { klank(); lees(Z(), true); }; lees(Z());
  $('verder').onclick = () => { klank(); (p.intro = p.intro || {})[n] = 1; bewaar(); i == null ? route() : openLes(i); };
}
/* ---------- lesroute ---------- */
const volgendeLes = () => LESSEN.findIndex(l => !klaarMet(l));
const veeg = () => document.querySelectorAll('.snip').forEach(s => s.remove());
/* de eerste keer: Lucy stelt zich voor en vraagt of ze de app moet uitleggen (rondleiding.js). Bij ja komt elk stukje op het moment dat het nodig is */
let rond = null;
function leidRond() {
  if (rond) return; rond = {}; route(); lucyLegtUit(undefined, hoe => { P().rond = 1; if (hoe === 'eind') P().tips = {}; bewaar(); route(); });
}
function begroet() {
  rond = {}; route(); lucyLegtUit(BEGIN, hoe => { const p = P(); p.rond = 1; p.tips = hoe === 'ja' ? Object.fromEntries(Object.keys(MOMENT).map(k => [k, 1])) : {}; bewaar(); route(); if (hoe === 'nee') meld('Je vindt de uitleg later bij Instellingen.'); });
}
/* laat stukje k zien als dat nog moet; true = Lucy is bezig, na() volgt als ze klaar is */
function tip(k, na) {
  const p = P(); if (rond || !(p.tips || {})[k]) return false; speelt = false; zwijg();
  lucyLegtUit(MOMENT[k], hoe => { delete p.tips[k]; bewaar(); na(hoe); }); return true;
}
/* op het hoofdscherm: eerst de oranje knop, na de eerste les de shuttles en de lessen, en de eindtoets zodra die open is */
function menuTip() {
  const terug = () => { lucky.zet('juf'); plaatsLucky(false); menuTip(); }, eerste = LESSEN.some(klaarMet);
  if (!eerste && tip('nu', hoe => { if (hoe === 'doe' && $('nu')) $('nu').click(); else terug(); })) return;
  if (eerste && tip('na', terug)) return; if (LESSEN.every(klaarMet) && !P().passed[nv]) tip('eind', terug);
}
function lucyLegtUit(L, na) {
  rond = {}; const t = { weg, app, IC, naam: S.current || '', vol: () => vanzelfNa(S).vol, lees, zwijg, klank, opnames, aan: () => stem.aan, lucky, plaatsLucky, rustig, klaar: hoe => { rond = null; na(hoe); } }; rond = rondleiding(t, L);
}
/* bovenkant van het hoofdscherm: wie er speelt, en de tabs Lessen en Spellen. De actieve tab heeft dezelfde kleur als het blad eronder (.tabblad) */
const kopTabs = nu => `<div class="top"><span class="mijn">${plaatjeVan(S.current, P())}</span><h2>Hoi ${esc(S.current)}!</h2><span class="saldo" aria-label="${P().shuttles} shuttles">${IC.sh}${P().shuttles}</span><button class="knopje" id="inst" aria-label="Instellingen">${IC.tand}</button></div>
  <div class="tabs" role="tablist" aria-label="Kies lessen of spellen">${[['lessen', 'Lessen', IC.boek], ['spelen', 'Spellen', RACKET]].map(([id, t, ic]) => `<button id="${id}" role="tab" aria-selected="${id === nu}" class="${id === nu ? 'aan' : ''}">${ic}${t}</button>`).join('')}</div>`;
IC.boek = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"><path d="M12 6.500C10 5 7 4.600 3.500 5v13c3.500-.4 6.500 0 8.500 1.500 2-1.500 5-1.900 8.500-1.500V5C17 4.600 14 5 12 6.500zM12 6.500v13"/></svg>'; IC.start = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.2v13.6a1 1 0 0 0 1.5.9l11-6.8a1 1 0 0 0 0-1.8l-11-6.8A1 1 0 0 0 8 5.2z"/></svg>';
const hoofdknop = (id, icoon, klein, groot, dicht) => `<button class="go hk ${dicht ? 'dicht' : ''}" id="${id}"><u>${icoon}</u><span><small>${klein}</small>${groot}</span></button>`;
function tabsKlaar() { $('inst').onclick = instellingen; $('lessen').onclick = () => { klank(); if (scherm !== 'route') route(); }; $('spelen').onclick = () => { klank(); hoog = false; if (scherm !== 'spelen') spelen.overzicht(); }; pan.querySelector('.tabs').onkeydown = e => { if (!/^Arrow(Left|Right)$/.test(e.key)) return; const n = scherm === 'route' ? 'spelen' : 'lessen'; $(n).click(); $(n).focus(); }; }
function route() {
  if (!rond && !P().rond) return begroet();
  if (spelen && spelen.bezig) spelen.eind(); nieuw(); veeg(); speelt = false; T = null; hoog = false; meetNadruk(); zetScherm('route'); nodig(...LESSEN.filter(l => l === LESSEN[volgendeLes()])); for (const l of LESSEN) if (!foto[l.foto]) maakFoto(l.foto); const p = P(), v = volgendeLes(), gehaald = !!p.passed[nv]; lucky.rustig = rustig; lucky.zet('juf');
  const wat = v >= 0 ? [`Verder met les ${v + 1}`, LESSEN[v].t] : gehaald ? [`Niveau ${nv} gehaald`, 'Bekijk je diploma'] : ['Alle lessen klaar', 'Doe de eindtoets'];
  pan.innerHTML = `${kopTabs('lessen')}<div class="tabblad" role="tabpanel"><div class="nu"><div class="slot links"></div>${hoofdknop('nu', IC.start, ...wat)}</div>
  <div class="nvk">${Object.keys(NIV).map(n => `<button class="${+n === nv ? 'aan' : ''} ${nivOpen(+n) ? '' : 'dicht'}" data-n="${n}" aria-label="Niveau ${n}${nivOpen(+n) ? +n === nv ? ', bekijk de introductie' : '' : ', nog dicht'}" aria-pressed="${+n === nv}">${p.passed[n] ? IC.ster : nivOpen(+n) ? '' : IC.slot}${+n === nv ? `Niveau ${n}<i>i</i>` : n}</button>`).join('')}</div>
  <div class="tegels ${LESSEN.length > 10 ? 'tien elf' : LESSEN.length > 9 ? 'tien' : ''}">${LESSEN.map((l, i) => { const k = klaarMet(l), o = lesOpen(i); return `<button class="tegel ${o ? '' : 'dicht'} ${i === v ? 'nu1' : ''}" data-i="${i}" aria-label="Les ${i + 1}: ${l.t}${k ? ', gehaald' : o ? '' : ', nog dicht'}"><img src="${foto[l.foto] || ''}" alt=""><b>${i + 1}</b><span>${l.t}</span>${k ? `<em>${IC.ster}</em>` : o ? '' : `<em>${IC.slot}</em>`}</button>`; }).join('')}<button class="toetsknop ${toetsOpen() ? 'open' : ''}" id="et">${toetsOpen() ? IC.ster : IC.slot}<span>Eindtoets${toetsOpen() ? '' : `<small>Open na les ${LESSEN.length}</small>`}</span></button></div></div>`;
  tabsKlaar(); plaatsLucky(false); { const T = pan.querySelector('.tegels'), t = T.querySelector('.nu1') || $('et'); T.scrollTop = Math.max(0, t.offsetTop + t.offsetHeight - T.offsetTop - T.clientHeight + 8); } const doe = openLes;
  $('nu').onclick = () => { klank(); v >= 0 ? doe(v) : gehaald ? diploma() : eindtoets(); };
  pan.querySelectorAll('.tegel').forEach(b => b.onclick = () => { klank(); const i = +b.dataset.i; lesOpen(i) ? doe(i) : meld('Haal eerst de les hiervoor. Dan gaat deze open.'); });
  pan.querySelectorAll('.nvk button').forEach(b => b.onclick = () => { klank(); const n = +b.dataset.n; if (n === nv) return intro(n); if (!nivOpen(n)) return meld(`Haal eerst de eindtoets van niveau ${n - 1}. Dan gaat niveau ${n} open.`); zetNiveau(n); route(); });
  $('et').onclick = () => { klank(); if (toetsOpen()) return eindtoets(); meld('Haal eerst alle lessen. Dan gaat de eindtoets open.'); lees([['De eindtoets gaat open als je alle lessen van dit niveau hebt gehaald.']]); };
  menuTip();
}
/* ---------- Spelen: trainingen en wedstrijd ---------- */
let spelen = null; const maakSpel = () => { spelen = maakSpelen({ weg, tip, $, app, pan, IC, get S() { return S; }, P, bewaar, foto, maakFoto, schud, speel, verder, zetScherm, plaatsLucky, nieuw, kopTabs, tabsKlaar, hoofdknop, beurt: () => beurt, klokNu, stopVraag, tijd: () => tijd, namen, namen4: (a, b) => { scherm4 = [a, b]; }, beginStand, voort, lees, zwijg, hint, wissel, klank, geluid, snippers, meld, veeg, route, nivOpen, zetTik: f => { tikken = f; $('podium').classList.toggle('tik', !!f); }, nodigSpel: () => { voorlaad(['Goed zo!', 'Top!', 'Helemaal goed!', 'Knap!', 'Bijna!']); }, lucky: () => lucky, pod: () => pod, M: () => M }); };
let mt = 0; function meld(t) { let m = $('mel'); if (!m) { m = document.createElement('p'); m.id = 'mel'; m.setAttribute('role', 'status'); app.append(m); } m.textContent = t; clearTimeout(mt); mt = setTimeout(() => m.remove(), 3200); }
const instellingen = () => insBlad({ S, app, IC, stem, lees, zwijg, klank, geluid, bewaar, zetStem, start, leidRond, meld, terug: scherm === 'spelen' ? spelen.overzicht : route, letters: pasLetters, blog: () => blog, alles: () => alles,
  wissel(n) { S.current = n; P(); bewaar(); zetNiveau(hoogste()); }, zetAlles(v) { alles = v; if (!nivOpen(nv)) zetNiveau(hoogste()); }, vrij(n) { P().unlock = n; bewaar(); if (!nivOpen(nv)) zetNiveau(hoogste()); },
  stand(p) { const L = p.lessons || {}, g = Object.keys(NIV).filter(n => (p.passed || {})[n]).pop() || 0, nu = Math.min(5, +g + 1), l = NIV[nu].LESSEN; return { gehaald: +g, klaar: +g >= 5, nu, les: l.filter(x => L[x.id]).length, van: l.length }; } });
/* grotere letters: zo groot als kan, zonder dat er iets buiten het scherm valt of het beeld te klein wordt */
const pasLetters = () => { const te = () => { const t = $('tip'), tp = t && t.querySelector('p'), l = pan.querySelector('.ib'), vol = e => e && e.scrollHeight - e.clientHeight > 2; return vol(pan) || vol(tp) || vol(l) || (scherm === 'beeld' && $('podium').clientHeight < Math.min(app.clientHeight * .4, 300)) || [...pan.querySelectorAll('.kaart span,.tegel,.stil')].some(vol) || [...pan.querySelectorAll('.tegel span')].some(e => { const r = document.createRange(); r.selectNodeContents(e); return r.getBoundingClientRect().width > e.clientWidth - 8; }) || (scherm === 'route' && [...pan.querySelectorAll('.tegel img')].some(e => e.clientHeight < 40)); };
  for (const g of S.big ? [1.25, 1.18, 1.12, 1.06, 1] : [1]) { app.style.setProperty('--g', g); if (g === 1 || !te()) return; } };
function zetStem(v) { stem.aan = v; const b = $('stem'); b.innerHTML = v ? IC.luid : IC.stil; b.setAttribute('aria-pressed', v); if (!v) zwijg(); }
let les = 0;
const fotos = async L => { const n = L.flatMap(v => v.t === 'plaat' ? v.o.map(o => o[0]) : []).filter(x => !foto[x]); for (const k of n) maakFoto(k); };
function maakFoto(k) { const [d, t, c] = M.fotos[k]; foto[k] = pod.foto(Object.assign(Object.create(d), d, { cam: c, geenDak: k === 'up' || d.geenDak ? 1 : 0 }), t, 380, 360); }
/* wie zelf het beeld van de shuttle stilzet, is aan het kijken: dan gaat de uitleg niet vanzelf door */
/* terug = met de knop Terug hierheen gekomen: dan alleen verder met een tik op de knop */
let pauze = null;
let verst = 0; /* verste uitleg in deze les: wie teruggaat, krijgt daar tot dit scherm de knop Vooruit */
async function uitleg(i, terug = false) {
  T = null;
  const l = LESSEN[les], b = nieuw(), sl = l.s[i], n = sl.s, Z = sl.z, sc = M.scenes[n], N = l.s.length, tot = N + l.v.length; nodig(l); zetScherm('beeld'); voort(i + 1, tot); namen('Jij', 'De ander'); scherm4 = ['Je maatje', 'De ander']; lucky.zet('uitleg'); $('weer').disabled = $('hoor').disabled = false; verst = i || terug ? Math.max(verst, i) : 0; $('vorig').disabled = !i; $('vooruit').disabled = i >= verst;
  pan.innerHTML = `<div class="slot hoek"></div><p class="zeg">${metSpans(Z)}</p><div class="rij"><button class="go" id="verder">${i < N - 1 ? 'Verder' : 'Naar de vragen'}</button></div>`;
  plaatsLucky(); if (n === 'rok') sc.tik = null; $('podium').classList.toggle('tik', n === 'rok');
  let gezien, film = new Promise(k => { gezien = k; }); if (sc.lus) setTimeout(gezien, Math.min(8, sc.lus[1] - (sc.start ?? sc.lus[0])) * 1000);
  const draai = () => { if (b !== beurt) return; punt(0); if (!sc.stand) beginStand(sc.bord || (/^toss|^voorbereid/.test(n) ? [0, 0] : null)); tekst = sc.badge ? [...sc.badge, null] : sc.opnieuw ? [.4, 'Opnieuw spelen', null] : sl.p ? [sc.vraag + .5, sl.p === 'b' ? '+1 voor jou' : '+1 voor de ander', sl.p] : null; if (sc.lus) return speel(n, sc.start ?? sc.lus[0], Infinity); speel(n, sc.begin, sc.eind, async () => { gezien(); await wacht(sc.deur ? 350 : 2200); draai(); }); }; draai();
  const verder = () => { if (i < N - 1) return uitleg(i + 1); fotos(l.v); toets(l.v, 'les'); };
  /* Vanzelf door, net als bij de vragen: pas als alles is voorgelezen, het beeld één keer is gespeeld en er tijd was om stille zinnen zelf te lezen. Daarna loopt de knop vol. */
  const woorden = L => L.reduce((a, z) => a + plat(z).split(/\s+/).length, 0), leestijd = L => L.length ? 1000 + 500 * woorden(L) : 0; let ronde = 0;
  const vanzelf = async (voorlezen, toch) => {
    const q = ++ronde, vrij = () => b === beurt && q === ronde, knop = $('verder'), t0 = performance.now(), aan = stem.aan || toch, luid = aan && opnames(Z.join(' ')) ? Z : [], stil = Z.filter(z => !luid.includes(z)); const vol = knop.querySelector('i'); if (vol) vol.remove();
    if (voorlezen) { await lees(zinnen(Z), toch); if (!vrij()) return; await wacht(leestijd(performance.now() - t0 < 180 * woorden(luid) ? Z : stil)); } if (terug) return; await film;
    while (vrij()) { if (weg() || $('blad')) { await wacht(400); continue; } const vol = vanzelfNa(S).vol; knop.style.setProperty('--ag', vol + 'ms'); const vul = document.createElement('i'); knop.append(vul); await wacht(vol); if (vrij() && !weg() && !$('blad')) return verder(); vul.remove(); }
  };
  $('weer').onclick = () => { film = new Promise(k => { gezien = k; }); if (sc.lus) setTimeout(gezien, 6000); draai(); vanzelf(false); };
  $('vorig').onclick = () => { klank(); uitleg(i - 1, true); }; $('vooruit').onclick = () => { klank(); uitleg(i + 1, i + 1 < verst); }; $('verder').onclick = () => { klank(); verder(); }; $('hoor').onclick = () => { klank(); vanzelf(true, true); }; pauze = () => { ronde++; const v = $('verder') && $('verder').querySelector('i'); if (v) v.remove(); }; if (i || !tip('les', () => uitleg(0))) vanzelf(true);
}
$('podium').addEventListener('click', e => { if (e.target.closest('button') || !cur || cur !== M.scenes.rok) return; if (pauze) pauze(); cur.tik = cur.tik == null ? tijd : null; geluid.goed(); });
let tekst = null;
let T = null;
/* soort: 'les' = lesvragen, 'eind' = eindtoets (moet in één keer foutloos), 'oefen' = foute vragen van de eindtoets */
function toets(L, soort) { fotos(L); const o = T; T = { L, soort, k: 0, goed: 0, reeks: 0, sh: 0, fout: [], ronde: soort === 'les' && o && o.soort === 'les' && o.les === les ? o.ronde + 1 : 0, les, totaal: o && o.les === les && o.totaal || 0 }; vraag(); }
const schud = L => { L = L.slice(); for (let i = L.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [L[i], L[j]] = [L[j], L[i]]; } return L; };
/* twaalf vragen: één extra puntvraag en elf uit de lessen, zonder dubbele */
const extraVragen = () => nv > 3 ? [...(nv === 4 ? [maakInUit('dubbelservice')] : [{ ...LESSEN.flatMap(l => l.v).find(v => v.t === 'dub') }]), { t: 'plaats', dub: 1, q: '', why: '', h: 'Kijk eerst of de score even of oneven is. Dan weet je of je rechts of links staat. Daarna gaat de service schuin over het net. Bij dubbelspel is dat vak breed en kort.' }, { ...LESSEN.flatMap(l => l.v).find(v => v.t === 'stand') }, { ...schud(LESSEN.flatMap(l => l.v).filter(v => ['keus2', 'slagmix'].includes(v.t)))[0] }] : nv === 3 ? [maakInUit('enkelservice'), { ...schud(LESSEN.flatMap(l => l.v).filter(v => v.t === 'keus2'))[0] }, ...['plaats', 'stand'].map(t => ({ ...LESSEN.flatMap(l => l.v).find(v => v.t === t) }))] : nv === 1 ? [schud(N1.EXTRA)[0]] : [maakInUit('enkel'), maakInUit('dubbelservice'), { ...LESSEN[0].v.find(v => v.t === 'tik') }];
function eindtoets() { const uniek = new Map(); [...extraVragen(), ...schud(LESSEN.flatMap(l => l.v))].forEach(v => { const k = v.t === 'inuit' ? v.mode + v.plek : ['plaats', 'stand', 'dub', 'slagmix'].includes(v.t) ? v.t : v.t === 'keus2' ? v.s + v.q : v.q; if (!uniek.has(k)) uniek.set(k, v); }); const L = schud([...uniek.values()].slice(0, 12)); nodig(); fotos(L); T = null; toets(L, 'eind'); }
/* in of uit: een willekeurige plek, net als in de huidige app (x = 0..6,1 breed, y = 0..6,7 vanaf het net) */
const GEB = { enkel: [.46, 5.64, 0, 6.7], dubbel: [0, 6.1, 0, 6.7], enkelservice: [.46, 3.05, 1.98, 6.7], dubbelservice: [0, 3.05, 1.98, 5.94] };
function maakInUit(mode) {
  const [x0, x1, y0, y1] = GEB[mode], r = (a, b) => Math.round((a + Math.random() * (b - a)) * 100) / 100, svc = mode.includes('service'), dub = mode.startsWith('dubbel'); let x, y;
  if (Math.random() < .35) { const k = Math.floor(Math.random() * 3); if (k < 2) { x = k ? x1 : x0; y = r(Math.max(y0, 1) + .3, y1 - .3); } else { y = y1; x = r(x0 + .3, x1 - .3); } } else do { x = r(-.45, 6.55); y = r(.6, 7.1); } while ([x - x0, x - x1, y - y0, y - y1].some(d => Math.abs(d) < .42 && d));
  const e = 1e-6, inn = x >= x0 - e && x <= x1 + e && y >= y0 - e && y <= y1 + e, op = inn && [x - x0, x - x1, y - y0, y - y1].some(d => Math.abs(d) < e); let why = op ? 'Het dopje landt precies op de lijn. De lijn hoort bij het vak, dus hij is in!' : svc ? inn ? 'De service landt in het oranje vak, schuin tegenover je, dus hij is in!' : 'De service landt buiten het oranje vak, dus hij is uit.' : inn ? 'De shuttle valt binnen het oranje vak, dus hij is in!' : 'De shuttle valt buiten het oranje vak, dus hij is uit.';
  if (!inn && svc) { if (y < 1.98 && x >= x0 && x <= x1) why = 'Te kort! De service moet voorbij de voorste serveerlijn komen, dus deze is uit.'; else if (x > x1 && x <= 6.1 && y >= 1.98 && y <= 6.7) why = 'Dit is het verkeerde vak! De service moet schuin over het net, naar het vak tegenover je, dus deze is uit.'; else if (dub && y > 5.94 && y <= 6.7 && x >= x0 && x <= x1) why = 'Te lang! Bij de service in het dubbelspel telt de achterste lijn niet. Daar geldt de achterste serveerlijn voor dubbelspel, dus deze is uit.'; else if (!dub && x < .46 && x >= 0 && y >= 1.98 && y <= 6.7) why = 'Bij enkelspel telt de buitenste zijlijn bij de service niet mee, dus hij is uit.'; }
  else if (!inn && mode === 'enkel' && x >= 0 && x <= 6.1 && y <= 6.7) why = 'Bij enkelspel tellen de buitenste zijlijnen niet mee, dus hij is uit.';
  const alleV = Object.values(NIV).flatMap(n => n.LESSEN).flatMap(l => l.v), vb = alleV.find(v => v.mode === mode && v.h) || alleV.find(v => v.mode);
  return { t: 'inuit', mode, plek: [x, y], a: inn ? 0 : 1, o: ['In', 'Uit'], why, h: vb.h, q: svc ? `Bij ${dub ? 'dubbelspel' : 'enkelspel'} serveer jij van rechts. Is de service hier in of uit?` : `Bij ${dub ? 'dubbelspel' : 'enkelspel'} valt de shuttle tijdens de rally op de grond, dus nadat er is geserveerd en overgespeeld. Is hij in of uit?` };
}
/* welke stand roept de scheidsrechter? Tim (blauw) tegen Fleur (oranje), telling tot 21 */
function maakStandVraag(tot = 21) {
  const HOOG = tot === 15 ? 21 : 30;
  const N = ['Tim', 'Fleur'], r = n => Math.floor(Math.random() * n), uit = (a, b) => { const m = Math.max(a, b); return m >= HOOG || m >= tot && Math.abs(a - b) >= 2; }, kant = n => n % 2 ? 'links' : 'rechts'; let s;
  do { const a = Math.random() < .6 ? tot - 2 + r(HOOG - tot + 2) : r(tot); s = Math.random() < .6 ? [a, a + [-2, -1, 0, 0, 1][r(5)]] : [r(tot), r(tot)]; } while (Math.min(...s) < 0 || uit(...s) || Math.max(...s) > HOOG - 1);
  const srv = r(2), w = r(2), l = 1 - w, na = s.slice(); na[w]++; const klaar = uit(...na), zeg = (p, n, x) => `${N[p]} serveert van ${kant(n)} · ${x}`, st = `${na[w]} – ${na[l]}`, goed = klaar ? `${N[w]} wint de set · ${st}` : zeg(w, na[w], st);
  const mis = [zeg(w, na[w] + 1, st), zeg(l, na[l], `${na[l]} – ${na[w]}`), ...(na[w] !== na[l] ? [zeg(w, na[w], `${na[l]} – ${na[w]}`)] : []), klaar ? zeg(w, na[w], st) : `${N[w]} wint de set · ${st}`].filter(x => x !== goed); let why = `${N[w]} wint de rally en heeft nu ${na[w]} ${na[w] === 1 ? 'punt' : 'punten'}. `;
  if (klaar) why += na[w] === HOOG ? `${HOOG} is het maximum. Wie dat punt pakt, wint de set.` : `Met ${na[w]} punten en 2 punten voorsprong is de set gewonnen!`;
  else why += `${w === srv ? `${N[w]} serveerde al en serveert opnieuw.` : `${N[w]} wint de rally, dus ${N[w]} mag nu serveren.`} ${na[w]} is ${na[w] % 2 ? 'oneven, dus dat is van links' : 'even, dus dat is van rechts'}. De serveerder noemt eerst zijn eigen punten.`;
  if (klaar && na[w] < HOOG && na[w] - na[l] > 2) why = why.replace('2 punten voorsprong', 'meer dan 2 punten voorsprong');
  return { q: `We tellen tot ${tot}. ${N[srv]} serveert. Het staat nu <strong>${s[srv]} – ${s[1 - srv]}</strong>. <strong>${N[w]}</strong> wint de rally. Wat roept de scheidsrechter nu?`, why, o: [goed, ...(klaar ? [mis.pop()] : []), ...schud(mis)].slice(0, 3), a: 0, voor: [...s, srv], na: [...na, w] };
}
/* dubbel: wie serveert er nu, en vanuit welk vak? Sam en Noor (wij) tegen Mo en Lisa (zij) */
const NAAM4 = { b: 'Sam', b2: 'Noor', o: 'Mo', o2: 'Lisa' };
function maakDubVraag() {
  const r = n => Math.floor(Math.random() * n), z = () => r(2) ? ['R', 'L'] : ['L', 'R'], [p1, p2] = z(), [p3, p4] = z(), pos = { b: p1, b2: p2, o: p3, o2: p4 }, sc = { W: r(12), Z: r(12) }, par = n => n % 2 ? 'L' : 'R', wrd = k => k === 'R' ? 'rechts' : 'links', team = { W: ['b', 'b2'], Z: ['o', 'o2'] }, tn = { W: 'Wij', Z: 'Zij' };
  const st = r(2) ? 'W' : 'Z', w = r(2) ? 'W' : 'Z', srv = team[st].find(x => pos[x] === par(sc[st])), n = sc[w] + 1, naar = { ...pos }; let s2, why; const vak = par(n);
  if (w === st) { s2 = srv; for (const x of team[w]) naar[x] = pos[x] === 'R' ? 'L' : 'R'; why = `${tn[w]} wonnen de rally tijdens ${w === 'W' ? 'onze' : 'hun'} eigen service. Dan wisselt ${NAAM4[srv]} van vak met de partner en serveert opnieuw. ${n} is ${n % 2 ? 'oneven' : 'even'}, dus ${NAAM4[srv]} serveert nu van ${wrd(vak)}.`; }
  else { s2 = team[w].find(x => pos[x] === vak); why = `${tn[w]} wonnen de rally terwijl ${w === 'W' ? 'wij' : 'zij'} ontvingen. Nu gaan ${w === 'W' ? 'wij' : 'zij'} serveren, en niemand wisselt van vak. ${tn[w]} hebben ${n} ${n === 1 ? 'punt' : 'punten'}, en dat is ${n % 2 ? 'oneven' : 'even'}. Wie ${wrd(vak)} staat, serveert nu, en dat is ${NAAM4[s2]}.`; }
  const opt = (x, k) => `${NAAM4[x]}, van ${wrd(k)}`, goed = opt(s2, vak), mis = [opt(s2, vak === 'R' ? 'L' : 'R'), opt(team[w].find(x => x !== s2), vak), opt(srv, par(sc[st]))].filter((x, i, A) => x !== goed && A.indexOf(x) === i);
  return { q: `Dit is dubbelspel. Wij, blauw, hebben <strong>${sc.W}</strong> ${sc.W === 1 ? 'punt' : 'punten'}. Zij, oranje, hebben <strong>${sc.Z}</strong> ${sc.Z === 1 ? 'punt' : 'punten'}. ${NAAM4[srv]} serveert. <strong>${tn[w]}</strong> winnen de rally. Wie serveert nu, en van welk vak, vanuit zichzelf gezien?`, why, o: [goed, ...schud(mis).slice(0, 2)], a: 0, namen: ['Sam', 'Mo', 'Noor', 'Lisa'], pos, srv, naar, s2, score: [sc.W, sc.Z], na: w === 'W' ? [n, sc.Z] : [sc.W, n] };
}
/* de vaste keuze hoort bij de vraag: 'Hier is de shuttle uit. Is dat waar of niet waar?' Vraag en keuze zijn samen in één keer ingesproken */
function metKeuze(v) {
  const rij = L => L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' of ' + L[L.length - 1]; if (/ in of uit\?$/i.test(v.q)) return v.q;
  if (v.t === 'waar') return v.q.replace(/[.?!]$/, '') + '. Is dat <strong>waar of niet waar?</strong>';
  const k = { punt: 'Blauw of Oranje?', ref: 'Fout, géén fout, of let?' }[v.t] || (v.t === 'keus2' ? rij(v.o.map((x, i) => i ? x.toLowerCase() : x)) + '?' : ''); return k ? `${v.q} <strong>${k}</strong>` : v.q;
}
/* de datum van het apparaat zelf, niet die van Greenwich */
const vandaag = (d = new Date()) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map(n => String(n).padStart(2, '0')).join('-');
const LOF = ['Goed zo!', 'Top!', 'Helemaal goed!', 'Knap!'];
function vraag() {
  const b = nieuw(); if (T.L[T.k].t === 'slagmix') T.L[T.k] = { ...schud([...N3.LESSEN, ...N4.LESSEN].flatMap(l => l.v).filter(v => v.t === 'keus2'))[0] }; const v = T.L[T.k]; if (v.t === 'dub') { Object.assign(v, maakDubVraag(), { s: 'dubV' }); M.scenes.dubV = Object.assign(M.maakDub(v.pos, v.srv), { stand: () => v.score }); M.scenes.dubNa = Object.assign(M.maakDubNa(v.pos, v.srv, v.naar, v.s2), { stand: () => v.na }); } if (v.t === 'stand') { Object.assign(v, maakStandVraag(v.sys), { s: 'standV' }); M.scenes.standV = M.maakStand(...v.voor); M.scenes.standNa = M.maakStand(...v.na); } if (v.t === 'plaats') { v.n = Math.floor(Math.random() * (v.dub ? 20 : 11)); v.q = `Bij ${v.dub ? 'dubbelspel heeft jullie team' : 'enkelspel heb jij'} <strong>${v.n}</strong> ${v.n === 1 ? 'punt' : 'punten'} en ${v.dub ? 'jij serveert' : 'je serveert'}. Tik op een plek waar je service goed landt.`; } const qh = metKeuze(v); const plaat = ['plaat', 'tekst', 'getal'].includes(v.t), uN = T.soort === 'les' ? LESSEN[les].s.length : 0, vN = T.soort === 'les' ? LESSEN[les].v.length : T.L.length; tekst = null; $('podium').classList.remove('tik'); voort(uN + vN - T.L.length + T.k + 1, uN + vN); const TIK = ['tik', 'vak', 'plaats'].includes(v.t), jij = v.jij || v.t === 'inuit' || TIK; scherm4 = v.namen ? v.namen.slice(2) : jij ? ['Je maatje', 'De ander'] : ['Blauw', 'Oranje']; v.namen ? namen(...v.namen) : jij ? namen('Jij', 'De ander') : namen('Blauw', 'Oranje'); if (v.t === 'inuit') { v.s = 'land' + v.mode + v.plek; M.uitland(v.s, v.mode, v.plek[1], v.plek[0] - 3.05); } lucky.zet('denk'); speelt = false;
  const mc = ['mc', 'stand', 'dub'].includes(v.t) && schud(v.o.map((x, i) => [x, i])); const voor = `<button class="rond" id="luister" aria-label="Lees de vraag voor">${IC.hoor}</button>`, knop = `<button class="rond" id="hint" aria-label="Hint van Lucy">${IC.lamp}</button>`; let ok = 0;
  if (plaat) { zetScherm('plaat'); const o = schud(v.o.map((x, i) => [...x, i])); ok = o.findIndex(x => x[2] === 0); v.lees = [[v.q], ...o.map((x, i) => [x[1] + '?', i])];
    pan.innerHTML = `<div class="spreek"><div class="slot links"></div><div class="wolk"><p class="zeg" id="vr">${v.q}</p><div class="rij">${voor}${knop}</div></div></div><div class="kaarten ${v.t === 'plaat' ? '' : 'tk'}">${o.map((x, i) => `<button class="kaart keus ${v.t === 'plaat' ? '' : v.t === 'getal' ? 't g' : 't'}" data-i="${i}">${v.t === 'plaat' ? `<img src="${foto[x[0]]}" alt="">` : ''}<span>${x[1]}</span></button>`).join('')}</div><div id="fb" hidden></div>`;
    v.lees = v.lees.map(([t, i]) => [t, i == null ? $('vr') : pan.querySelectorAll('.kaart span')[i]]);
  } else { zetScherm('beeld'); $('hoor').disabled = false; $('vorig').disabled = $('vooruit').disabled = true; $('weer').disabled = v.t === 'waar'; const K = v.t === 'punt' ? [['b', 'Blauw'], ['o', 'Oranje']] : mc ? mc.map(x => ['w', x[0]]) : TIK ? [] : v.o ? v.o.map(x => ['w', x]) : [['w', 'Waar'], ['w', 'Niet waar']]; ok = mc ? mc.findIndex(x => x[1] === 0) : v.a; if (mc || TIK) $('weer').disabled = true;
    pan.innerHTML = `<div class="slot hoek"></div><p class="zeg" id="vr">${qh}</p><div class="rij ${mc ? 'stapel' : ''} ${v.t === 'ref' || v.t === 'keus2' && v.o.length === 3 ? 'drie' : ''}" id="keuzes">${K.map(([c, t], i) => `<button class="kleur keus ${c}" data-i="${i}">${t}</button>`).join('')}</div><div class="rij" id="hulp">${knop}</div><div id="fb" hidden></div>`; v.lees = [[qh, $('vr')]]; if (mc) v.lees.push(...mc.map((x, i) => [x[0] + '?', pan.querySelectorAll('.keus')[i]])); } voorlaad([v.why, v.h]);
  plaatsLucky(); const kn = [...pan.querySelectorAll('.keus')]; let gedaan = false;
  if (TIK) ({ tik: tikVraag, vak: vakVraag, plaats: plaatsVraag })[v.t](b, v, (...a) => klik(...a)); else if (!plaat) { const sc = M.scenes[v.s]; beginStand(v.bord || sc.bord || (/^toss/.test(v.s) ? [0, 0] : null)); if (v.t === 'waar' || mc) { const rond = () => { if (b !== beurt) return; if (!v.tot && sc.lus) return speel(v.s, sc.start ?? sc.lus[0], Infinity); speel(v.s, sc.begin, v.tot || sc.vraag, async () => { await wacht(1700); rond(); }); }; rond(); } else { const af = () => { speel(v.s, sc.begin, sc.vraag, () => { if (b === beurt && !gedaan) kn.forEach(k => k.disabled = false); }); }; kn.forEach(k => k.disabled = true); af(); $('weer').onclick = () => { if (!gedaan) af(); else speel(v.s, sc.begin, sc.eind); }; } }
  $(plaat ? 'luister' : 'hoor').onclick = () => { klank(); lees(v.lees, true); }; if (!tip('hint', vraag)) lees(v.lees);
  $('hint').onclick = () => { klank(); wissel(v.h); };
  kn.forEach(k => k.onclick = () => klik(+k.dataset.i, +k.dataset.i === ok));
  async function klik(i, goed) {
    if (gedaan) return; gedaan = true; zwijg(); const lof = LOF[Math.floor(Math.random() * 4)]; hint();
    kn.forEach((q, j) => { q.disabled = true; q.classList.toggle('ja', j === ok); if (j === i && !goed) q.classList.add('nee'); if (j !== ok && j !== i) q.classList.add('weg', 'uit'); });
    if (v.t === 'dub') $('vr').hidden = true; const kt = pan.querySelector('.kaarten'); if (kt) kt.classList.add('kort');
    if (goed) { T.goed++; T.reeks++; const n = T.reeks % 3 === 0 ? 2 : 1; T.sh += n; P().shuttles += n; bewaar(); geluid.goed(); lucky.zet('juich'); } else { T.reeks = 0; T.fout.push(v); geluid.fout(); lucky.zet('oei'); }
    const fb = $('fb'), hulp = $('hulp'); if (hulp) hulp.hidden = true; $('hoor').disabled = true; const teken = uit => { fb.hidden = false; fb.innerHTML = `<div class="terug ${goed ? 'ja' : 'nee'}"><div${uit ? '' : ' class="lofrij"'}><b>${goed ? lof : 'Bijna!'}</b>${uit ? `<p class="zeg" id="wy">${v.why}</p>` : `<button class="stil metico" id="wrm">${IC.vraag}Waarom?</button>`}</div><div class="rij"><button class="go" id="verder">Verder${uit ? '' : '<i></i>'}</button></div></div>`; plaatsLucky(false); $('verder').onclick = volgende; };
    const volgende = () => { if (b !== beurt) return; T.k++; if (T.k < T.L.length) vraag(); else slot(); };
    teken(!goed); const sc = ['punt', 'inuit', 'ref'].includes(v.t) && M.scenes[v.s]; if (sc) speel(v.s, sc.vraag, sc.eind); if (v.t === 'stand') speel('standNa', 0, Infinity); if (v.t === 'dub') speel('dubNa', 0, M.scenes.dubNa.eind); if (sc && v.t === 'punt') { setTimeout(() => { if (b === beurt) { punt(v.a ? '+1 voor Oranje' : '+1 voor Blauw'); erbij(v.a ? 'o' : 'b'); } }, 450); }
    if (!goed) { lees([['Bijna!'], [v.why, $('wy')]]); return; }
    const duur = v.t === 'dub' ? 4600 : sc ? 3000 : vanzelfNa(S).goed; fb.querySelector('.go').style.setProperty('--ag', duur + 'ms'); let auto = true; $('wrm').onclick = () => { auto = false; teken(true); lees([[v.why, $('wy')]], true); }; lees([[lof]]); await wacht(duur); while ($('blad') || weg()) await wacht(200); if (auto && b === beurt) volgende();
  }
}
/* tik op de lege plek: beeld van boven, daarna slaat Jij de shuttle naar de plek die het kind koos */
let tikken = null;
function tikVraag(b, v, klaar) {
  const r = (a, c) => a + Math.random() * (c - a), oz = r(1, 5.1) - 3.05, ox = r(1.2, 5.8); M.scenes.plek = M.maakPlek(ox, oz); beginStand(); speel('plek', 0, Infinity); $('hoog').disabled = true; pod.boven(true); hoog = true; pod.teken(0, -1); labels(); $('podium').classList.add('tik');
  tikken = (px, py) => { if (b !== beurt) return; const p = pod.opVloer(px, py); if (!p) return; tikken = null; $('podium').classList.remove('tik'); const X = p.x, Z = p.z, binnen = X >= -.1 && X <= 6.8 && Math.abs(Z) <= 2.69, d = Math.hypot(X - ox, Z - oz);
    const [goed, why] = X <= 0 ? [false, 'Dat is jouw eigen kant. De shuttle moet over het net!'] : !binnen ? [false, 'Die plek is wel ver weg, maar buiten de lijnen. Dan is hij dus uit.'] : d < 2.6 ? [false, 'Daar staat de tegenstander te dichtbij. Zoek maar een plek die verder weg is.'] : [true, 'Deze plek is ver bij de tegenstander vandaan en binnen de lijnen.']; v.why = why; geluid.tik();
    if (X <= .15) return klaar(-1, goed); M.scenes.plekRaak = M.maakPlekRaak(ox, oz, Math.min(X, 7.6), Math.max(-3.6, Math.min(3.6, Z))); speel('plekRaak', M.scenes.plekRaak.begin, M.scenes.plekRaak.eind, () => { if (b === beurt) klaar(-1, goed); }); $('hoog').disabled = true; };
}
/* tik op het vak waar je gaat staan; daarna loopt Jij naar het goede vak */
function vakVraag(b, v, klaar) {
  M.scenes.vakV = M.maakVak(!!v.dub); beginStand([v.n, 2]); speel('vakV', 0, Infinity); $('podium').classList.add('tik');
  tikken = (px, py) => { if (b !== beurt) return; const p = pod.opVloer(px, py); if (!p || p.x < -8 || p.x > -1.2 || Math.abs(p.z) > 3.6 || Math.abs(p.z) < .06) return; tikken = null; $('podium').classList.remove('tik'); const rechts = p.z > 0; geluid.tik(); M.scenes.vakNa = M.maakVakNa(!!v.dub, !!v.a, rechts); speel('vakNa', 0, M.scenes.vakNa.eind); klaar(-1, rechts === !!v.a); };
}
/* tik op de plek waar je service landt; daarna serveert Jij daarheen en licht het goede vak op */
function plaatsVraag(b, v, klaar) {
  const n = v.n, r = n % 2 === 0; const D = v.dub, ZB = D ? 3.05 : 2.59, XB = D ? 5.94 : 6.7; M.scenes.plaats = M.maakPlaats(n, D); beginStand([n, 2]); speel('plaats', 0, Infinity); $('hoog').disabled = true; pod.boven(true); hoog = true; pod.teken(0, -1); labels(); $('podium').classList.add('tik');
  tikken = (px, py) => { if (b !== beurt) return; const p = pod.opVloer(px, py); if (!p) return; tikken = null; $('podium').classList.remove('tik'); const X = p.x, Z = p.z, e = .1, u = `${n} is ${r ? 'even' : 'oneven'}, dus je serveert van ${r ? 'rechts' : 'links'}. De service gaat schuin over het net naar het vak ${r ? 'links' : 'rechts'} aan de overkant. Dat vak is bij ${D ? 'dubbelspel breed en kort' : 'enkelspel smal en lang'}.`, kant = r ? Z <= e : Z >= -e, breed = Math.abs(Z) > ZB + e;
    const fout = X <= .1 ? 'Je service moet over het net, naar de overkant.' : X < 1.98 - e && kant && !breed ? 'Te kort! Je service moet voorbij de voorste serveerlijn komen.' : !D && breed && Math.abs(Z) < 3.05 + e && kant ? 'Te breed! Bij enkelspel telt de buitenste zijlijn niet mee.' : !kant ? 'Dit is het verkeerde vak.' : D && X > XB + e && X < 6.7 + e && !breed ? 'Te lang! Bij dubbelspel is de achterste serveerlijn de grens.' : X > XB + e || breed ? 'Die plek is buiten de lijnen.' : ''; v.why = fout ? `${fout} ${u}` : u; geluid.tik();
    if (X <= .15) return klaar(-1, false); M.scenes.plaatsRaak = M.maakPlaatsRaak(n, Math.min(X, 7.6), Math.max(-3.6, Math.min(3.6, Z)), D); speel('plaatsRaak', M.scenes.plaatsRaak.begin, M.scenes.plaatsRaak.eind, () => { if (b === beurt) klaar(-1, !fout); }); $('hoog').disabled = true; };
}
$('podium').addEventListener('click', e => { if (!tikken || e.target.closest('button')) return; const q = $('podium').getBoundingClientRect(); tikken(e.clientX - q.left, e.clientY - q.top); });
function slot() {
  nieuw(); speelt = false; zetScherm('klaar'); const n = T.fout.length, tot = T.L.length, s = T.soort, l = LESSEN[les], p = P(); T.totaal += T.sh; let kop, sub, onder, knop, na, zin, blij = !n, extra = '';
  const shut = () => `<p><span class="tel">${IC.sh}<span id="tel">0</span> shuttles verdiend</span></p>`;
  if (n && s === 'eind') { [kop, sub, onder] = ['Bijna!', `${tot - n} van de ${tot} goed`, 'Oefen nu alleen de vragen die fout gingen. Daarna maak je een nieuwe eindtoets. Alles in één keer goed? Dan krijg je je diploma!']; knop = n === 1 ? 'Oefen de foute vraag' : `Oefen de ${n} foute vragen`; na = () => toets(T.fout.slice(), 'oefen'); zin = [`${tot - n} van de ${tot} goed.`, onder]; }
  else if (n) { [kop, sub, onder] = ['Bijna klaar!', `${tot - n} van de ${tot} goed`, s === 'oefen' ? 'Oefen de vragen die fout gingen nog een keer.' : 'Oefen nu alleen de vragen die fout gingen. Heb je die goed, dan ben je klaar.']; knop = n === 1 ? 'Oefen de foute vraag' : `Oefen de ${n} foute vragen`; na = () => toets(T.fout.slice(), s); zin = [`${tot - n} van de ${tot} goed.`, onder]; }
  else if (s === 'oefen') { [kop, sub, onder] = ['Goed geoefend!', 'Nu maak je een nieuwe eindtoets.', 'Weer twaalf vragen. Alles in één keer goed? Dan krijg je je diploma!']; knop = 'Nieuwe eindtoets'; na = eindtoets; zin = ['Goed geoefend! Nu maak je een nieuwe eindtoets.']; }
  else if (s === 'eind') { const nw = !p.passed[nv]; if (nw) { p.passed[nv] = true; p.unlock = Math.max(p.unlock || 1, nv + 1); p.passedAt[nv] = vandaag(); T.totaal += 12; p.shuttles += 12; } bewaar(); [kop, sub, onder] = ['Foutloos!', NIV[nv + 1] ? `Je hebt niveau ${nv} gehaald!` : 'Je hebt alle niveaus gehaald!', shut()]; knop = 'Bekijk je diploma'; na = diploma; zin = NIV[nv + 1] ? [`Foutloos! Je hebt niveau ${nv} gehaald. Niveau ${nv + 1} is open!`, `Je hebt ${T.totaal} shuttles verdiend.`] : [`Foutloos! Je hebt niveau ${nv} gehaald.`, 'Je hebt alle niveaus gehaald!', `Je hebt ${T.totaal} shuttles verdiend.`]; }
  else { const nw = !p.lessons[l.id]; p.lessons[l.id] = true; if (nw) { T.totaal += 3; p.shuttles += 3; } bewaar(); const v = volgendeLes(); [kop, sub, onder] = ['Foutloos!', `Les ${les + 1} is klaar: ${l.t.toLowerCase().replace(/[?.]$/, '')}.`, shut()]; if (v >= 0) { nodig(LESSEN[v]); knop = `Les ${v + 1}: ${LESSEN[v].t}`; na = () => openLes(v); zin = ['Foutloos!', ...(v === les + 1 ? ['De volgende les is open.'] : []), `Je hebt ${T.totaal} shuttles verdiend.`]; } else { knop = 'Naar de eindtoets'; na = eindtoets; zin = ['Foutloos!', 'Alle lessen zijn klaar.', 'Nu mag je de eindtoets maken!']; } }
  lucky.zet(blij ? 'juich' : 'uitleg'); const totaal = T.totaal;
  pan.innerHTML = `<div><h1>${kop}</h1><p class="sub">${sub}</p></div><div class="slot groot"></div><div class="kolom">${onder.startsWith('<') ? onder : `<p class="zeg">${onder}</p>`}<button class="go" id="na">${knop}</button><button class="stil metico" id="naar">${IC.huis}Naar het menu</button></div>`;
  plaatsLucky(); lees(zin.map(z => [z])); $('na').onclick = () => { klank(); na(); }; $('naar').onclick = route; if (blij) { geluid.feest(); if ($('tel')) { let i = 0; const b = beurt, tk = () => { if (b !== beurt || !$('tel')) return; $('tel').textContent = i; if (i++ < totaal) setTimeout(tk, 90); else if (totaal) kaching(.4); }; tk(); } if (s !== 'oefen') snippers(); }
}
function snippers() { if (rustig) return; for (let j = 0; j < 46; j++) { const s = document.createElement('i'); s.className = 'snip'; s.style.cssText = `left:${Math.random() * 100}%;background:${['#f58220', '#ffd34d', '#fff', '#5b8cff', '#35cf7c'][j % 5]};--d:${2.2 + Math.random() * 2}s;--w:${Math.random() * .9}s;--x:${Math.random() * 120 - 60}px;--r:${Math.random() * 900 - 450}deg`; app.append(s); setTimeout(() => s.remove(), 5400); } }
function diploma() {
  nieuw(); veeg(); speelt = false; zetScherm('klaar'); lucky.zet('juich'); const d = P().passedAt[nv], vg = NIV[nv + 1], dt = (d ? new Date(d + 'T12:00') : new Date()).toLocaleDateString('nl-NL', { day: 'numeric', month: 'short', year: 'numeric' });
  pan.innerHTML = `<div class="dipl"><img src="logo.png" alt="Luck Raeck"><h1>Shuttle-diploma</h1><span>Dit diploma is voor</span><b class="wie" style="font-size:min(${Math.max(20, Math.round(520 / Math.max(6, S.current.length)))}px,48px,13vw)">${esc(S.current)}</b><span class="niv">Niveau ${nv} · ${NAAM} · foutloos gehaald</span><div class="tekens"><div><i>${dt}</i>datum</div><div>speler</div><div>trainer</div></div></div><div class="slot groot"></div><div class="kolom"><p class="zeg">Laat je diploma zien aan je trainer!</p><div class="rij dkn"><button class="stil metico" id="dbw">${IC.bewaar}Bewaren</button><button class="stil metico" id="dpr">${IC.print}Printen</button></div>${vg ? `<button class="go" id="vgn">Naar niveau ${nv + 1}</button>` : ""}<button class="${vg ? "stil" : "go"} metico" id="naar">${IC.huis}Naar het menu</button></div>`; plaatsLucky(); $('naar').onclick = route; if (vg) $('vgn').onclick = () => { klank(); zetNiveau(nv + 1); route(); }; snippers();
  /* het plaatje alvast maken: delen en printen mag alleen direct na een tik */
  const plaat = maakDiploma({ naam: S.current, niveau: nv, titel: NAAM, datum: (d ? new Date(d + 'T12:00') : new Date()).toLocaleDateString('nl-NL', { day: 'numeric', month: 'long', year: 'numeric' }) }); plaat.catch(() => { });
  const doe1 = (id, f) => { const k = $(id); k.onclick = async () => { k.disabled = true; let b, r = 'toon'; try { b = await plaat; r = await f(b); } catch (e) { } if (!k.isConnected) return; k.disabled = false; if (r === 'toon') diplomaBeeld(b, id === 'dpr'); }; };
  doe1('dbw', b => bewaarBeeld(b, `shuttle-diploma-niveau-${nv}.png`)); doe1('dpr', b => printBeeld(b, `shuttle-diploma-niveau-${nv}.png`));
}
/* kan bewaren of printen hier niet vanzelf, dan staat het diploma groot in beeld om vast te houden */
function diplomaBeeld(blob, printen) {
  if ($('blad')) return; zwijg(); blad0 = performance.now(); const b = document.createElement('div'), u = blob && URL.createObjectURL(blob); b.id = 'blad'; b.className = 'dgroot';
  b.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Je diploma"><h2>${blob ? 'Je diploma' : 'Dat lukt nu niet'}</h2>${blob ? `<img src="${u}" alt="Diploma niveau ${nv} voor ${esc(S.current)}"><p class="zeg">${matchMedia('(pointer: coarse)').matches ? 'Houd je vinger op het diploma. Dan kun je het bewaren.' : 'Klik met de rechtermuisknop op het diploma. Dan kun je het bewaren.'}${printen ? ' Daarna kun je het printen.' : ''}</p>` : '<p class="zeg">Maak een schermafbeelding van je diploma.</p>'}<button class="go" id="dk">Klaar</button></div>`;
  app.append(b); $('dk').focus({ preventScroll: true }); $('dk').onclick = () => { b.remove(); if (u) URL.revokeObjectURL(u); stilMs += performance.now() - blad0; blad0 = 0; };
}
/* Wil je stoppen? Zolang dit blad open is, staan beeld, stem en klok stil. ander = [knop, functie] voor een tweede uitweg */
let blad0 = 0, stilMs = 0; const klokNu = () => (blad0 || performance.now()) - stilMs;
function stopVraag(zin, menu = route) {
  if ($('blad')) return; zwijg(); blad0 = performance.now(); const b = document.createElement('div'); b.id = 'blad';
  b.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Stoppen"><h2>Wil je stoppen?</h2><p class="zeg">${zin}</p><button class="go" id="sn">Doorgaan</button><div class="rij"><button class="stil metico" id="sj">${IC.huis}Menu</button></div></div>`;
  const dicht = () => { b.remove(); stilMs += performance.now() - blad0; blad0 = 0; }; app.append(b); $('sn').focus({ preventScroll: true });
  $('sn').onclick = () => { dicht(); klank(); const l = $('luister'); if (stem.aan && l && l.offsetParent) l.click(); }; $('sj').onclick = () => { dicht(); menu(); };
}
$('weer').innerHTML = IC.kijk + '<small>Beeld</small>'; $('hoor').innerHTML = IC.hoor + '<small>Geluid</small>'; $('vorig').innerHTML = IC.terug + '<small>Terug</small>'; $('vooruit').innerHTML = IC.terug.replace('M15 5l-7 7 7 7', 'M9 5l7 7-7 7') + '<small>Vooruit</small>'; $('stop').innerHTML = IC.huis + '<small>Menu</small>'; $('stop').onclick = () => { if (spelen && spelen.bezig) return spelen.stop(); if (T && T.k > 0) return stopVraag('Dan begin je de volgende keer weer bij de eerste vraag. Je shuttles houd je.'); route(); }; $('stem').onclick = () => { klank(); zetStem(!stem.aan); S.auto = stem.aan; bewaar(); }; zetStem(S.auto !== false);

/* ---------- beeldlus, met stille aanpassing aan tragere toestellen ---------- */
let vorig = 0, meet = [], over = 90, trap = 0, traag = 0, fps0 = 0, vast = false;
function past(e) { if (!(e > 0) || e > .25) { meet = []; over = 30; return; } if (over > 0) { over--; return; } meet.push(e); if (meet.length < 100) return; const m = meet.sort((a, b) => a - b)[50], f = 1 / m; meet = []; if (f > 45 || vast) { traag = 0; return; }
  const zet = () => { pod.spiegel(trap < 1); pod.R.setPixelRatio(trap < 2 ? pod.dpr : trap < 3 ? Math.min(pod.dpr, 1.4) : 1); lucky.R.setPixelRatio(trap < 2 ? pod.dpr : 1.25); over = 60; }; if (trap && f < fps0 * 1.12) { vast = true; trap--; zet(); } else if (++traag > 1 && trap < 3) { traag = 0; fps0 = f; trap++; zet(); } }
/* wakker worden: na de slaapstand (of een andere app) kan het doek leeg zijn zonder dat de telefoon dat meldt.
   Dan meteen opnieuw tekenen, en was de app langer weg, dan ook nieuwe tekenaars maken. Een stilstaand beeld wordt elke seconde ververst. */
let wegSinds = 0, wakker = 0, vernieuw = false, laatst = 0, rust0 = 0;
const slaapIn = () => { if (!wegSinds) wegSinds = Date.now(); }, wordWakker = () => { if (document.hidden) return; const weg = wegSinds ? Date.now() - wegSinds : 0; wegSinds = 0; const nu = performance.now(); wakker = nu + 2500; if (weg > 900) { vernieuw = true; pogingen = 0; kijkOp = [nu + 600, nu + 2000, nu + 5000]; noteer('wakker na ' + Math.round(weg / 1000) + ' s' + (pod && pod.R.getContext().isContextLost() ? ', doek kwijt' : '')); } };
document.addEventListener('visibilitychange', () => document.hidden ? slaapIn() : wordWakker()); addEventListener('pagehide', slaapIn);
/* is de app niet in beeld, of ligt de telefoon op zijn kant? Dan wacht alles: de stem, het beeld, de klok en het vanzelf doorgaan */
const ligt = matchMedia('(orientation: landscape) and (max-height: 500px) and (pointer: coarse)'), draait = () => ligt.matches && !(document.activeElement && document.activeElement.matches('input,textarea'));
/* Lucy kantelt een telefoon van liggend naar rechtop. Ze krijgt een eigen doek, zodat de app eronder precies zo blijft staan; lukt dat niet, dan blijft het plaatje staan */
let kantelUit = null;
function kantelAan(vak) {
  let L = null, uit = false, oud = 0; const doek = document.createElement('canvas'), stop = () => { uit = true; kantelUit = null; if (L) try { L.R.dispose(); L.R.forceContextLoss(); } catch (e) { } }; kantelUit = stop;
  setTimeout(() => { if (uit) return; try { L = new Lucky(doek, omgeving); if (L.R.getContext().isContextLost()) throw 0; } catch (e) { L = null; return; } L.rustig = rustig; L.zet('kantel'); L.maat(vak.clientWidth, vak.clientHeight); L.teken(.02); vak.replaceChildren(doek);
    const lus = nu => { if (uit) return; requestAnimationFrame(lus); if (document.hidden) { oud = nu; return; } L.herstel(performance.now()); L.maat(vak.clientWidth, vak.clientHeight); L.teken(oud ? Math.min((nu - oud) / 1000, .05) : 0); oud = nu; }; requestAnimationFrame(lus); window.APP.kantel = L; }, 30);
}
let stond = false, klokStil = false, stemStil = false; function weg() { return document.hidden || draait(); }
function kijkWeg() {
  const d = draait(); if (d && !$('draai')) { const e = document.createElement('div'); e.id = 'draai'; e.setAttribute('role', 'alert'); e.innerHTML = '<div class="lucy"><img src="lucy-draai.png" alt=""></div><div><h2>Draai je telefoon</h2><p>Houd je telefoon rechtop. Dan kun je alles goed zien.</p></div>'; document.body.append(e); kantelAan(e.firstChild); } else if (!d && $('draai')) { $('draai').remove(); if (kantelUit) kantelUit(); }
  const w = weg(); if (w === stond) return; stond = w;
  if (w) { if (!blad0) { blad0 = performance.now(); klokStil = true; } if (stem.golf) { stemStil = stem.id; stem.pl.pause(); } }
  else { if (klokStil) { klokStil = false; stilMs += performance.now() - blad0; blad0 = 0; } if (stemStil && stemStil === stem.id) stem.pl.play().catch(() => { const f = stem.pl.onpause; zwijg(); if (f) f(); }); stemStil = false; }
}
document.addEventListener('visibilitychange', kijkWeg); addEventListener('pageshow', kijkWeg); ligt.addEventListener('change', kijkWeg); document.addEventListener('focusout', () => setTimeout(kijkWeg, 300)); setTimeout(kijkWeg, 0); addEventListener('pageshow', wordWakker); addEventListener('focus', wordWakker);
/* logboekje voor het testen: te zien bij Instellingen */
let blog = []; try { blog = JSON.parse(localStorage.getItem('ss-beeldlog') || '[]'); } catch (e) { } const noteer = x => { blog.push(new Date().toTimeString().slice(0, 8) + ' ' + x); blog = blog.slice(-8); try { localStorage.setItem('ss-beeldlog', JSON.stringify(blog)); } catch (e) { } };
/* de telefoon gaf het doek zelf terug: vertrouw het niet, maak een nieuw */
addEventListener('beeldterug', () => { noteer('doek terug'); vernieuw = true; rust0 = -1e9; });
/* na het wakker worden een paar keer kijken of er echt beeld is; zo niet, dan opnieuw opbouwen */
let kijkOp = [], pogingen = 0;
const controle = () => { const nu = performance.now(); if (!kijkOp.length || nu < kijkOp[0]) return; kijkOp.shift(); pod.teken(tijd, 0); const l = pod.leeg(); noteer('controle: ' + (l ? 'LEEG' : 'beeld')); if (l && pogingen++ < 6) { vernieuw = true; rust0 = -1e9; kijkOp = [nu + 900, nu + 2500]; } };
function stap(dt) {
  /* laat de telefoon het 3D-beeld los, dan bouwen we het vanzelf opnieuw op */
  { const nu = performance.now(), dwing = vernieuw && !!M && nu - rust0 > 5000; if (vernieuw && M) { vernieuw = false; if (dwing) rust0 = nu; } if (lucky) lucky.herstel(nu, dwing); if (pod && pod.herstel(nu, dwing)) { noteer('nieuw doek'); if (scherm === 'beeld' && cur) { pod.teken(tijd, -1); labels(); } else if (spelen && spelen.bezig) labels(); else if (scherm === 'route' && LESSEN.some(l => !foto[l.foto])) route(); } }
  if (stem.golf) { const e = stem.env.get(stem.golf), v = e ? e[Math.floor(stem.pl.currentTime * 40)] || 0 : .35 + .35 * Math.sin(performance.now() / 55); lucky.praat += ((v || .05) - lucky.praat) * Math.min(1, dt * 26); } else lucky.praat *= Math.max(0, 1 - dt * 14); if (lucky.praat < .02) lucky.praat = 0;
  if (!kantelUit) lucky.teken(dt); if (scherm !== 'beeld' || !cur || blad0) return; const mt = pod.maat(); if (speelt) { const v0 = tijd; tijd += dt * (cur.traag ? cur.traag(tijd) : 1); if (cur.klap && v0 < cur.klap && tijd >= cur.klap) geluid.klap(); if (cur.lus && tijd >= cur.lus[1]) tijd -= cur.lus[1] - cur.lus[0]; if (tijd >= stopOp) { tijd = stopOp; speelt = false; const f = bijStop; bijStop = null; if (f) f(); } pod.teken(tijd, mt ? -1 : dt); if (tekst && tijd > tekst[0] && !$('punt').classList.contains('aan')) { punt(tekst[1]); if (tekst[2] && !cur.stand) erbij(tekst[2]); } labels(); } else { const nu = performance.now(); if (mt || nu < wakker || nu - laatst > 1000) { laatst = nu; pod.teken(tijd, mt ? -1 : 0); labels(); } if (spelen && spelen.mikt && !mt) { pod.teken(tijd, dt); labels(); } }
  if (kijkOp.length) controle();
}
function lus(nu) { requestAnimationFrame(lus); const e = vorig ? (nu - vorig) / 1000 : 0; vorig = nu; if (e > 2.5 && window.APP.klaar && !vernieuw && nu - rust0 > 5000) { vernieuw = true; const w = performance.now(); wakker = w + 2500; pogingen = 0; kijkOp = [w + 600, w + 2000, w + 5000]; noteer('stil gestaan ' + Math.round(e) + ' s'); } stap(Math.min(e, .05)); if (scherm === 'beeld' && speelt) past(e); else { meet = []; over = 20; } }
/* een stand (20 – 20) blijft altijd op één regel staan */
const heel = w => { const L = document.createTreeWalker(w, NodeFilter.SHOW_TEXT); for (let n = w.nodeType === 3 ? w : L.nextNode(); n; n = L.nextNode()) if (/\d [–-] \d/.test(n.data)) n.data = n.data.replace(/(\d) ([–-]) (?=\d)/g, '$1\u00a0$2\u00a0'); };
new MutationObserver(R => R.forEach(r => r.type === 'characterData' ? heel(r.target) : r.addedNodes.forEach(heel))).observe(pan, { childList: true, subtree: true, characterData: true });
{ const o = new MutationObserver(() => S.big && pasLetters()); o.observe(pan, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden'] }); o.observe($('podium'), { childList: true }); addEventListener('resize', () => S.big && pasLetters()); }
addEventListener('resize', () => plaatsLucky(false)); new ResizeObserver(() => plaatsLucky(false)).observe(pan);

window.APP = { get spelen() { return spelen; }, get rond() { return rond; }, geluid, leidRond, start, intro, get lucky() { return lucky; }, route, uitleg: (l, i) => { les = l; uitleg(i); }, vraag, toets, eindtoets, diploma, slot, stap, maakInUit, niveau: n => { zetNiveau(n); }, tik: (x, y) => tikken && tikken(x, y), maakFoto, get staat() { return { scherm, tijd, speelt, les, soort: T && T.soort, k: T && T.k, n: T && T.L.length, fout: T && T.fout.length, trap, p: P() }; }, get v() { return T && T.L[T.k]; }, get M() { return M; }, get pod() { return pod; }, get LESSEN() { return LESSEN; }, stem, proef: { maakStandVraag, maakDubVraag, maakInUit, opnames, metKeuze, lees }, wis() { S = { profiles: {}, current: null, auto: true }; bewaar(); }, open(v) { alles = v; } };
await Promise.race([document.fonts.load('40px "Lilita One"'), wacht(1500)]).catch(() => { });
lucky = new Lucky($('lucky'), omgeving); lucky.rol.bijDraai = () => geluid.zoef(); if (S.auto == null) S.auto = true; const meteen = S.nosplash && S.current && S.profiles[S.current]; if (!meteen) start(); requestAnimationFrame(lus); await wacht(60);
const logo = await new Promise(r => { const i = new Image(); i.onload = () => r(i); i.onerror = () => r(null); i.src = 'logo.png'; }); await wacht(20);
pod = await maakPodium($('podium'), logo); await wacht(20); M = maakScenes(pod.spelers); pod.maat(); pod.score(4, 2); pod.zetBord(() => geluid.tik()); pod.kies(M.scenes.rally, M.scenes.rally.lus[0]); await wacht(20);
maakSpel(); if (S.current && S.profiles[S.current]) zetNiveau(hoogste());
for (const l of LESSEN) { maakFoto(l.foto); await wacht(10); }
nodig(); window.APP.klaar = true; if (straks) straks(); else if (meteen) route();

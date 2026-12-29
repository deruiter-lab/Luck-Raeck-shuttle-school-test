/* Spelen: het overzicht met de wedstrijd en de negen trainingen, en alles wat die twee samen gebruiken */
import { vanzelfNa } from './instellingen.js';
import { mikken } from './spel3d.js';
import { TRAININGEN, VOLGORDE, maakTraining } from './trainingen.js';
import { maakWedstrijd } from './wedstrijd.js';
export const STOP = { stop: 1 };
const RACKET = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><ellipse cx="14.5" cy="8.6" rx="5.6" ry="6.6" transform="rotate(38 14.5 8.6)"/><path d="M10.2 13.8L4 20.5M12 5.5l6 5M10.5 9l5.5 4.5M17.5 5l-6 7.5"/></svg>', KLOK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round"><circle cx="12" cy="13" r="8"/><path d="M12 8.5V13l3 2M9.5 2.5h5"/></svg>', VINK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 12.5l5 5 10-11"/></svg>';
const plat = t => String(t).replace(/<[^>]+>/g, '');

export function maakSpelen(h) {
  const { $, app, pan, IC, P, bewaar } = h, kies1 = L => L[Math.floor(Math.random() * L.length)];
  let b = 0, bezig = false, ph = 0;
  /* wacht op iets, en stop als het kind ondertussen is weggegaan */
  const w8 = async p => { const q = b, r = await p; while (($('blad') || h.weg()) && bezig && q === b) await new Promise(k => setTimeout(k, 150)); if (!bezig || q !== b || h.beurt() !== q) throw STOP; return r; }, rust = ms => w8(new Promise(r => setTimeout(r, ms)));
  const begin = () => { b = h.nieuw(); bezig = true; ph = 0; pan.style.minHeight = ''; h.zetScherm('beeld'); app.classList.add('spel'); $('weer').disabled = $('hoor').disabled = $('vorig').disabled = $('vooruit').disabled = true; score(null); $('chips').innerHTML = ''; };
  const eind = () => { bezig = false; app.classList.remove('spel'); pan.style.minHeight = ''; score(null); mik(null); getal(null); $('chips').innerHTML = ''; h.pod().zetTegen('gewoon'); h.zetTik(null); h.namen('Jij', 'De ander'); };
  const start = f => { begin(); f().catch(e => { if (e !== STOP) { console.error(e); } }); };
  /* het paneel wordt tijdens een spel alleen hoger, nooit lager: zo blijft het 3D-beeld rustig staan */
  const hoogte = () => { if (matchMedia('(min-width:820px) and (min-aspect-ratio:11/10)').matches) return; pan.style.minHeight = ''; ph = Math.max(ph, pan.offsetHeight); pan.style.minHeight = Math.min(ph, innerHeight * .56) + 'px'; };
  addEventListener('resize', () => { ph = 0; pan.style.minHeight = ''; });

  /* speel een scène af; belooft dat hij klaar is */
  const toon = (sc, van, tot, naam = 'spel') => { h.M().scenes[naam] = sc; return w8(new Promise(r => h.speel(naam, van, tot, r))); }, laat = (sc, van = 0, naam = 'spel') => { h.M().scenes[naam] = sc; h.speel(naam, van, Infinity, null); }, tot = t => w8(new Promise(r => h.verder(t, r)));
  /* stand boven in beeld, met de shuttle bij wie serveert */
  function score(s) { const e = $('score'); e.hidden = !s; if (!s) return; const oud = e.dataset.s, nu = s.a + '-' + s.b; e.dataset.s = nu; e.innerHTML = `<span class="sb">${s.na}<b>${s.a}</b></span><i class="${s.srv === 'b' ? 'l' : 'r'}" aria-label="${s.srv === 'b' ? s.na : s.nb} serveert">${IC.sh}</i><span class="so"><b>${s.b}</b>${s.nb}</span>`; if (oud && oud !== nu) e.animate([{ transform: 'translateX(-50%) scale(1.16)' }, { transform: 'translateX(-50%)' }], { duration: 380 }); h.pod().score(s.a, s.b); }
  /* groot zwevend cijfer boven de andere helft */
  function getal(n, label = '', k = '') { const e = $('getal'); e.hidden = n == null; if (n != null) { e.className = k; e.innerHTML = `<small>${label}</small><b>${n}</b>`; } }
  /* ronde knoppen op de vloer: [{x, z, v, naam}] */
  let mikL = null; function plaatsMik() { if (!mikL) return; [...$('mik').children].forEach((el, i) => { const p = h.pod().opScherm(h.pod().punt(mikL[i].x, .02, mikL[i].z)); el.style.left = p.x + 'px'; el.style.top = p.y + 'px'; }); }
  function mik(L, klik) { mikL = L; mikken.aan = !!L; app.classList.toggle('mikt', !!L); $('mik').innerHTML = L ? L.map((m, i) => `<button data-i="${i}" aria-label="${m.naam}"></button>`).join('') : ''; if (L) { [...$('mik').children].forEach(el => el.onclick = e => { e.stopPropagation(); klik(L[+el.dataset.i].v); }); plaatsMik(); } }

  /* even alleen kijken */
  function kijk(txt) { pan.innerHTML = `<div class="slot hoek"></div><p class="zeg mid" id="vr">${txt}</p>`; h.lucky().zet('uitleg'); hoogte(); h.plaatsLucky(false); h.lees([[plat(txt), $('vr')]]); }
  /* een vraag: K = [{v, t, s}] (waarde, tekst, onderschrift). o: hint, vorm ('twee','drie','rij6','stapel'), mik, vak, terug, noem, lees */
  function vraag(q, K, o = {}) {
    const t0 = h.klokNu(), vorm = o.vorm || (K.length === 2 ? 'twee' : K.some(k => plat(k.t).length > 15) ? 'stapel' : 'drie');
    return w8(new Promise(klaar => {
      pan.innerHTML = `<div class="slot hoek"></div><p class="zeg" id="vr">${q}</p>${K.length ? `<div class="kn ${vorm}" id="keuzes">${K.map((k, i) => `<button class="kleur keus ${k.k || 'w'}" data-i="${i}"><span>${k.t}</span>${k.s ? `<small>${k.s}</small>` : ''}</button>`).join('')}</div>` : ''}${o.hint || o.terug ? `<div class="rij" id="hulp">${o.hint ? `<button class="rond" id="hint" aria-label="Hint van Lucy">${IC.lamp}</button>` : ''}${o.terug ? `<button class="stil" id="anders">${o.terug}</button>` : ''}</div>` : ''}`;
      h.lucky().zet('denk'); hoogte(); h.plaatsLucky(false); const kn = [...pan.querySelectorAll('.keus')], Z = [[o.lees || q, $('vr')], ...(o.noem === false ? [] : K.map((k, i) => [plat(k.t) + '?', kn[i]]))];
      $('hoor').disabled = false; const done = v => { $('hoor').disabled = true; h.hint(); mik(null); h.zetTik(null); h.zwijg(); h.klank(); klaar({ v, s: (h.klokNu() - t0) / 1000 }); };
      kn.forEach(k => k.onclick = () => done(K[+k.dataset.i].v)); if (o.mik) mik(o.mik, done); if (o.vak) h.zetTik((px, py) => { const p = h.pod().opVloer(px, py); if (p) { const v = o.vak(p); if (v != null) { h.geluid.tik(); done(v); } } });
      if ($('anders')) $('anders').onclick = () => done('terug'); $('hoor').onclick = () => { h.klank(); h.lees(Z, true); }; h.lees(Z);
      if (o.hint) $('hint').onclick = () => { h.klank(); h.wissel(o.hint); };
      if (o.klok) o.klok(t0);
    }));
  }
  /* antwoord: goed gaat vanzelf verder, fout wacht op een tik */
  function reactie(goed, kop, txt = '', { knop = goed === true ? '' : 'Verder', duur = txt ? 1900 : vanzelfNa(h.S).goed, info = false, stil = false } = {}) {
    h.lucky().zet(info ? 'uitleg' : goed ? 'juich' : 'oei'); if (!info && !stil) goed ? h.geluid.goed() : h.geluid.fout();
    pan.innerHTML = `<div class="slot hoek"></div><div class="terug ${info ? 'info' : goed ? 'ja' : 'nee'}"><div><b>${kop}</b>${txt ? `<p class="zeg" id="wy">${txt}</p>` : ''}</div></div><div class="rij">${`<button class="go" id="verder">${knop || 'Verder'}${knop ? '' : '<i></i>'}</button>`}</div>`;
    if (!knop) pan.querySelector('.go').style.setProperty('--ag', duur + 'ms'); hoogte(); h.plaatsLucky(false); h.lees([[plat(kop)], ...(txt ? [[txt.replace(/<br>/g, ' '), $('wy')]] : [])]);
    return w8(new Promise(r => { $('verder').onclick = () => { h.klank(); h.zwijg(); r(); }; if (!knop) setTimeout(r, duur); }));
  }
  const verdien = n => { P().shuttles += n; bewaar(); };
  const duel = () => { const p = P(); if (!p.duel) p.duel = { played: 0, won: 0 }; if (!p.duel.train) p.duel.train = {}; return p.duel; };
  const chips = L => { $('chips').innerHTML = L.map(([k, t, over]) => `<span class="${over ? 'over' : ''}">${{ reeks: VINK, tijd: KLOK }[k]}${t}</span>`).join(''); };
  const tijdT = s => { s = Math.round(s); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  /* dezelfde menuknop als boven in een les, en de twee uitwegen onder een uitslag */
  const menuKnop = `<button class="knopje menu" id="menu" aria-label="Naar het menu">${IC.huis}<small>Menu</small></button>`;
  const uitwegen = `<div class="rij"><button class="stil metico" id="menu">${IC.huis}Menu</button></div>`, zetUitwegen = () => { $('menu').onclick = () => { h.klank(); overzicht(); }; };
  const X = { menuKnop, uitwegen, zetUitwegen, h, w8, rust, start, eind, toon, laat, tot, score, getal, vraag, kijk, reactie, verdien, duel, chips, tijdT, kies1, plat, plaatsMik, overzicht };
  const training = maakTraining(X), wedstrijd = maakWedstrijd(X);
  const open = id => h.nivOpen(TRAININGEN[id].nv);

  /* plaatjes voor de tegels, pas gemaakt als ze nodig zijn */
  function plaatje(k) { const f = h.foto; if (f[k]) return f[k]; const F = h.M().fotos; if (!F[k]) { const s = training.fotos()[k]; if (!s) return ''; F[k] = s; } h.maakFoto(k); return f[k]; }
  function overzicht() {
    eind(); h.nieuw(); h.veeg(); h.zetScherm('spelen'); h.lucky().zet('sport'); const p = P(), d = duel(), mo = h.nivOpen(3), st = id => (d.train[id] || {}).stars || 0;
    pan.innerHTML = `${h.kopTabs('spelen')}<div class="tabblad" role="tabpanel"><div class="nu"><div class="slot links"></div>${h.hoofdknop('duel', mo ? RACKET : IC.slot, mo ? d.played ? `${d.won} van de ${d.played} gewonnen` : 'Kies zelf je slagen' : 'Open vanaf niveau 3', 'Wedstrijd', !mo)}</div>
    <div class="tegels spt">${VOLGORDE.map(id => { const t = TRAININGEN[id], o = open(id); return `<button class="tegel ${o ? '' : 'dicht'}" data-id="${id}" aria-label="${t.kort}${o ? `, ${st(id)} van 3 sterren` : `, open vanaf niveau ${t.nv}`}"><img src="${plaatje(t.foto) || ''}" alt=""><span>${t.kort}</span>${o ? `<u class="st">${[1, 2, 3].map(i => `<i class="${i <= st(id) ? 'aan' : ''}">${IC.ster}</i>`).join('')}</u>` : `<small>Vanaf niveau ${t.nv}</small><em>${IC.slot}</em>`}</button>`; }).join('')}</div></div>`;
    h.tabsKlaar(); h.plaatsLucky(false); $('duel').onclick = () => { h.klank(); mo ? wedstrijd.keuze() : h.meld('De wedstrijd gaat open als je bij niveau 3 bent.'); };
    pan.querySelectorAll('.tegel').forEach(k => k.onclick = () => { h.klank(); const id = k.dataset.id; open(id) ? training.start(id) : h.meld(`Deze training gaat open als je bij niveau ${TRAININGEN[id].nv} bent.`); });
    h.tip('spelen', () => { h.lucky().zet('sport'); h.plaatsLucky(false); });
  }
  X.open = open;
  return { overzicht, training: training.start, wedstrijd, get bezig() { return bezig; }, get mikt() { return !!mikL; }, stop() { h.stopVraag(`${wedstrijd.speelt() ? 'Dan telt deze wedstrijd niet mee.' : 'Dan begint deze training de volgende keer opnieuw.'} Je shuttles houd je.`, overzicht); }, eind, plaatsMik, X, RACKET };
}
export { RACKET };

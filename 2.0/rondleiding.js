/* Uitleg van Lucy. Bij de eerste start stelt ze zich voor en vraagt ze of ze de app moet uitleggen (BEGIN).
   Zegt het kind ja, dan komt elk stukje pas op het moment dat het nodig is (MOMENT; wat nog moet komen staat in tips in het profiel).
   STAPPEN is de hele uitleg achter elkaar, bij Instellingen.
   zin = tekst die op het scherm staat en wordt voorgelezen, op = wat er wordt aangewezen, rijen = [plaatje, zin] */
export const STAPPEN = [
  { vol: 1, lucky: 'groet', kop: 'Hoi!', zin: ['Ik ben Lucy, en ik help je namens Luck Raeck.', 'In deze app ben ik er altijd voor je.', 'Samen leren we alle regels van badminton, stapje voor stapje.', 'Kijk maar mee, dan laat ik je zien hoe alles werkt.'] },
  { op: '#nu', lucky: 'wijsvertel', zin: ['Tik op de oranje knop om je les te beginnen.', 'Eerst leg ik iets uit, en daarna krijg je een paar vragen.'] },
  { lucky: 'vertelhint', kop: 'In een les help ik je', rijen: [['lamp', 'Tik op het lampje, dan geef ik je een hint.'], ['hoor', 'Tik op de luidspreker, dan lees ik alles nog een keer voor.'], ['kijk', 'Met de knop Beeld zie je opnieuw wat er op de baan gebeurt.'], ['boven', 'Met de knop Boven kijk je van bovenaf, en met Gewoon weer normaal.'], ['huis', 'En met het huisje ga je altijd terug naar het menu.']] },
  { op: '.tegel:nth-child(-n+3)', lucky: 'wijsvertel', zin: ['Dit zijn de lessen van dit niveau.', 'Heb je een les gehaald? Dan gaat de volgende open.'] },
  { op: '#et', lucky: 'wijsvertel', zin: ['Heb je alle lessen gehaald? Dan mag je de eindtoets maken.', 'Heb je alles in één keer goed? Dan krijg je een diploma!'] },
  { op: '.saldo', lucky: 'feest', zin: ['Met elk goed antwoord verdien je shuttles.', 'Hier zie je hoeveel je er al hebt.'] },
  { op: '#spelen', lucky: 'wijsvertel', zin: ['Hier kun je trainen en wedstrijden spelen.', 'Hoe verder je komt, hoe meer er opengaat.'] },
  { lucky: 'feest', eind: 1, zin: ['Dat was het!', 'Ben je er klaar voor? Dan gaan we beginnen!'] }
];
export const BEGIN = [{ vol: 1, keuze: 1, lucky: 'groet', kop: 'Hoi!', zin: ['Ik ben Lucy, en ik help je namens Luck Raeck.', 'In deze app ben ik er altijd voor je.', 'Zal ik je uitleggen hoe alles werkt?'] }];
/* doe = de knop voert uit wat er wordt aangewezen; vlot = meteen door naar de volgende stap zodra de zin is gezegd */
const rij = i => STAPPEN[2].rijen.find(r => r[0] === i)[1];
export const MOMENT = {
  nu: [{ ...STAPPEN[1], doe: 1 }],
  les: [['kijk', '#weer'], ['hoor', '#hoor'], ['boven', '#hoog'], ['huis', '#stop']].map(([i, op]) => ({ op, lucky: 'wijsvertel', vlot: 1, zin: [rij(i)] })),
  hint: [{ op: '#hint', lucky: 'vertelhint', zin: [rij('lamp')] }],
  na: [STAPPEN[5], STAPPEN[3]],
  eind: [STAPPEN[4]],
  spelen: [STAPPEN[6]]
};
/* hetzelfde woord als onder de knop in de les */
const ONDER = { hoor: 'Geluid', kijk: 'Beeld', boven: 'Boven', huis: 'Menu' };
/* wat Lucy per stap zegt: één opname per item */
export const spraak = s => s.rijen ? [s.kop + '.', ...s.rijen.map(r => r[1])] : [[...(s.kop ? [s.kop] : []), ...s.zin].join(' ')];

/* h = { app, IC, naam, vol(), lees, zwijg, klank, opnames, aan(), lucky, plaatsLucky, rustig, klaar(hoe) } ; hoe = 'ja', 'nee', 'doe', 'eind' of niets (overgeslagen) */
export function rondleiding(h, L = STAPPEN) {
  const { app, IC } = h, esc = t => t.replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])), wacht = ms => new Promise(r => setTimeout(r, ms));
  const o = document.createElement('div'); o.id = 'rond'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', 'Uitleg van Lucy'); o.innerHTML = '<div class="rl-licht"></div><div class="rl-b"></div>'; app.append(o);
  const licht = o.firstChild, blok = o.lastChild, dicht = [...app.children].filter(e => e !== o && e.id !== 'lucky' && !e.inert); dicht.forEach(e => { e.inert = true; }); let k = 0, beurt = 0;
  const stop = hoe => { beurt++; h.zwijg(); removeEventListener('resize', plek); removeEventListener('keydown', toets); dicht.forEach(e => { e.inert = false; }); o.remove(); h.klaar(hoe); };
  const toets = e => { if (e.key === 'Escape' && !L[k].keuze) stop(); };
  /* zet het licht om wat er wordt aangewezen, en het tekstvak eronder of erboven */
  function plek() {
    const s = L[k], a = app.getBoundingClientRect(), E = s.op ? [...app.querySelectorAll(s.op)].map(e => e.getBoundingClientRect()).filter(r => r.width) : []; licht.hidden = !!s.vol; blok.style.cssText = '';
    /* past de lijst met knoppen niet op een klein scherm, dan compacter; helpt dat niet, dan ook gewone letters, en op de kleinste schermen kleinere plaatjes */
    blok.classList.remove('krap', 'krap2', 'krap3'); if (s.rijen) for (const c of ['krap', 'krap2', 'krap3']) if (blok.offsetHeight > a.height - 20) blok.classList.add(c);
   
    if (!E.length) { licht.className = 'rl-licht uit'; if (!s.vol) blok.style.top = Math.max(12, (a.height - blok.offsetHeight) / 2) + 'px'; return h.plaatsLucky(false); }
    const l = Math.min(...E.map(r => r.left)) - a.left - 7, t = Math.min(...E.map(r => r.top)) - a.top - 7, r = Math.max(...E.map(r => r.right)) - a.left + 7, b = Math.max(...E.map(r => r.bottom)) - a.top + 7;
    licht.className = 'rl-licht'; Object.assign(licht.style, { left: l + 'px', top: t + 'px', width: r - l + 'px', height: b - t + 'px' });
    const H = blok.offsetHeight, W = blok.offsetWidth, onder = a.height - b >= t; blok.style.top = (onder ? Math.min(b + 16, a.height - H - 10) : Math.max(10, t - 16 - H)) + 'px';
    blok.style.left = Math.max(12, Math.min(a.width - W - 12, (l + r) / 2 - W / 2)) + 'px'; blok.style.right = 'auto'; h.plaatsLucky(false);
  }
  async function toon(voorlezen) {
    const s = L[k], laatste = k === L.length - 1, b = ++beurt, vrij = () => b === beurt && o.isConnected; h.zwijg(); o.className = s.vol ? 'vol' : ''; blok.className = 'rl-b' + (s.vol ? ' vol' : s.rijen ? ' hoog' : '');
    const kop = s.vol ? `Hoi ${esc(h.naam)}!` : s.kop, zin = s.rijen ? s.rijen.map(([i, z]) => `<p class="rl-rij" data-r><i>${IC[i]}${ONDER[i] ? `<small>${ONDER[i]}</small>` : ''}</i><span>${z}</span></p>`).join('') : `<p class="zeg">${s.zin.map(z => `<span data-r>${z}</span>`).join(' ')}</p>`;
    blok.innerHTML = `${s.vol ? `<h1 data-k>${kop}</h1>` : ''}<div class="slot ${s.vol ? 'groot' : 'links'}"></div><div class="wolk">${kop && !s.vol ? `<h2 data-k>${kop}</h2>` : ''}${zin}<div class="rij${s.eind || s.keuze ? ' onder' : ''}">${s.keuze ? `<button class="go" id="rl-ja">Ja, leg maar uit!</button><button class="stil" id="rl-nee">Nee, ik begin zelf</button>` : s.eind ? `<button class="go" id="rl-ja">Aan de slag!</button><button class="stil" id="rl-weer">Nog een keer</button>` : `${k ? `<button class="rond metnaam" id="rl-terug" aria-label="Terug">${IC.terug}<small>Terug</small></button>` : ''}<button class="go" id="rl-ja">${s.doe ? 'Aan de slag!' : L !== STAPPEN && laatste ? 'Ik snap het!' : 'Verder'}</button>`}</div>
      ${L.length < 2 ? '' : `<div class="rl-voet"><span class="rl-st" role="img" aria-label="Stap ${k + 1} van ${L.length}">${L.map((_, i) => `<i class="${i === k ? 'nu' : i < k ? 'al' : ''}"></i>`).join('')}</span>${s.eind ? '' : '<button id="rl-over">Overslaan</button>'}</div>`}</div>`;
    h.lucky.zet(s.lucky); plek(); if (!h.rustig) blok.querySelector('.wolk').animate([{ transform: 'translateY(14px) scale(.96)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' });
    const q = i => blok.querySelector(i), knop = q('#rl-ja'), naar = n => { h.klank(); k = n; toon(true); };
    const verder = () => { if (s.keuze) stop('ja'); else if (s.doe) stop('doe'); else if (!laatste) { k++; toon(true); } else stop('eind'); };
    licht.onclick = s.vol ? null : () => { h.klank(); verder(); }; if (q('#rl-nee')) q('#rl-nee').onclick = () => { h.klank(); stop('nee'); };
    knop.onclick = () => { h.klank(); verder(); }; if (q('#rl-terug')) q('#rl-terug').onclick = () => naar(k - 1); if (q('#rl-weer')) q('#rl-weer').onclick = () => naar(1); if (q('#rl-over')) q('#rl-over').onclick = () => { h.klank(); stop(); }; knop.focus({ preventScroll: true });
    /* voorlezen; wat (nog) geen opname heeft of niet mag klinken, krijgt leestijd. Daarna loopt de knop vol en gaat het vanzelf door, net als in de lessen */
    const E = [...blok.querySelectorAll('[data-r]')], K = q('[data-k]'), T = spraak(s), Z = s.rijen ? T.map((t, i) => [t, i ? E[i - 1] : K]) : [[T[0], [...(s.kop ? [K] : []), ...E].flatMap((e, i) => (e.textContent.match(/[^.!?]+[.!?]+/g) || ['']).map(() => e))]];
    const klinkt = t => h.aan() && !!h.opnames(t), tel = L => L.reduce((n, t) => n + t.split(/\s+/).length, 0), luid = T.filter(klinkt), t0 = performance.now(), gelukt = luid.length && await h.lees(Z.filter(z => klinkt(z[0]))); if (!vrij()) return;
    const nog = gelukt ? T.filter(t => !luid.includes(t)) : T; if (nog.length) await wacht(Math.max(0, 1000 + 400 * tel(nog) - (gelukt ? 0 : performance.now() - t0))); if (s.eind || s.keuze || s.doe) return; if (s.vlot && !laatste) { await wacht(450); while (vrij() && h.weg()) await wacht(400); if (vrij()) verder(); return; }
    while (vrij()) { if (h.weg()) { await wacht(400); continue; } const vol = h.vol(); knop.style.setProperty('--ag', vol + 'ms'); const v = document.createElement('i'); knop.append(v); await wacht(vol); if (vrij() && !h.weg()) return verder(); v.remove(); }
  }
  addEventListener('resize', plek); addEventListener('keydown', toets); toon();
  return { plek, stop, naar: n => { k = n; toon(); } };
}

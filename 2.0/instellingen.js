/* Instellingen: Algemeen, Spelers en Ouders, met het deel voor de trainer achter een code. Elk onderdeel past op één scherm.
   h = wat app.js meegeeft. De bewaarcode heeft dezelfde vorm als in Shuttle-school 1.x: een code uit de oude app werkt hier ook, en andersom. */
import { plaatjeVan, VERSIE, vindNaam } from './opening.js';
export const RATE_BASE = 1.15; /* 1.x bewaart de voorleessnelheid als 1,15 keer het tempo */
export const tempo = S => Math.min(1.25, Math.max(.6, (S.rate || RATE_BASE) / RATE_BASE)) || 1;
/* hoe snel de app vanzelf verdergaat (S.verder: 0 rustig, 1 gewoon, 2 snel), in ms: vol = knop loopt vol na uitleg, goed = na een goed antwoord zonder uitleg of beeld */
const VERDER = [{ vol: 3000, goed: 1900 }, { vol: 1500, goed: 1500 }, { vol: 700, goed: 1300 }];
export const verderKeus = S => [0, 1, 2].includes(S.verder) ? S.verder : 1, vanzelfNa = S => VERDER[verderKeus(S)];
const TRAINER_CODE = 'luckraeck'; let trainer = false;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const net = t => String(t || '').trim().replace(/\s+/g, ' ').slice(0, 16);
const P1 = 'fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"';
const PEN = `<svg viewBox="0 0 24 24" ${P1} stroke-width="2.4"><path d="M4.5 19.5l1-4.2L16 4.8a2 2 0 0 1 2.9 0l.3.3a2 2 0 0 1 0 2.9L8.7 18.5z"/></svg>`, PIJL = `<svg viewBox="0 0 24 24" ${P1} stroke-width="3"><path d="M9 5l7 7-7 7"/></svg>`, TERUG = `<svg viewBox="0 0 24 24" ${P1} stroke-width="3"><path d="M15 5l-7 7 7 7"/></svg>`, PLUS = `<svg viewBox="0 0 24 24" ${P1} stroke-width="3"><path d="M12 5v14M5 12h14"/></svg>`;

/* ---------- bewaarcode ---------- */
export async function maakCode(S, naam) {
  const q = Object.assign({}, S.profiles[naam]); delete q.photo; delete q.sign; const json = JSON.stringify({ v: 1, n: naam, p: q });
  const b64 = u => { let s = ''; u.forEach(c => s += String.fromCharCode(c)); return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
  try { if (typeof CompressionStream !== 'undefined') { const cs = new Blob([json]).stream().pipeThrough(new CompressionStream('deflate-raw')); return 'LR2-' + b64(new Uint8Array(await new Response(cs).arrayBuffer())); } } catch (e) { }
  return 'LR1-' + b64(new TextEncoder().encode(json));
}
export async function leesCode(code) {
  try {
    const m = String(code || '').replace(/\s+/g, '').match(/^LR([12])-([A-Za-z0-9_-]+)$/); if (!m) return null;
    const u = Uint8Array.from(atob(m[2].replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
    const json = m[1] === '2' ? await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text() : new TextDecoder().decode(u);
    const o = JSON.parse(json), n = o && net(o.n), p = o && o.p; if (!n || n in {} || !p || typeof p !== 'object' || Array.isArray(p)) return null;
    for (const k of ['lessons', 'passed', 'best', 'opfris', 'passedAt', 'intro']) if (p[k] != null && (typeof p[k] !== 'object' || Array.isArray(p[k]))) delete p[k];
    if (!Array.isArray(p.bak)) p.bak = []; p.shuttles = Math.max(0, Math.floor(+p.shuttles || 0)); p.unlock = Math.min(5, Math.max(1, Math.floor(+p.unlock || 1))); if (p.av != null) p.av = Math.floor(+p.av) || 0; delete p.photo; return { n, p };
  } catch (e) { return null; }
}

/* ---------- teksten voor ouders ---------- */
export const OUDERS = [
  ['Hoe werkt de app?', ['Je kind leert de spelregels van badminton, stap voor stap in vijf niveaus. In elk niveau komen dezelfde onderwerpen terug, en steeds leert je kind er iets meer over.', 'Elke les begint met een korte uitleg. Daarna komen er een paar vragen. Gaat er iets fout? Dan ziet je kind wat er misging en oefent het die vragen opnieuw, tot alles goed is. Dan gaat de volgende les open.', 'Een niveau eindigt met een eindtoets van 12 vragen, die in één keer goed moeten. Lukt dat? Dan krijgt je kind een diploma en gaat het volgende niveau open.']],
  ['Hulp tijdens een les', ['Lucy helpt je kind namens Luck Raeck. Ze leest alle uitleg en vragen voor.', 'Met de knoppen onder in het beeld kan je kind het beeld of het geluid opnieuw afspelen, of van boven kijken.', 'Het lampje geeft een hint, zonder het antwoord te verklappen.', 'Bij Algemeen kun je het voorlezen langzamer zetten en de letters groter maken. Daar kies je ook hoe snel de app vanzelf verdergaat.']],
  ['Gegevens en privacy', ['De voortgang, de shuttles en een eventuele foto staan alleen op dit apparaat, bij de voornaam van je kind. De app stuurt ze nergens naartoe, ook niet naar de club.', 'We tellen wel hoe vaak de app wordt geopend, met GoatCounter. Daarbij zien we bijvoorbeeld het land en het soort apparaat, maar nooit de naam of de voortgang van je kind. Er worden geen cookies geplaatst.', 'Wis je de gegevens van je browser? Dan is de voortgang weg. Met een bewaarcode kun je die van tevoren veiligstellen. Die maak je bij Spelers.']]
];

export function instellingen(h) {
  const { S, app } = h, b = document.createElement('div'), $ = i => b.querySelector('#' + i); b.id = 'blad'; b.className = 'ins'; let tab = 'algemeen', sub = null;
  const esc1 = e => { if (e.key === 'Escape') klaar(); }, dicht = () => { document.removeEventListener('keydown', esc1); b.remove(); h.zwijg(); }, klaar = () => { dicht(); h.terug(); };
  const schuif = (id, t, aan) => `<button class="stil" id="${id}" role="switch" aria-checked="${!!aan}">${t}<i class="sch" aria-hidden="true"></i></button>`, door = (id, t, x = '') => `<button class="stil" id="${id}">${t}<b>${x}${PIJL}</b></button>`;
  const namen = () => Object.keys(S.profiles), pagina = s => { sub = s; teken(); };
  const VLAK = {
    algemeen() {
      const v = tempo(S), k = v < .93 ? 0 : v > 1.07 ? 2 : 1, vk = verderKeus(S);
      return [schuif('iv', 'Voorlezen', h.stem.aan) + `<div class="stil seg"><span id="itl">Tempo</span><div role="group" aria-labelledby="itl">${['Rustig', 'Gewoon', 'Snel'].map((t, i) => `<button data-t="${[.85, 1, 1.15][i]}" class="${i === k ? 'aan' : ''}" aria-pressed="${i === k}">${t}</button>`).join('')}</div></div><div class="stil seg"><span id="ivv">Vanzelf verder</span><div role="group" aria-labelledby="ivv">${['Rustig', 'Gewoon', 'Snel'].map((t, i) => `<button data-v="${i}" class="${i === vk ? 'aan' : ''}" aria-pressed="${i === vk}">${t}</button>`).join('')}</div></div>` + schuif('ig', 'Appgeluiden', !S.nosound) + schuif('il', 'Grotere letters', S.big) + schuif('io', 'Openingsscherm', !S.nosplash) + door('ib', 'Bekijk het openingsscherm') + door('iu', 'Uitleg van Lucy'), () => {
        $('iv').onclick = () => { h.klank(); h.zetStem(!h.stem.aan); S.auto = h.stem.aan; h.bewaar(); teken(); };
        b.querySelectorAll('[data-t]').forEach(e => e.onclick = () => { h.klank(); S.rate = +(e.dataset.t * RATE_BASE).toFixed(3); h.bewaar(); teken(); h.lees([['Dat was het! Ben je er klaar voor? Dan gaan we beginnen!']], true); });
        b.querySelectorAll('[data-v]').forEach(e => e.onclick = () => { h.klank(); S.verder = +e.dataset.v; h.bewaar(); teken(); });
        $('ig').onclick = () => { S.nosound = !S.nosound; h.bewaar(); h.klank(); teken(); if (!S.nosound) h.geluid.klik(); };
        $('il').onclick = () => { S.big = !S.big; h.bewaar(); h.letters(); teken(); }; $('io').onclick = () => { S.nosplash = !S.nosplash; h.bewaar(); teken(); };
        $('ib').onclick = () => { dicht(); h.start('inst'); }; $('iu').onclick = () => { dicht(); h.klank(); h.leidRond(); };
      }];
    },
    spelers() {
      return [`<div class="spl">${namen().map((n, i) => `<div class="${n === S.current ? 'aan' : ''}"><button class="stil" data-s="${i}" aria-label="Speel als ${esc(n)}${n === S.current ? ', speelt nu' : ''}"><span class="mijn">${plaatjeVan(n, S.profiles[n])}</span><span class="nm">${esc(n)}${n === S.current ? '<small>speelt nu</small>' : ''}</span><b class="sld">${h.IC.sh}${+S.profiles[n].shuttles || 0}</b></button><button class="rond" data-w="${i}" aria-label="${esc(n)} aanpassen">${PEN}</button></div>`).join('')}</div>` + `<button class="stil" id="in">Nieuwe speler<b>${PLUS}</b></button>` + door('ic', 'Voortgang overzetten'), () => {
        b.querySelectorAll('[data-s]').forEach(e => e.onclick = () => { h.wissel(namen()[e.dataset.s]); teken(); }); b.querySelectorAll('[data-w]').forEach(e => e.onclick = () => pagina(['naam', namen()[e.dataset.w]]));
        $('in').onclick = () => pagina(['naam', null]); $('ic').onclick = () => pagina(['code']);
      }];
    },
    ouders() { return [OUDERS.map((o, i) => door('o' + i, o[0])).join('') + (window.alsApp ? door('oa', 'Gebruiken als app') : '') + door('ot', 'Voor de trainer') + `<p class="nt">Versie ${VERSIE}</p>`, () => { OUDERS.forEach((o, i) => $('o' + i).onclick = () => pagina(['tekst', i])); if ($('oa')) $('oa').onclick = () => pagina(['app']); $('ot').onclick = () => pagina(['trainer']); }]; }
  };
  const SUB = {
    tekst: i => [OUDERS[i][0], `<div class="otk">${OUDERS[i][1].map(t => `<p>${t}</p>`).join('')}</div>`],
    app: () => ['Gebruiken als app', '<div class="otk" id="apv"></div><button class="go" id="aph" hidden></button>', () => window.alsApp.toon($('apv'), $('aph'))], /* alleen op GitHub: installeer.js */
    naam: oud => [oud ? 'Speler aanpassen' : 'Nieuwe speler', `<form id="nf" class="blok"><label for="ni">Voornaam</label><input class="naamin" id="ni" maxlength="16" value="${esc(oud || '')}" autocomplete="off" autocapitalize="words" enterkeyhint="done"><p class="nt fout" id="nm2" role="alert"></p><button class="go">${oud ? 'Bewaar' : 'Toevoegen'}</button></form>` + (oud ? door('np', 'Plaatje of foto kiezen') + `<button class="stil gooi" id="nw">Speler verwijderen</button>` : ''), () => {
      $('nf').onsubmit = e => {
        e.preventDefault(); const n = net($('ni').value), M = t => { $('nm2').textContent = t; };
        if (!n) return M('Vul een voornaam in.'); if (n in {}) return M('Kies een andere naam.'); const er = vindNaam(S, n); if (er && er !== oud) return M(`Er is al een speler die ${er} heet.`);
        if (!oud) { S.profiles[n] = {}; h.wissel(n); } else if (n !== oud) { S.profiles = Object.fromEntries(Object.entries(S.profiles).map(([k, v]) => [k === oud ? n : k, v])); if (S.current === oud) S.current = n; h.bewaar(); } pagina(null);
      };
      if (oud) { $('np').onclick = () => { h.wissel(oud); dicht(); h.start('inst'); }; $('nw').onclick = () => pagina(['weg', oud]); } else $('ni').focus();
    }],
    weg: n => [`${esc(n)} verwijderen?`, `<div class="otk"><p>Alle voortgang en alle shuttles van ${esc(n)} verdwijnen van dit apparaat. Dat kun je niet terugdraaien.</p></div><button class="go" id="wn">Nee, bewaren</button><button class="stil gooi" id="wj">Ja, verwijder ${esc(n)}</button>`, () => {
      $('wn').onclick = () => pagina(['naam', n]); $('wj').onclick = () => { delete S.profiles[n]; const N = namen(); if (S.current === n) { if (N.length) h.wissel(N[0]); else S.current = null; } h.bewaar(); if (N.length) return pagina(null); dicht(); h.start(); };
    }],
    code: () => ['Voortgang overzetten', `<p class="nt">Maak hier een bewaarcode en stuur die naar jezelf. Plak de code daarna op het andere apparaat. Een eigen foto gaat niet mee.</p><button class="stil" id="cm">Bewaarcode van ${esc(S.current)}<b>Maak</b></button><div id="cu" class="blok" hidden><textarea id="cc" readonly rows="2" aria-label="Bewaarcode"></textarea><div class="rij"><button class="stil" id="ck">Kopieer</button><button class="stil" id="cd" hidden>Delen</button></div></div><label class="nt" for="ci">Heb je al een code?</label><textarea id="ci" rows="2" placeholder="Plak hier de code. Die begint met LR." autocapitalize="off" autocomplete="off" spellcheck="false"></textarea><p class="nt fout" id="cf" role="status"></p><button class="go" id="cz">Zet over</button>`, () => {
      $('cm').onclick = async () => { const c = await maakCode(S, S.current); if (!$('cu')) return; $('cu').hidden = false; $('cc').value = c; if (navigator.share) { $('cd').hidden = false; $('cd').onclick = () => navigator.share({ title: 'Bewaarcode Shuttle-school', text: c }).catch(() => { }); } };
      $('ck').onclick = async () => { const k = $('ck'); let ok = true; try { await navigator.clipboard.writeText($('cc').value); } catch (e) { $('cc').select(); try { ok = document.execCommand('copy'); } catch (e2) { ok = false; } } k.textContent = ok ? 'Gekopieerd' : 'Kopieer zelf'; if (!ok) $('cc').select(); };
      let ja = null; $('ci').oninput = () => { ja = null; $('cz').textContent = 'Zet over'; $('cf').textContent = ''; };
      $('cz').onclick = async () => { const r = await leesCode($('ci').value); if (!$('cz')) return; if (!r) { $('cf').textContent = 'Deze code klopt niet. Kopieer de hele code en probeer het opnieuw.'; return; }
        r.n = vindNaam(S, r.n) || r.n; const er = S.profiles[r.n]; if (er && ja !== r.n) { ja = r.n; $('cz').textContent = `Ja, vervang ${r.n}`; $('cf').textContent = `${r.n} staat al op dit apparaat. Wil je die voortgang vervangen?`; return; }
        if (er && er.photo) r.p.photo = er.photo; S.profiles[r.n] = r.p; h.wissel(r.n); pagina(null); h.meld(`De voortgang van ${r.n} staat erop.`); };
    }],
    trainer: () => {
      if (!trainer) return ['Voor de trainer', `<form id="tf" class="blok"><label for="tc">Trainerscode</label><input class="naamin" id="tc" type="password" autocomplete="off" autocapitalize="off" enterkeyhint="go"><p class="nt fout" id="tm" role="alert"></p><button class="go">Open</button></form>`, () => { $('tf').onsubmit = e => { e.preventDefault(); if ($('tc').value.trim().toLowerCase() === TRAINER_CODE) { trainer = true; teken(); } else $('tm').textContent = 'Deze code klopt niet.'; }; $('tc').focus(); }];
      const u = Math.max(+(S.profiles[S.current] || {}).unlock || 1, 1), log = h.blog();
      return ['Voor de trainer', `<div class="stil seg nv"><span id="tnl">${esc(S.current)} mag spelen tot en met niveau</span><div role="group" aria-labelledby="tnl">${[1, 2, 3, 4, 5].map(n => `<button data-u="${n}" class="${n === u ? 'aan' : ''}" aria-pressed="${n === u}">${n}</button>`).join('')}</div></div>` + schuif('ta', 'Alles open, om te bekijken', h.alles()) + `<div class="tbl"><table><thead><tr><th>Speler</th><th>Gehaald</th><th>Nu bezig</th></tr></thead><tbody>${namen().map(n => { const v = h.stand(S.profiles[n]); return `<tr><td>${esc(n)}</td><td>${v.gehaald ? 'Niveau ' + v.gehaald : 'Nog geen'}</td><td>${v.klaar ? 'Alles gehaald' : `Niveau ${v.nu}: ${v.les} van ${v.van}`}</td></tr>`; }).join('')}</tbody></table></div>` + (log.length ? `<details class="nt"><summary>Beeldlog</summary>${log.map(esc).join('<br>')}</details>` : ''), () => {
        b.querySelectorAll('[data-u]').forEach(e => e.onclick = () => { h.vrij(+e.dataset.u); teken(); }); $('ta').onclick = () => { h.zetAlles(!h.alles()); teken(); };
      }];
    }
  };
  function teken() {
    const s = sub && SUB[sub[0]](sub[1]), [html, doe] = s ? [s[1], s[2]] : VLAK[tab](), f = document.activeElement && b.contains(document.activeElement) && document.activeElement.id;
    b.innerHTML = `<div role="dialog" aria-modal="true" aria-label="Instellingen">${s ? `<div class="ikop"><button class="rond" id="it" aria-label="Terug">${TERUG}</button><h2>${s[0]}</h2></div>` : `<div class="ikop"><h2>Instellingen</h2></div><div class="itab" role="tablist">${['Algemeen', 'Spelers', 'Ouders'].map(t => `<button role="tab" data-tab="${t.toLowerCase()}" aria-selected="${tab === t.toLowerCase()}">${t}</button>`).join('')}</div>`}<div class="ivl v-${s ? sub[0] : tab}">${html}</div>${s ? '' : '<button class="go" id="ik">Klaar</button>'}</div>`;
    if (s) $('it').onclick = () => pagina(sub[0] === 'weg' ? ['naam', sub[1]] : null); else { $('ik').onclick = klaar; b.querySelectorAll('[data-tab]').forEach(e => e.onclick = () => { tab = e.dataset.tab; h.zwijg(); teken(); }); }
    if (doe) doe(); if (f && b.querySelector('#' + f) && !b.contains(document.activeElement)) b.querySelector('#' + f).focus({ preventScroll: true });
  }
  document.addEventListener('keydown', esc1); app.append(b); teken(); b.onclick = e => { if (e.target === b) klaar(); };
}

/* Shuttle-school als echte app: zet de service worker aan, wisselt op een rustig moment naar een nieuwe versie,
   en vult bij Instellingen > Ouders het blad "Gebruiken als app". */
(() => {
  if (!('serviceWorker' in navigator) || !window.caches || window.top !== window) return;
  const NAAM = 'ss2-test-hoofd', SW = navigator.serviceWorker, los = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
  /* Chrome op Android meldt dat de app op het beginscherm kan. We bewaren dat, zodat de app het zelf op een rustig moment kan vragen (beginschermAanbod in app.js) */
  let vraagApp = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); vraagApp = e; }); addEventListener('appinstalled', () => { vraagApp = null; });
  /* vraag de browser de voortgang niet zelf op te ruimen als de telefoon vol raakt; Chrome doet dat zonder melding, Firefox zou het kind iets vragen */
  if (/Chrome\//.test(navigator.userAgent) && navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
  const stil = () => { const a = document.getElementById('app'); return document.hidden || (a && a.dataset.scherm === 'start' && !(window.APP && APP.stem && APP.stem.golf) && document.activeElement?.id !== 'nm' && !document.getElementById('nm')?.value); };
  let reg = null, gewisseld = false, had = !!SW.controller;
  /* nieuwe versie: alleen wisselen op het startscherm of als de app niet in beeld is, nooit midden in een les of terwijl Lucy praat */
  const wissel = () => { if (reg && reg.waiting && reg.active && had && stil()) { gewisseld = true; reg.waiting.postMessage('wissel'); } };
  SW.addEventListener('controllerchange', () => { if (gewisseld) return location.reload(); had = true; inhalen(); });
  /* de stemmen die al geladen waren voordat de service worker meedeed, alsnog bewaren */
  const inhalen = () => { for (const r of performance.getEntriesByType('resource')) if (/\/opnames-[\w-]+\.js$/.test(r.name)) fetch(r.name).catch(() => { }); };
  addEventListener('load', () => SW.register('sw.js', { updateViaCache: 'none' }).then(r => {
    reg = r; wissel(); r.addEventListener('updatefound', () => { const n = r.installing; n && n.addEventListener('statechange', () => { if (n.state === 'installed') wissel(); }); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) wissel(); else r.update().catch(() => { }); });
  }).catch(() => { }));

  const lijst = async () => (await fetch('lijst.json')).json(); /* [naam, grootte, controlegetal] */
  const mist = async L => { const c = await caches.open(NAAM), H = new Set((await c.keys()).map(k => k.url)); return L.filter(([f, , h]) => !H.has(new URL(f, document.baseURI).href + '?h=' + h)); };
  const mb = n => Math.max(1, Math.round(n / 1e6)), som = L => L.reduce((a, x) => a + x[1], 0);
  let bezig = null, stand = '';
  async function alles(L) {
    if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { });
    const M = await mist(L), tot = som(L), W = M.slice(); let al = tot - som(M), mis = 0;
    const loop = async () => { while (W.length && mis < 4) { const x = W.shift(); try { const r = await fetch(x[0]); if (!r.ok) throw 0; await r.arrayBuffer(); al += x[1]; } catch (e) { mis++; } stand = Math.min(99, Math.floor(100 * al / tot)); if (bezig) bezig.teken(); } };
    await Promise.all([loop(), loop(), loop(), loop()]); return !(await mist(L)).length;
  }
  const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1), android = /Android/.test(navigator.userAgent);
  window.alsApp = {
    kan: () => !!vraagApp && !los, zet() { const v = vraagApp; vraagApp = null; if (v) v.prompt(); },
    losVenster: android && /; wv\)/.test(navigator.userAgent), naarChrome() { location.href = `intent://${location.host}${location.pathname}#Intent;scheme=https;package=com.android.chrome;end`; },
    async toon(vak, knop) {
      const zet = P => { if (vak.isConnected) vak.innerHTML = P.map(t => `<p>${t}</p>`).join(''); };
      const hoe = los ? ['Je gebruikt Shuttle-school nu als app.'] : iOS ? ['Open deze pagina in Safari. Tik op de deelknop en kies <b>Zet op beginscherm</b>. Daarna start je Shuttle-school met het shuttle-icoon.'] : android ? ['Open deze pagina in Chrome. Tik op de drie puntjes en kies <b>Toevoegen aan startscherm</b> of <b>App installeren</b>. Daarna start je Shuttle-school met het shuttle-icoon.'] : ['Op een telefoon of tablet kun je Shuttle-school op het beginscherm zetten. Open daar deze pagina, ga naar Instellingen en kijk bij Ouders.'];
      if (iOS && !los) return zet([...hoe, 'Wil je dat Shuttle-school ook zonder internet werkt? Open hem dan eerst vanaf het beginscherm. Ga daar terug naar deze plek en haal alles op.']);
      const klaar = 'Alles staat op dit apparaat. Shuttle-school werkt hier ook zonder internet.';
      if (bezig) { bezig = { teken: () => { if (knop.isConnected) knop.textContent = `Ophalen: ${stand}%`; } }; zet([...hoe, 'Laat de app open tot alles is opgehaald.']); knop.hidden = false; knop.disabled = true; bezig.teken(); return; }
      if (!SW.controller) return zet([...hoe, 'Shuttle-school kan hier nog niet zonder internet werken. Sluit de app en open hem opnieuw.']);
      let L, M; try { L = await lijst(); M = await mist(L); } catch (e) { return zet([...hoe, 'Dit lukt nu niet. Controleer je internet.']); }
      if (!M.length) return zet([...hoe, klaar]);
      zet([...hoe, `Lessen die je kind al heeft gedaan, werken ook zonder internet. Je kunt ook alles vooraf ophalen, met alle stemmen. Dat is ongeveer ${mb(som(M))} MB. Gebruik daarvoor liever wifi.`]);
      if (!knop.isConnected) return; knop.hidden = false; knop.textContent = 'Alles ophalen';
      knop.onclick = async () => {
        stand = 0; bezig = { teken() { if (knop.isConnected) knop.textContent = `Ophalen: ${stand}%`; } }; knop.disabled = true; bezig.teken(); zet([...hoe, 'Laat de app open tot alles is opgehaald.']);
        let goed = false; try { goed = await alles(L); } catch (e) { } bezig = null;
        const v = document.getElementById('apv'), k = document.getElementById('aph'); if (!v || !k) return; vak = v; knop = k;
        if (goed) { k.hidden = true; zet([...hoe, klaar]); } else { await window.alsApp.toon(v, k); v.insertAdjacentHTML('beforeend', '<p class="nt fout">Niet alles is opgehaald. Controleer je internet en probeer het opnieuw. Wat er al is, blijft bewaard.</p>'); k.disabled = false; }
      };
    }
  };
})();

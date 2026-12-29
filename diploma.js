/* Diploma bewaren en printen: tekent het diploma als plaatje op A4 liggend (300 dpi) en deelt, bewaart of print het */
const B = 3508, H = 2480, KOP = '"Lilita One", sans-serif', TXT = 'Nunito, sans-serif';
const beeld = src => new Promise((ja, nee) => { const i = new Image(); i.onload = () => ja(i); i.onerror = nee; i.src = src; });

export async function maakDiploma({ naam, niveau, titel, datum }) {
  await Promise.all([document.fonts.load(`80px "Lilita One"`), document.fonts.load('800 60px Nunito'), document.fonts.load('700 60px Nunito')]).catch(() => { });
  const [logo, lucy] = await Promise.all([beeld('logo.png'), beeld('lucy-diploma.png')]);
  const c = document.createElement('canvas'); c.width = B; c.height = H; const x = c.getContext('2d');
  const vak = (l, t, b, h, r, kleur) => { x.beginPath(); x.roundRect(l, t, b, h, r); x.fillStyle = kleur; x.fill(); };
  const zet = (t, px, y, font, maat, kleur, max) => { x.font = `${font === TXT ? '800 ' : ''}${maat}px ${font}`; const w = x.measureText(t).width; if (max && w > max) x.font = `${font === TXT ? '800 ' : ''}${maat * max / w}px ${font}`; x.fillStyle = kleur; x.fillText(t, px, y); return Math.min(w, max || w); };
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  const g = x.createRadialGradient(B * .3, 0, 0, B * .3, 0, B); g.addColorStop(0, '#4353ee'); g.addColorStop(.5, '#2536c4'); g.addColorStop(1, '#141c72'); x.fillStyle = g; x.fillRect(0, 0, B, H);
  x.strokeStyle = '#ff9a3d'; x.lineWidth = 22; x.beginPath(); x.roundRect(90, 90, B - 180, H - 180, 90); x.stroke();
  const lh = 330, lb = lh * logo.width / logo.height; x.drawImage(logo, (B - lb) / 2, 160, lb, lh);
  zet('Shuttle-diploma', B / 2, 760, KOP, 290, '#ffa24a');
  /* wit vlak: daar kun je met een pen op schrijven */
  vak(210, 860, B - 420, H - 1070, 80, '#ffffff');
  const M = 2020, ruim = 2300; /* tekst rechts, Lucy links in het witte vlak */
  zet('Dit diploma is voor', M, 1040, TXT, 84, '#3b4070');
  zet(naam, M, 1290, KOP, 250, '#17194d', ruim);
  x.font = `800 82px ${TXT}`; const t = `Niveau ${niveau} · ${titel} · foutloos gehaald`, pb = Math.min(ruim, x.measureText(t).width + 150);
  vak(M - pb / 2, 1400, pb, 160, 80, '#2536c4'); zet(t, M, 1509, TXT, 82, '#ffffff', ruim - 150);
  zet('Spelregels van badminton', M, 1690, TXT, 74, '#3b4070');
  const lh2 = 880, lv = lh2 * lucy.width / lucy.height; x.drawImage(lucy, 624 - lv / 2, 950, lv, lh2);
  [['Datum', 700], ['Handtekening speler', 1754], ['Handtekening trainer', 2808]].forEach(([n, px], i) => { x.fillStyle = '#17194d'; x.fillRect(px - 430, 2090, 860, 7); zet(n, px, 2180, TXT, 60, '#3b4070'); if (!i) zet(datum, px, 2055, TXT, 84, '#17194d', 840); });
  return new Promise((ja, nee) => c.toBlob(b => b ? ja(b) : nee(new Error('geen plaatje')), 'image/png'));
}

/* in een ander scherm ingebed (de proefversie) mag de app niet downloaden, delen of printen */
const los = () => { try { return window.top === window; } catch (e) { return false; } };
/* geeft 'klaar', 'weg' (zelf gestopt) of 'toon' (kan hier niet: laat het plaatje zien) */
export async function bewaar(blob, bestand) {
  if (!los()) return 'toon';
  const f = new File([blob], bestand, { type: 'image/png' });
  if (matchMedia('(pointer: coarse)').matches && navigator.canShare && navigator.canShare({ files: [f] })) try { await navigator.share({ files: [f] }); return 'klaar'; } catch (e) { return e.name === 'AbortError' ? 'weg' : 'toon'; }
  const a = document.createElement('a'), u = URL.createObjectURL(blob); a.href = u; a.download = bestand; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 30000); return 'klaar';
}
export async function print(blob, bestand = 'shuttle-diploma.png') {
  if (!los() || !window.print) return 'toon';
  /* vanaf het beginscherm van een iPhone of iPad gaat printen via het deelmenu ("Druk af") */
  if (navigator.standalone === true) return bewaar(blob, bestand);
  document.querySelectorAll('.printblad,.printstijl').forEach(e => e.remove());
  const u = URL.createObjectURL(blob), i = await beeld(u), s = document.createElement('style'); i.className = 'printblad'; i.alt = ''; s.className = 'printstijl';
  s.textContent = '.printblad{display:none}@media print{@page{size:A4 landscape;margin:0}html,body{height:auto!important;min-height:0!important;overflow:visible!important;background:#fff!important;position:static!important}body>*:not(.printblad){display:none!important}.printblad{display:block!important;width:100%;max-height:100vh;object-fit:contain}}';
  document.head.append(s); document.body.append(i); await i.decode().catch(() => { }); window.print(); return 'klaar';
}

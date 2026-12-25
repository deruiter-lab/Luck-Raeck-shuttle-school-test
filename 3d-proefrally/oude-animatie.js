/* Huidige animatie, ongewijzigd overgenomen uit Shuttle-school 1.034 (voor de vergelijking) */
window.OUD=(()=>{
const SHUTTLE_INNER='<path d="M9 4 L23 4 L19.5 19 L12.5 19 Z" fill="#fff" stroke="#2b3bd8" stroke-width="1.6" stroke-linejoin="round"/><path d="M12.6 4.4 L14.3 19 M16 4 L16 19 M19.4 4.4 L17.7 19" stroke="#2b3bd8" stroke-width="1"/><path d="M10.5 10.5h11" stroke="#2b3bd8" stroke-width="1"/><path d="M11.6 19 h8.8 v3.2 a4.4 4.4 0 0 1 -8.8 0 Z" fill="#fff" stroke="#2b3bd8" stroke-width="1.4"/><path d="M12.3 19.7h7.4v1.6h-7.4z" fill="#22a05a"/>';
const PR_N='#1d1d55';
const PR_UA=13,PR_FA=39,PR_FLOOR=152,PR_TH=24,PR_SH=17;
const prRad=Math.PI/180;
const PR_SKIN=[['#f3c39b','#e3a97c'],['#eab68e','#d39a6e'],['#c98e62','#b07448'],['#a8714a','#8e5a36'],['#7a4b2e','#653b22'],['#f6d2b5','#e6b896']];
const PR_HAIR=['#3b2a20','#1b1410','#c99a4a','#a8502a','#6b4a2e','#2e211a'];
const PR_TEAM={blue:{shirt:'#2b3bd8',shirt2:'#1f2ca8',sole:'#2b3bd8'},blue2:{shirt:'#4b63f0',shirt2:'#3347c8',sole:'#4b63f0'},orange:{shirt:'#f07f1a',shirt2:'#cf6410',sole:'#f07f1a'},orange2:{shirt:'#f59a3c',shirt2:'#d97a1c',sole:'#f59a3c'}};
const PR_STY={boy:['short','curly','buzz','spiky'],girl:['pony','bun','long','pony']};
function prHash(s){let h=7;for(const ch of String(s))h=(h*31+ch.charCodeAt(0))%233280;return h;}
/* elke scène krijgt eigen kinderen: huidskleur, haar en kapsel verschillen */
function prLook(team,seed,girl){
 let z=seed%233280; const r=n=>{z=(z*9301+49297)%233280;return Math.floor(z/233280*n);};
 const sk=PR_SKIN[r(PR_SKIN.length)];
 return Object.assign({sk:sk[0],sk2:sk[1],hair:PR_HAIR[r(PR_HAIR.length)],style:(girl?PR_STY.girl:PR_STY.boy)[r(4)],shorts:'#1d1d55'},PR_TEAM[team]);}
const prArmUpper=c=>`<path d="M6 76 L6 63" stroke="${c.sleeve||c.shirt}" stroke-width="7.5" stroke-linecap="round"/>${c.trim?`<path d="M6 66 L6 64" stroke="${c.trim}" stroke-width="7.6"/>`:''}<circle cx="6" cy="63" r="2.9" fill="${c.sk}"/>`;
const prArmFore=c=>`<path d="M6 63 L6 51" stroke="${c.sk}" stroke-width="5.5" stroke-linecap="round"/><rect x="3.8" y="40" width="4.4" height="11" rx="2" fill="${PR_N}"/><path d="M6 40 V35.5" stroke="#9aa3b8" stroke-width="2" stroke-linecap="round"/><path d="M6 36 l-3 -1.5 M6 36 l3 -1.5" stroke="${PR_N}" stroke-width="1.5" stroke-linecap="round"/><ellipse cx="6" cy="24" rx="8.5" ry="11.5" fill="rgba(255,255,255,.8)" stroke="${PR_N}" stroke-width="2.4"/><path d="M2 14V34M6 12.5V35.5M10 14V34M-1.5 19H13.5M-2.4 24H14.4M-1.5 29H13.5" stroke="${PR_N}" stroke-width=".55" opacity=".6"/><circle cx="6" cy="50.5" r="3.3" fill="${c.sk}"/>`;
const prFreeArm=c=>`<path d="M-6 76 L-6 64" stroke="${c.sleeve2||c.shirt2}" stroke-width="7" stroke-linecap="round"/><path d="M-6 64 L-6 53" stroke="${c.sk2}" stroke-width="5.2" stroke-linecap="round"/><circle cx="-6" cy="52.5" r="3" fill="${c.sk2}"/>`;
function prHairBack(c){const h=c.hair;
 if(c.style==='joey') return `<g fill="${h}"><circle cx="-10" cy="49" r="3.4"/><circle cx="-10.5" cy="54.5" r="3.2"/><circle cx="-8" cy="59" r="2.8"/><circle cx="-7" cy="45" r="3"/></g>`;
 if(c.style==='barbie') return `<g class="pony" transform="rotate(0 -8 45)"><path d="M-8 44 q-11 2 -14 13 q-3 11 1 21 q2 -9 5 -15 q3 -9 8 -14z" fill="${h}"/><path d="M-13 50 q-4 8 -3 18" fill="none" stroke="#d9b04a" stroke-width=".9"/><circle cx="-8.5" cy="45.5" r="2.4" fill="#ff3fa4"/></g>`;
 if(c.style==='pony') return `<path d="M-9 47 q-9 4 -8 14 q4 -6 8 -8z" fill="${h}"/><circle cx="-8.5" cy="47.5" r="2" fill="#2b3bd8"/>`;
 if(c.style==='bun') return `<circle cx="-7" cy="39.5" r="5.2" fill="${h}"/>`;
 if(c.style==='long') return `<path d="M-9.5 46 q-5 9 -3 22 q6 3 11 -1 l-3 -17z" fill="${h}"/>`;
 return '';}
function prHairTop(c){const h=c.hair;
 if(c.style==='joey') return `<g fill="${h}"><circle cx="-4" cy="47.5" r="2.6"/><circle cx="1" cy="46.8" r="2.4"/><circle cx="5.5" cy="47.2" r="2.2"/></g><path d="M-10.5 47.5 q-.5 -12.5 12 -13 q11.5 0 12.7 10.2 q-6 -1.6 -12.6 -1.2 q-7 .5 -12.1 4z" fill="#b8bbc1"/><path d="M1.5 34.6 q1.5 6 1 9.6" fill="none" stroke="#9a9da4" stroke-width=".9"/><circle cx="1.5" cy="34.8" r="1.1" fill="#9a9da4"/><path d="M12.6 43.8 q8 .2 13.2 2.8 q-5.2 1.6 -13.4 .8z" fill="#a4a7ae"/>`;
 if(c.style==='barbie') return `<path d="M-9.5 52 q-1 -14.5 11 -15 q11.5 0 12.5 10.5 q-6 -4.5 -12.5 -3.5 q-5 1 -7 8 z" fill="${h}"/><path d="M-4 40 q5 -2 10 0" fill="none" stroke="#fff3b8" stroke-width="1.2" opacity=".8"/>`;
 if(c.style==='bald') return `<ellipse cx="5" cy="44.5" rx="4.5" ry="2.2" fill="#fff" opacity=".4" transform="rotate(-18 5 44.5)"/>`;
 if(c.style==='buzz') return `<path d="M-9.6 50 q0 -12 11.6 -12.4 q10 0 11.4 8.4 q-6 -3 -11.4 -2.6 q-6 .6 -11.6 6.6z" fill="${h}" opacity=".9"/>`;
 if(c.style==='spiky') return `<path d="M-9.5 52 l-2.5 -6 l4 -1.5 l-1.5 -6 l5 1.5 l1 -5.5 l4 3.5 l3.5 -4 l2.5 5 l5 -1.5 l-.5 5.5 l2.5 3.5 q-6 -4 -12 -3 q-5 1 -7 7z" fill="${h}"/>`;
 if(c.style==='curly') return `<g fill="${h}"><circle cx="-7.5" cy="46" r="5"/><circle cx="-4" cy="40.5" r="5"/><circle cx="2" cy="38.2" r="5"/><circle cx="8" cy="39.5" r="4.4"/><circle cx="11.5" cy="43.5" r="3.4"/><circle cx="-9.5" cy="52" r="3.8"/></g>`;
 return `<path d="M-9.5 52 q-1 -14 11 -14.5 q11 0 12 10 q-6 -4 -12 -3 q-5 1 -7 7 z" fill="${h}"/>`;}
/* benen: knie berekend uit heup en enkel (knieën buigen naar voren) */
function prKnee(hx,hy,ax,ay){const dx=ax-hx,dy=ay-hy,D=Math.hypot(dx,dy);
 if(D>=PR_TH+PR_SH-.01){const k=PR_TH/(PR_TH+PR_SH);return [hx+dx*k,hy+dy*k];}
 const al=(PR_TH*PR_TH-PR_SH*PR_SH+D*D)/(2*D), hg=Math.sqrt(Math.max(0,PR_TH*PR_TH-al*al));
 return [hx+dx/D*al+dy/D*hg, hy+dy/D*al-dx/D*hg];}
function prLegs(B){const hy=112+B.cr, ba=[-13,152], fa=[16+B.lu,151];
 const kb=prKnee(-4,hy,ba[0],ba[1]), kf=prKnee(4,hy,fa[0],fa[1]);
 const u=(ax,ay,bx,by)=>{const l=Math.hypot(bx-ax,by-ay)||1;return [(bx-ax)/l,(by-ay)/l];}, ut=u(4,hy,kf[0],kf[1]), us=u(kf[0],kf[1],fa[0],fa[1]);
 const br=`M${(kf[0]-ut[0]*5).toFixed(1)} ${(kf[1]-ut[1]*5).toFixed(1)} L${kf[0].toFixed(1)} ${kf[1].toFixed(1)} L${(kf[0]+us[0]*5).toFixed(1)} ${(kf[1]+us[1]*5).toFixed(1)}`;
 const mid=(ax,ay,bx,by,t)=>[ax+(bx-ax)*t,ay+(by-ay)*t,Math.atan2(by-ay,bx-ax)/prRad-90];
 const tt=[mid(-4,hy,kb[0],kb[1],.5),mid(kb[0],kb[1],ba[0],ba[1],.45),mid(4,hy,kf[0],kf[1],.5),mid(kf[0],kf[1],fa[0],fa[1],.45)];
 const sk=(kx,ky,ax,ay)=>{const l=Math.hypot(kx-ax,ky-ay)||1;return `M${ax} ${ay-1} L${(ax+(kx-ax)/l*9).toFixed(1)} ${(ay-1+(ky-ay)/l*9).toFixed(1)}`;};
 const so=[sk(kb[0],kb[1],ba[0],ba[1]),sk(kf[0],kf[1],fa[0],fa[1])];
 const ls=(hx,kx,ky)=>`M${hx} ${(hy-2).toFixed(1)} L${(hx+(kx-hx)*.82).toFixed(1)} ${(hy+(ky-hy)*.82).toFixed(1)}`, lsh=[ls(-4,kb[0],kb[1]),ls(4,kf[0],kf[1])];
 return {tt,so,lsh,b:`M-4 ${hy.toFixed(1)} L${kb[0].toFixed(1)} ${kb[1].toFixed(1)} L${ba[0]} ${ba[1]}`, f:`M4 ${hy.toFixed(1)} L${kf[0].toFixed(1)} ${kf[1].toFixed(1)} L${fa[0].toFixed(1)} ${fa[1]}`, ft:`translate(${B.lu.toFixed(1)} 0)`, br, kx:kf[0], ky:kf[1]};}
/* tatoeages die met de benen meebewegen: ster, hartje, roos, band */
function prTat(tt,i){const [x,y,a]=tt[i], m=['<path d="M0 -3.4 L1 -1 L3.4 -1 L1.4 .5 L2.1 3 L0 1.5 L-2.1 3 L-1.4 .5 L-3.4 -1 L-1 -1Z" fill="#1d1d55"/>',
  '<path d="M0 2.8 C-3.6 .4 -3 -2.8 -1.2 -2.8 C-.4 -2.8 0 -2 0 -1.6 C0 -2 .4 -2.8 1.2 -2.8 C3 -2.8 3.6 .4 0 2.8Z" fill="#c2185b"/>',
  '<circle r="2.6" fill="#c2185b"/><path d="M-1.2 0 a1.2 1.2 0 1 1 1.2 1.2 M0 -2.6 l1.5 -2 M0 2.6 l-1.6 1.8" fill="none" stroke="#1d1d55" stroke-width=".7"/><path d="M1.6 -3.6 q2 0 2.2 -1.6 q-2 -.2 -2.2 1.6z" fill="#1d7a4a"/>',
  '<path d="M-3.4 -1.6 L-1.7 1 L0 -1.6 L1.7 1 L3.4 -1.6 M-3.4 1.4 h6.8" fill="none" stroke="#1d1d55" stroke-width=".9"/>'][i];
 return `<g class="tat" data-i="${i}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${a.toFixed(1)}) scale(1.3)">${m}</g>`;}
function prPlayer(id,x,d,c,st){
 const sc=c.sc||1; if(sc!==1) return `<g transform="translate(${x} 152) scale(${sc}) translate(${-x} -152)">`+prPlayer(id,x,d,Object.assign({},c,{sc:1}),st)+`</g>`;
 const [a,b,f,B]=st, L=prLegs(B), arm=`<g class="armR" transform="rotate(${a.toFixed(1)} 6 76)">${prArmUpper(c)}<g class="armF" transform="rotate(${(b-a).toFixed(1)} 6 63)">${prArmFore(c)}</g></g>`;
 const behind=prBehind(a,b);
 return `<g class="pl" data-id="${id}" transform="translate(${(x+d*B.dx).toFixed(1)} ${B.dy.toFixed(1)}) scale(${d} 1)">
 <ellipse class="pls" cx="0" cy="160" rx="22" ry="4.5" fill="#0b2a1c" opacity=".25" transform="translate(0 ${(-B.dy).toFixed(1)})"/>
 <path class="lgB" d="${L.b}" fill="none" stroke="${c.sk}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
 <path d="M-15.5 148 h5 v5 h-5z" fill="#fff"/><path d="M-21 152.5 q0 -5 6 -5 h4 q4 0 5 5 z" fill="#fff" stroke="${PR_N}" stroke-width="1.4"/><path d="M-21 152.5 h15 v2.2 h-15z" fill="${c.sole}"/>
 ${c.tattoo?prTat(L.tt,0)+prTat(L.tt,1):''}${c.longshorts?`<path class="lsB" d="${L.lsh[0]}" stroke="${c.shorts}" stroke-width="10.5" stroke-linecap="round"/>`:''}${c.socks?`<path class="sokB" d="${L.so[0]}" stroke="${c.socks===1?'#fff':c.socks}" stroke-width="7.6" stroke-linecap="round"/>`:''}
 <path class="lgF" d="${L.f}" fill="none" stroke="${c.sk2}" stroke-width="6.5" stroke-linecap="round" stroke-linejoin="round"/>
 ${c.tattoo?prTat(L.tt,2)+prTat(L.tt,3):''}${c.longshorts?`<path class="lsF" d="${L.lsh[1]}" stroke="${c.shorts}" stroke-width="10.5" stroke-linecap="round"/>`:''}${c.socks?`<path class="sokF" d="${L.so[1]}" stroke="${c.socks===1?'#f4f4f4':c.socks}" stroke-width="7.6" stroke-linecap="round"/>`:''}
 ${c.brace?`<path class="brc" d="${L.br}" fill="none" stroke="#111" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle class="brk" cx="${L.kx.toFixed(1)}" cy="${L.ky.toFixed(1)}" r="1.6" fill="#555"/>`:''}
 <g class="shF" transform="${L.ft}"><path d="M13.5 147 h5 v5 h-5z" fill="#fff"/><path d="M11 151.5 q0 -5 6 -5 h4 q4 0 5 5 z" fill="#fff" stroke="${PR_N}" stroke-width="1.4"/><path d="M11 151.5 h15 v2.2 h-15z" fill="${c.sole}"/>${c.laces?`<path d="M15 148 l3 -.6 M16.5 149.6 l3 -.6" stroke="${c.laces}" stroke-width="1.2" stroke-linecap="round"/>`:''}</g>
 <g class="up" transform="translate(0 ${B.cr.toFixed(1)})">
 ${c.skirt?`<path d="M-12 101 h24 l6 15 q-18 4.5 -36 0z" fill="${c.skirt}"/><path d="M-6 102 l-3 13 M0 102 v14 M6 102 l3 13" stroke="#e0218a" stroke-width="1" opacity=".8"/>`:`<path d="M-11 104 h22 l2 14 q-6 3 -12 0 q-6 3 -13 0z" fill="${c.shorts}"/>${c.stripe?'<path d="M9.5 105 l2 12" stroke="#fff" stroke-width="2.2"/>':''}`}
 <g class="slotB">${behind?arm:''}</g>
 <g class="armB" transform="rotate(${f.toFixed(1)} -6 76)">${prFreeArm(c)}</g>
 ${c.lady?`<path d="M-11 92 h22 l1 11 h-24z" fill="${c.sk}"/><path d="M-12 74 q12 -7 24 0 l1 20 q-13 3 -26 0z" fill="${c.shirt}"/><path d="M-12 74 q4 -3 8 -4 l-1.5 24 q-4 -.5 -7 -1z" fill="${c.shirt2}" opacity=".6"/><circle cx="1" cy="98" r=".9" fill="${c.sk2}"/>`:`<path d="M-12 74 q12 -7 24 0 l2 32 q-14 4 -28 0z" fill="${c.shirt}"/>
 <path d="M-12 74 q4 -3 8 -4 l-2 36 q-5 -1 -8 -2z" fill="${c.shirt2}" opacity=".6"/>`}
 ${c.trim?`<path d="M-5 70.5 q5 5 10 0" fill="none" stroke="${c.trim}" stroke-width="2.4"/><path d="M4 71 l7 3" stroke="${c.trim}" stroke-width="2" opacity=".9"/>`:`<path d="M-4 70 q4 4 8 0" fill="none" stroke="#fff" stroke-width="1.6" opacity=".8"/>`}${c.panel?`<path d="M3 73 q5 -.5 9 1 l2 31.5 q-5.5 1.3 -11 .8z" fill="${c.panel}"/><text x="-5" y="96" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="10" fill="#fff">${c.num}</text>`:''}${c.num?'':'<path d="M-9 90 h18" stroke="#fff" stroke-width="2" opacity=".35"/>'}
 <rect x="-3" y="62" width="6" height="9" rx="2" fill="${c.sk2}"/>
 ${prHairBack(c)}
 ${c.bird?prBird(0):''}
 <circle cx="2" cy="52" r="11.5" fill="${c.sk}"/>
 ${prHairTop(c)}
 <circle cx="-2.5" cy="53" r="2.2" fill="${c.sk2}"/>
 <ellipse cx="4" cy="46" rx="5" ry="2.6" fill="#fff" opacity=".16"/><circle cx="7.5" cy="56" r="2.1" fill="#ff6f86" opacity=".28"/><g class="eye"><ellipse class="ew" cx="8.2" cy="51" rx="2.5" ry="2.9" fill="#fff"/><circle class="pup" cx="8.6" cy="51.2" r="1.55" fill="${PR_N}"/></g>${c.glasses?'<rect x="5" y="48.2" width="7" height="5.2" rx="1.3" fill="rgba(255,255,255,.25)" stroke="#111" stroke-width="1.3"/><path d="M5 49.6 L-1.5 48.6" stroke="#111" stroke-width="1.1"/>':''}${c.lady?`<path d="M7.2 49.3 l1.6 -2 M8.8 49.6 l2 -1.5 M9.8 50.4 l2 -.8" stroke="${PR_N}" stroke-width=".8" stroke-linecap="round"/><path d="M6.5 57.3 q2.5 1.8 5 -.3" fill="none" stroke="#e0218a" stroke-width="1.8" stroke-linecap="round"/>`:`<path class="mth" d="M6.5 57.5 q2.5 1.5 5 -.5" fill="none" stroke="${PR_N}" stroke-width="1.2" stroke-linecap="round"/>`}<ellipse class="mo" cx="9" cy="57.6" rx="1.6" ry="1.9" fill="#5a1f2a" opacity="0"/>
 <path d="M6 46.8 l4 -.8" stroke="${c.hair}" stroke-width="1.4" stroke-linecap="round"/>
 ${c.bird?prBird(1):''}
 <g class="slotF">${behind?'':arm}</g>
 </g></g>`;}
/* speler "Mik": een vogeltje vliegt rondjes om zijn hoofd (voor- en achterlangs) */
function prBird(front){
 const o='M19 39 A17 5.5 0 1 1 -15 39 A17 5.5 0 1 1 19 39';
 const b=`<g transform="scale(${front?1:-1} 1)"><path d="M3 0 l2.8 -1 l-.2 2.1z" fill="#2b8fe0" stroke="#1d1d55" stroke-width=".4"/><ellipse rx="3.3" ry="2.4" fill="#5cc0ff" stroke="#1d1d55" stroke-width=".6"/><circle cx="-2.7" cy="-1.7" r="1.8" fill="#5cc0ff" stroke="#1d1d55" stroke-width=".6"/><path d="M-4.3 -1.8 l-1.8 .55 l1.7 .6z" fill="#f5a623"/><circle cx="-3" cy="-2.1" r=".5" fill="#1d1d55"/><path d="M-.4 -.6 q1.4 -4.4 4.4 -3.4 q-1 2.4 -4.4 3.4z" fill="#2b8fe0" stroke="#1d1d55" stroke-width=".5"><animateTransform attributeName="transform" type="scale" values="1 1;1 -.5;1 1" dur=".22s" repeatCount="indefinite"/></path></g>`;
 return `<g class="bird" aria-hidden="true" opacity="${front?1:0}"><animate attributeName="opacity" values="${front?'1;0':'0;1'}" keyTimes="0;.5" calcMode="discrete" dur="2.6s" repeatCount="indefinite"/><g><animateMotion path="${o}" dur="2.6s" repeatCount="indefinite"/><g transform="scale(${front?1.35:1.1})">${b}</g></g></g>`;}
const prBehind=(a,b)=>PR_UA*Math.sin(a*prRad)+PR_FA*Math.sin(b*prRad)<-6;
/* sporthal; kleuren via CSS-variabelen zodat er ook een avondversie is */
function prHall(u){
 let mesh='';for(let y=74;y<114;y+=5)mesh+=`M164 ${y}h12`;for(let x=165;x<176;x+=3)mesh+=`M${x} 73v40`;
 return `<defs><clipPath id="${u}c"><rect width="340" height="190" rx="14"/></clipPath>
 <linearGradient id="${u}w" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hw1,#c9d6ee)"/><stop offset="1" style="stop-color:var(--hw2,#e7eef9)"/></linearGradient>
 <linearGradient id="${u}f" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--hf1,#3f9a6e)"/><stop offset="1" style="stop-color:var(--hf2,#2b7552)"/></linearGradient>
 <radialGradient id="${u}l" cx=".5" cy="0" r=".9"><stop offset="0" stop-color="#fff" stop-opacity=".7"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
 <rect width="340" height="190" fill="url(#${u}w)"/><rect width="340" height="120" fill="url(#${u}l)" style="opacity:var(--hl,1)"/>
 <path d="M0 18h340M0 22h340" style="stroke:var(--hb,#b4c3df)" stroke-width="1"/>
 <g style="opacity:var(--hlamp,0)"><ellipse cx="85" cy="4" rx="18" ry="3" fill="#fff6d6"/><ellipse cx="255" cy="4" rx="18" ry="3" fill="#fff6d6"/><path d="M67 4 L40 128 H130 L103 4Z M237 4 L210 128 H300 L273 4Z" fill="#fff6d6" opacity=".07"/></g>
 <g class="hban" style="opacity:var(--hban,.5)" aria-hidden="true"><path d="M16 20 L30 24 M324 20 L310 24" stroke="#8a97b5" stroke-width="1.1"/><path d="M30 24 Q170 58 310 24 L310 49 Q170 83 30 49Z" fill="#f07f1a"/><path d="M30 24 Q170 58 310 24" fill="none" stroke="#c95f08" stroke-width="1.2"/><path d="M30 49 Q170 83 310 49" fill="none" stroke="#c95f08" stroke-width="1.2"/><path id="${u}bp" d="M30 42 Q170 76 310 42" fill="none"/><text font-family="Fredoka,sans-serif" font-weight="700" font-size="17" letter-spacing="4" fill="#fff"><textPath href="#${u}bp" startOffset="50%" text-anchor="middle">LUCK RAECK</textPath></text><circle cx="31" cy="25" r="1.6" fill="#c95f08"/><circle cx="309" cy="25" r="1.6" fill="#c95f08"/></g>
 <rect x="0" y="128" width="340" height="7" style="fill:var(--hs,#a9b9d6)"/>
 <path d="M0 135 L340 135 L340 190 L0 190Z" fill="url(#${u}f)"/>
 <path d="M26 135 L10 190 M314 135 L330 190 M44 135 L34 190 M296 135 L306 190 M127.5 135 L122.7 190 M212.5 135 L217.3 190" stroke="#4a95ff" stroke-width="2.2" opacity=".9"/>
 <path d="M18 160 H322" stroke="#4a95ff" stroke-width="2" opacity=".5"/>
 <rect x="164" y="73" width="12" height="40" fill="rgba(255,255,255,.22)"/><path d="${mesh}" style="stroke:var(--hn,#1d1d55)" stroke-width=".6" opacity=".55"/>
 <rect x="163" y="70" width="14" height="4" rx="1.5" fill="#fff" stroke="#1d1d55" stroke-width="1"/>
 <rect x="168.5" y="68" width="3" height="96" rx="1.5" style="fill:var(--hn,#1d1d55)"/><ellipse cx="170" cy="164" rx="9" ry="2.6" fill="#0b2a1c" opacity=".3"/>`;}

/* slagen: [bovenarm, onderarm] per fase; free = vrije arm */
const PR_ST={
 serve:{ready:[165,172],back:[200,218],hit:[150,150],fol:[45,30],free:118},
 lob:  {ready:[160,170],back:[198,215],hit:[150,150],fol:[40,25],free:140},
 svhigh:{ready:[110,172],back:[115,218],hit:[40,120],fol:[5,25],free:60}, // onderhands, maar raakpunt te hoog
 tap:  {ready:[160,170],back:[175,190],hit:[150,150],fol:[160,165],free:140},
 net:  {ready:[140,125],back:[160,168],hit:[120,110],fol:[95,70],free:140},
 drive:{ready:[70,50],back:[-40,-85],hit:[85,88],fol:[115,135],free:150},
 clear:{ready:[-60,-15],back:[-20,-125],hit:[12,12],fol:[95,125],free:22},
 drop: {ready:[-60,-15],back:[-20,-120],hit:[18,18],fol:[60,85],free:22},
 smash:{ready:[-60,-15],back:[-25,-135],hit:[28,28],fol:[115,170],free:22}
};
/* voetenwerk per slag: naar voren/achteren (dx), door de knieën (cr), uitvalspas (lu), sprong */
const PR_MV={serve:{dx:0,cr:1,lu:0},svhigh:{dx:0,cr:0,lu:0},tap:{dx:2,cr:3,lu:3},lob:{dx:9,cr:7,lu:11},net:{dx:12,cr:9,lu:16},drive:{dx:3,cr:4,lu:5},clear:{dx:-8,cr:1,lu:-5},drop:{dx:-8,cr:1,lu:-5},smash:{dx:-5,cr:2,lu:-2,jump:13}};
const PR_NEUTRAL=[70,45],PR_FREE0=165,PR_SLEEP=[172,178],PR_B0={dx:0,dy:0,cr:0,lu:0};
const PR_EASE={io:x=>x<.5?2*x*x:1-Math.pow(-2*x+2,2)/2,in:x=>x*x*x,out:x=>1-Math.pow(1-x,2),lin:x=>x,ob:x=>{const c=1.4;return 1+(c+1)*Math.pow(x-1,3)+c*Math.pow(x-1,2);}};
function prBlade(p,A,B){B=B||PR_B0;const sc=p.sc||1,lx=6+PR_UA*Math.sin(A[0]*prRad)+PR_FA*Math.sin(A[1]*prRad), ly=76-PR_UA*Math.cos(A[0]*prRad)-PR_FA*Math.cos(A[1]*prRad);return [p.x+p.d*sc*(lx+B.dx),152+sc*(ly+B.cr+B.dy-152)];}
const prQ=(q,t)=>[(1-t)*(1-t)*q[0]+2*(1-t)*t*q[2]+t*t*q[4],(1-t)*(1-t)*q[1]+2*(1-t)*t*q[3]+t*t*q[5]];
function prSolveT(a,b,c,x){let lo=0,hi=1;for(let i=0;i<30;i++){const m=(lo+hi)/2;const v=(1-m)**2*a+2*(1-m)*m*b+m*m*c;if((v<x)===(a<c))lo=m;else hi=m;}return (lo+hi)/2;}
const PR_DUR={tap:700,serve:1250,lob:1300,svhigh:1000,net:950,drive:700,clear:1350,drop:1150,smash:560};
const PR_CY={tap:null,serve:-20,lob:-40,svhigh:10,net:30,drive:null,clear:-14,drop:-10,smash:30};

/* plan bouwen uit een scène-beschrijving
   spec.pl = {id:{x,d,c,idle}}; spec.shots = [{who,st,dur,cy}, …, einde]
   einde: {land:x} | {net:1} | {netTape:1} | {body:id} | {under:x} | {catch:{who,st}} */
function prPlan(spec){
 const P=spec.pl, shots=spec.shots||[], hits=[], pend=[]; let t=spec.t0||600, hold=null;
 const seed=prHash(spec.seed||'x');
 for(const id in P){const p=P[id]; if(!p.look) p.look=prLook(p.c,seed+prHash(id)*7,/^orange$|^blue2$/.test(p.c));
  /* speler "Mik": Blauw is altijd een lange kale man met een zwarte brace om zijn knie, met een vogeltje dat rond zijn hoofd vliegt */
  if(typeof S!=='undefined'&&S.current==='Mik'&&p.c==='blue') p.look=Object.assign({},p.look,{sk:'#eab68e',sk2:'#d39a6e',hair:'#5a3a28',style:'bald',brace:1,bird:1,sc:1.1});
  /* speler "barbie": Oranje is een vrouw met een lange blonde staart, felroze rokje en topje en tatoeages op haar benen */
  if(typeof S!=='undefined'&&S.current==='barbie'&&p.c==='orange') p.look=Object.assign({},p.look,{sk:'#f6d2b5',sk2:'#e8bb98',hair:'#f3d36b',style:'barbie',shirt:'#ff3fa4',shirt2:'#e0218a',sleeve:'#f6d2b5',sleeve2:'#e8bb98',skirt:'#ff3fa4',tattoo:1,lady:1,sc:1.06,sole:'#ff3fa4'});
  /* speler "Joey": Blauw is een jongen met blonde krulletjes, grijs petje, donkerrood shirt, zwarte broek en witte sokken */
  if(typeof S!=='undefined'&&S.current==='Joey'&&p.c==='blue') p.look=Object.assign({},p.look,{sk:'#f3c9a8',sk2:'#e2b08a',hair:'#e8c66e',style:'joey',shirt:'#8c2a2c',shirt2:'#6f1f22',trim:'#dd3a2f',shorts:'#1b1b1f',stripe:1,socks:1,sole:'#1b1b1f',sc:1.03});
  /* speler "Sylvian": Blauw in een donkerblauw shirt met bordeauxrode mouwen en zijpanden (nummer 21), lange zwarte broek, donkere sokken en een bril */
  if(typeof S!=='undefined'&&S.current==='Sylvian'&&p.c==='blue') p.look=Object.assign({},p.look,{sk:'#f3c9a8',sk2:'#e2b08a',hair:'#6b4a2e',style:'short',shirt:'#1f2a4d',shirt2:'#161e38',sleeve:'#9b2335',sleeve2:'#7e1b2b',panel:'#9b2335',num:'21',shorts:'#141416',longshorts:1,socks:'#1c2340',laces:'#2fb7b0',glasses:1,sole:'#e9edf2',sc:1.04});
  p.sc=p.look.sc||1;}
 if(shots.length&&/^(serve|svhigh)$/.test(shots[0].st)) {hold=shots[0].who; t=Math.max(t,1000);}
 /* 1. tijden */
 for(let i=0;i<shots.length;i++){const s=shots[i]; if(!s.st) break; const nx=shots[i+1]||{};
  hits.push({who:s.who,st:s.st,t});
  const dur=s.dur||PR_DUR[s.st], durs=(nx.body||nx.net||nx.netTape)?[dur,s.drop||480]:[dur];
  pend.push({t,s,nx,durs}); t+=durs[0]+(durs[1]||0);
  if(nx.catch) hits.push({who:nx.catch.who,st:nx.catch.st,t});
 }
 /* 2. armen */
 const K={}, BK={};
 for(const id in P){const p=P[id], idle=p.idle||PR_NEUTRAL, my=hits.filter(h=>h.who===id);
  const sv0=my.length&&/^(serve|svhigh)$/.test(my[0].st)&&my[0].t===hits[0].t;
  const k=[[0, sv0?PR_ST[my[0].st].ready:idle, sv0?PR_ST[my[0].st].free:(p.free0!=null?p.free0:PR_FREE0),'io']];
  const push=(tt,a,f,e)=>{const L=k[k.length-1]; if(tt<=L[0]) tt=L[0]+1; k.push([tt,a,f,e||'io']);};
  const opt=(tt,a,f,e)=>{const L=k[k.length-1]; if(tt>L[0]) k.push([tt,a,f,e||'io']);};
  /* lichaam */
  const bk=[[0,0,0,sv0?1:0,0,'io']];
  const bpush=(tt,b,e)=>{const L=bk[bk.length-1]; if(tt<=L[0]) tt=L[0]+1; bk.push([tt,b.dx,b.dy||0,b.cr,b.lu,e||'io']);};
  const bopt=(tt,b,e)=>{const L=bk[bk.length-1]; if(tt>L[0]) bk.push([tt,b.dx,b.dy||0,b.cr,b.lu,e||'io']);};
  my.forEach((h,j)=>{const S=PR_ST[h.st], M=PR_MV[h.st], T=h.t, idx=hits.indexOf(h), opp=idx>0?hits[idx-1].t:0, L=k[k.length-1], nT=my[j+1]?my[j+1].t:1e9;
   if(Math.max(opp+60,L[0]+1)<T-470) opt(Math.max(opp+60,L[0]+1),L[1],L[2]);
   opt(Math.min(opp+520,T-470),S.ready,S.free);
   opt(T-450,S.ready,S.free);
   push(Math.max(T-200,k[k.length-1][0]+1),S.back,S.free);
   push(T,S.hit,S.free,'in');
   opt(Math.min(T+260,nT-480),S.fol,(S.free+PR_FREE0)/2,'ob');   // doorzwaai, schiet iets door en veert terug
   if(nT-T>1500) opt(T+720,idle,p.free0!=null?p.free0:PR_FREE0);
   /* voetenwerk: zodra de tegenstander slaat, door de knieën en naar de shuttle toe */
   const BL=bk[bk.length-1];
   if(idx>0&&Math.max(opp+80,BL[0]+1)<T-520) bopt(Math.max(opp+80,BL[0]+1),{dx:BL[1],cr:BL[3],lu:BL[4]});
   if(idx>0) bopt(Math.min(opp+300,T-520),{dx:BL[1],cr:4,lu:BL[4]});
   if(M.jump){
    bopt(T-360,{dx:M.dx,cr:11,lu:M.lu});                    // afzetten: diep door de knieën (aanloop)
    bpush(T,{dx:M.dx,dy:-M.jump,cr:0,lu:M.lu},'out');      // in de lucht raken
    bopt(Math.min(T+300,nT-500),{dx:M.dx,dy:0,cr:9,lu:M.lu},'in'); // landen en inveren
   } else {
    bopt(T-300,{dx:M.dx,cr:M.cr,lu:M.lu});
    bpush(T,{dx:M.dx,cr:M.cr,lu:M.lu});
   }
   if(nT-T>1500){bopt(T+380,{dx:M.dx,cr:Math.max(2,M.cr*.6),lu:M.lu}); bopt(T+950,{dx:0,cr:2,lu:0});}
  });
  if(!my.length&&hits.length&&!p.idle) bopt(hits[0].t+300,{dx:0,cr:3,lu:0});
  (spec.keys&&spec.keys[id]||[]).forEach(x=>push(x[0],x[1],x[2]==null?k[k.length-1][2]:x[2],x[3]));
  (spec.bkeys&&spec.bkeys[id]||[]).forEach(x=>bpush(x[0],{dx:x[1],dy:x[2],cr:x[3],lu:x[4]},x[5]));
  K[id]=k; BK[id]=bk;}
 const bodyAt=(id,e)=>prBody(BK[id],e);
 /* 3. vluchten tussen de echte raakpunten */
 const flights=[];
 for(const f of pend){const {s,nx,durs}=f; const S=PR_ST[s.st], C1=prBlade(P[s.who],S.hit,bodyAt(s.who,f.t)); let segs, endAng=null, clear=true; const cy=s.cy!=null?s.cy:PR_CY[s.st];
  const arr=f.t+durs[0];
  if(nx.st){const C2=prBlade(P[nx.who],PR_ST[nx.st].hit,bodyAt(nx.who,arr)); segs=[[C1[0],C1[1],0,cy,C2[0],C2[1]]];}
  else if(nx.catch){const C2=prBlade(P[nx.catch.who],PR_ST[nx.catch.st].hit,bodyAt(nx.catch.who,arr)); segs=[[C1[0],C1[1],0,cy,C2[0],C2[1]]];}
  else if(nx.land!=null){segs=[[C1[0],C1[1],0,cy,nx.land,PR_FLOOR]]; endAng=nx.stand?0:nx.land>C1[0]?-80.7:80.7;}
  else if(nx.body){const b=P[nx.body],B=bodyAt(nx.body,arr),bsc=b.sc||1,bx=b.x+b.d*bsc*(B.dx-2),by=152+bsc*(92+B.cr-152); segs=[[C1[0],C1[1],0,cy,bx,by],[bx,by,bx-b.d*10,110,bx-b.d*16,PR_FLOOR]]; endAng=b.d>0?80.7:-80.7;}
  else if(nx.net||nx.netTape){const side=C1[0]<170?-1:1, nxp=170+side*(nx.netTape?3:7), ny=nx.netTape?72:96;
   segs=[[C1[0],C1[1],0,s.cy!=null?s.cy:(nx.netTape?20:70),nxp,ny],[nxp,ny,nxp+side*8,ny+18,170+side*(nx.netTape?24:12),PR_FLOOR]]; endAng=side<0?80.7:-80.7; clear=false;}
  else if(nx.under!=null){segs=[[C1[0],C1[1],0,124,nx.under,PR_FLOOR]]; endAng=nx.under>C1[0]?-80.7:80.7; clear=false;}
  const q=segs[0]; q[2]=(q[0]+q[4])/2;
  if(q[3]==null) q[3]=(q[1]+q[5])/2-6;
  /* hoogste punt van de vlucht blijft in beeld */
  { let pk=Math.min(...[0.1,.2,.3,.4,.5,.6,.7,.8,.9].map(t=>prQ(q,t)[1])); while(pk<10&&q[3]<q[1]){q[3]+=3; pk=Math.min(...[0.1,.2,.3,.4,.5,.6,.7,.8,.9].map(t=>prQ(q,t)[1]));} }
  if(clear&&(q[0]-170)*(q[4]-170)<0){for(let it=0;it<60;it++){const t2=prSolveT(q[0],q[2],q[4],170);const y=prQ(q,t2)[1];if(y<60)break;q[3]-=4;}}
  flights.push({t:f.t,segs,durs,endAng,hit:true});
 }
 (spec.extraFlights||[]).forEach(f=>flights.push(f));
 let END=flights.length?Math.max(...flights.map(f=>f.t+f.durs.reduce((a,b)=>a+b,0))):(spec.dur||1600);
 if(spec.dur) END=Math.max(END,spec.dur);
 const caught=shots.some(s=>s.catch);
 return {P,flights,hits,K,BK,END,hold,caught,legs:spec.legs||{},spec};
}
function prBody(bk,e){
 if(!bk||e<=bk[0][0]){const b=bk?bk[0]:[0,0,0,0,0];return {dx:b[1],dy:b[2],cr:b[3],lu:b[4]};}
 for(let i=1;i<bk.length;i++){ if(e<=bk[i][0]){const A=bk[i-1],B=bk[i],x=PR_EASE[B[5]]((e-A[0])/(B[0]-A[0]));const m=j=>A[j]+(B[j]-A[j])*x;return {dx:m(1),dy:m(2),cr:m(3),lu:m(4)};}}
 const L=bk[bk.length-1]; return {dx:L[1],dy:L[2],cr:L[3],lu:L[4]};}
function prArm(k,e){
 const mix=(A,B,x)=>[A[0]+(B[0]-A[0])*x,A[1]+(B[1]-A[1])*x];
 if(e<=k[0][0]) return [k[0][1],k[0][2]];
 for(let i=1;i<k.length;i++){ if(e<=k[i][0]){const A=k[i-1],B=k[i],x=PR_EASE[B[3]]((e-A[0])/(B[0]-A[0]));return [mix(A[1],B[1],x),A[2]+(B[2]-A[2])*x];}}
 const L=k[k.length-1]; return [L[1],L[2]];}
const prDrag=t=>t*(1.55-0.55*t);
function prHand(pl,id,e){const p=pl.P[id],sc=p.sc||1,fr=prArm(pl.K[id],e)[1]*prRad,B=prBody(pl.BK[id],e);
 return [p.x+p.d*sc*(B.dx-6+23.5*Math.sin(fr)), 152+sc*(76+B.cr+B.dy-23.5*Math.cos(fr)+9-152)];}
function prShuttle(pl,e){
 const F=pl.flights;
 for(const f of F){const D=f.durs.reduce((a,b)=>a+b,0); if(e>=f.t&&e<f.t+D) return prFl(f,e-f.t);}
 if(F.length&&e<F[0].t){
  if(pl.hold){const C=F[0].segs[0],H=prHand(pl,pl.hold,e);
   const k=Math.max(0,Math.min(1,(e-(F[0].t-230))/230)); return {x:H[0]+(C[0]-H[0])*k*k,y:H[1]+(C[1]-H[1])*k*k,a:180,v:1};}
  if(F[0].pre) return {x:F[0].segs[0][0],y:F[0].segs[0][1],a:F[0].preA||0,v:1};
  return {v:0};}
 if(!F.length){ if(pl.spec.holdStatic){const H=prHand(pl,pl.spec.holdStatic,e); return {x:H[0],y:H[1],a:180,v:1};} return {v:0};}
 let last=F[0]; F.forEach(f=>{if(f.t>=last.t) last=f;}); const r=prFl(last,1e9);
 const D=last.durs.reduce((a,b)=>a+b,0), el=e-last.t-D;
 if(last.endAng!=null&&!last.noPuff&&el>=0&&el<300){ const k=el/300; r.y-=Math.sin(k*Math.PI)*6*(1-k*.4); r.a+=Math.sin(k*Math.PI)*12*(last.endAng>0?-1:1); }
 return r;
}
function prFl(f,el){
 let si=0; while(si<f.segs.length-1&&el>f.durs[si]){el-=f.durs[si];si++;}
 const q=f.segs[si], t0=Math.min(1,el/f.durs[si]), t=f.lin?t0:(si===0?prDrag(t0):t0*t0*(1.6-0.6*t0));
 const [x,y]=prQ(q,t);
 const dx=2*(1-t)*(q[2]-q[0])+2*t*(q[4]-q[2]), dy=2*(1-t)*(q[3]-q[1])+2*t*(q[5]-q[3]);
 let a=f.fixA!=null?f.fixA:Math.atan2(dy,dx)/prRad-90;
 if(f.spin) a=(1-Math.pow(1-Math.min(1,(el+(si?f.durs[0]:0))/f.durs.reduce((p,c)=>p+c,0)),2))*f.spin;
 if(f.endAng!=null&&si===f.segs.length-1&&t0>.86&&f.fixA==null&&!f.spin){let d=((f.endAng-a+540)%360)-180; a=a+d*((t0-.86)/.14);}
 return {x,y,a,v:1};}
/* toestand op tijd e (voor zowel het stilstaande eindbeeld als de animatie) */
function prState(pl,e){
 const ee=pl.caught?Math.min(e,pl.END):e, arms={};
 for(const id in pl.P){const [A,f]=prArm(pl.K[id],ee); const B=Object.assign({},prBody(pl.BK[id],ee)); const L=pl.legs[id]; if(L){const k=Math.max(0,Math.min(1,(e-L[0])/(L[1]-L[0])));B.lu+=L[2]*PR_EASE.io(k);} arms[id]=[A[0],A[1],f,B];}
 return {arms,sh:prShuttle(pl,ee)};}

let prUid=0;
function prScene(spec,label){
 const pl=prPlan(spec), u='pr'+(++prUid), st=prState(pl,pl.END+900);
 let g=`<svg class="pro" viewBox="0 0 340 190" width="340" height="190" role="img" aria-label="${label||'Twee spelers spelen badminton'}" data-u="${u}"><g clip-path="url(#${u}c)">`+prHall(u);
 g+=`<g class="cam"><g class="trail"></g><g class="swoosh"></g><ellipse class="shs" cx="0" cy="157" rx="5" ry="1.4" fill="#0b2a1c" opacity="0"/>`;
 (spec.under||[]).forEach(x=>g+=x);
 const order=Object.keys(pl.P).sort((a,b)=>(pl.P[a].z||0)-(pl.P[b].z||0));
 order.forEach(id=>{const p=pl.P[id];g+=prPlayer(id,p.x,p.d,p.look,st.arms[id]);});
 const s=st.sh;
 g+=`<g class="hitfx" opacity="0"><circle r="9" fill="none" stroke="#fff" stroke-width="2.2"/><path d="M0 -14v-4M0 14v4M-14 0h-4M14 0h4M10 -10l3 -3M-10 10l-3 3M10 10l3 3M-10 -10l-3 -3" stroke="#fff" stroke-width="2" stroke-linecap="round"/></g>`;
 g+=`<g class="psh"${s.v?'':' opacity="0"'} transform="translate(${(s.x||0).toFixed(1)} ${(s.y||0).toFixed(1)}) rotate(${(s.a||0).toFixed(1)}) translate(-16 -22.5)">${SHUTTLE_INNER}</g>`;
 g+=`<g class="puff" opacity="0"><circle r="4" fill="#fff"/><circle cx="6" cy="-2" r="3" fill="#fff"/><circle cx="-6" cy="-1.5" r="3" fill="#fff"/></g>`;
 (spec.over||[]).forEach(x=>g+=x);
 /* bij "welke slag is dit?": rode stippelcirkel om het raakpunt van de bedoelde slag */
 if(spec.markHit!=null){ const h=pl.hits[spec.markHit], f=h&&pl.flights.find(f=>f.hit&&Math.abs(f.t-h.t)<2);
  if(f){ const [cx,cy]=f.segs[0], up=cy>40, ty=up?cy-21:cy+30;
   g+=`<g class="hitmark" data-at="${Math.max(0,h.t-280)}" style="opacity:0" aria-hidden="true"><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="14" fill="rgba(255,255,255,.18)" stroke="#fff" stroke-width="4.6" stroke-dasharray="4.5 3.2"/><circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="14" fill="none" stroke="#e0262b" stroke-width="2.6" stroke-dasharray="4.5 3.2"><animateTransform attributeName="transform" type="rotate" from="0 ${cx.toFixed(1)} ${cy.toFixed(1)}" to="360 ${cx.toFixed(1)} ${cy.toFixed(1)}" dur="6s" repeatCount="indefinite"/></circle>
   <g transform="translate(${cx.toFixed(1)} ${ty.toFixed(1)})"><rect x="-27" y="-9" width="54" height="15" rx="7.5" fill="#e0262b"/><text y="2.6" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="9.5" fill="#fff">deze slag</text></g></g>`; } }
 if(spec.names!==false) g+=`<text x="${spec.nameB||62}" y="182" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="#fff">Blauw</text><text x="${spec.nameO||278}" y="182" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="13" fill="#fff">Oranje</text>`;
 g+='</g></g></svg>';
 PR_PLANS[u]=pl;
 return g;}
const PR_PLANS={};
function proAnim(sv,done){
 done=done||function(){};
 const pl=PR_PLANS[sv.dataset.u]; if(!pl){done();return;}
 const $=s=>sv.querySelector(s), sh=$('.psh'), tr=$('.trail'), sw=$('.swoosh'), shs=$('.shs'), cam=$('.cam'), hf=$('.hitfx'), pf=$('.puff'), ends=sv.querySelectorAll('.endonly'), timed=sv.querySelectorAll('[data-at]');
 const PLs={}; sv.querySelectorAll('.pl').forEach(g=>{const q=c=>g.querySelector(c);PLs[g.dataset.id]={g,R:q('.armR'),F:q('.armF'),B:q('.armB'),lb:q('.lgB'),lf:q('.lgF'),br:q('.brc'),bk:q('.brk'),tats:[...g.querySelectorAll('.tat')],sB:q('.sokB'),sF:q('.sokF'),lB:q('.lsB'),lF:q('.lsF'),pony:q('.pony'),sf2:q('.shF'),up:q('.up'),sd:q('.pls'),sb:q('.slotB'),sf:q('.slotF'),pup:q('.pup'),ew:q('.ew'),mth:q('.mth'),mo:q('.mo')};});
 const END=pl.END, TOTAL=END+900, hist=[];
 const apply=e=>{const st=prState(pl,e), stp=prState(pl,Math.max(0,e-45)), fin=e>=TOTAL; let swd='';
  for(const id in st.arms){const [a,b,f,B]=st.arms[id], o=PLs[id], p=pl.P[id]; if(!o) continue;
   o.g.setAttribute('transform',`translate(${(p.x+p.d*B.dx).toFixed(1)} ${B.dy.toFixed(1)}) scale(${p.d} 1)`);
   o.sd.setAttribute('transform',`translate(0 ${(-B.dy).toFixed(1)})`); o.sd.setAttribute('rx',(22+B.dy*.6).toFixed(1));
   const L=prLegs(B); o.lb.setAttribute('d',L.b); o.lf.setAttribute('d',L.f); if(o.sB){o.sB.setAttribute('d',L.so[0]);o.sF.setAttribute('d',L.so[1]);}
   if(o.lB){o.lB.setAttribute('d',L.lsh[0]);o.lF.setAttribute('d',L.lsh[1]);}
   if(o.tats.length) o.tats.forEach(t=>{const v=L.tt[+t.dataset.i];t.setAttribute('transform',`translate(${v[0].toFixed(1)} ${v[1].toFixed(1)}) rotate(${v[2].toFixed(1)}) scale(1.3)`);});
   if(o.pony){const va=(a-(o.pa0==null?a:o.pa0)), vy=B.dy-(o.py0==null?B.dy:o.py0); o.pa0=a; o.py0=B.dy;
     o.pv=(o.pv||0)*0.86+(-va*0.9+vy*2.2)*0.5-(o.pr||0)*0.12; o.pr=Math.max(-55,Math.min(40,(o.pr||0)+o.pv)); o.pony.setAttribute('transform',`rotate(${o.pr.toFixed(1)} -8 45)`);}
   if(o.br){o.br.setAttribute('d',L.br);o.bk.setAttribute('cx',L.kx.toFixed(1));o.bk.setAttribute('cy',L.ky.toFixed(1));} o.sf2.setAttribute('transform',L.ft);
   /* squash and stretch: rek uit in de sprong, iets inzakken bij door de knieën gaan */
   const vy=(B.dy-stp.arms[id][3].dy)/45, ss=fin?1:Math.max(.9,Math.min(1.09,(B.dy<-.5?1+Math.min(.08,Math.abs(vy)*1.6):1)));
   o.up.setAttribute('transform',`translate(0 ${B.cr.toFixed(1)})`+(ss!==1?` translate(0 112) scale(${(1/Math.sqrt(ss)).toFixed(3)} ${ss.toFixed(3)}) translate(0 -112)`:''));
   /* ogen volgen de shuttle en knipperen af en toe */
   if(o.pup){ const sc=p.sc||1, hx=p.x+p.d*sc*(B.dx+8), hy=152+sc*(51+B.cr+B.dy-152), s0=st.sh;
     let lx=1, ly=0; if(s0.v){ lx=(s0.x-hx)*p.d; ly=s0.y-hy; const n=Math.hypot(lx,ly)||1; lx/=n; ly/=n; }
     o.pup.setAttribute('cx',(8.4+lx*1.1).toFixed(2)); o.pup.setAttribute('cy',(51.1+ly*1.2).toFixed(2));
     const bt=(e+(id.charCodeAt(0)*397))%3300, bl=bt<120?Math.sin(bt/120*Math.PI):0; o.ew.parentNode.setAttribute('transform',bl>0&&!fin?`translate(0 51) scale(1 ${(1-bl*.9).toFixed(2)}) translate(0 -51)`:'');
     /* mond open van inspanning bij een harde slag */
     const hh=pl.hits.find(h=>h.who===id&&/smash|clear|drive/.test(h.st)&&Math.abs(e-h.t)<160&&!fin);
     if(o.mth){o.mth.setAttribute('opacity',hh?0:1); o.mo.setAttribute('opacity',hh?1:0);} }
   /* snelle slag: een veeg achter het racket */
   if(!fin){ const pa=stp.arms[id], b0=prBlade(p,[pa[0],pa[1]],pa[3]), b1=prBlade(p,[a,b],B), d=Math.hypot(b1[0]-b0[0],b1[1]-b0[1]);
     if(d>16){ const pm=prState(pl,Math.max(0,e-22)).arms[id], bm=prBlade(p,[pm[0],pm[1]],pm[3]); swd+=`<path d="M${b0[0].toFixed(1)} ${b0[1].toFixed(1)} Q${bm[0].toFixed(1)} ${bm[1].toFixed(1)} ${b1[0].toFixed(1)} ${b1[1].toFixed(1)}" fill="none" stroke="#fff" stroke-width="${Math.min(9,d/5).toFixed(1)}" stroke-linecap="round" opacity="${Math.min(.5,(d-16)/60+.15).toFixed(2)}"/>`; } }
   o.R.setAttribute('transform',`rotate(${a.toFixed(1)} 6 76)`); o.F.setAttribute('transform',`rotate(${(b-a).toFixed(1)} 6 63)`); o.B.setAttribute('transform',`rotate(${f.toFixed(1)} -6 76)`);
   const bh=prBehind(a,b); if(bh&&o.R.parentNode!==o.sb) o.sb.appendChild(o.R); else if(!bh&&o.R.parentNode!==o.sf) o.sf.appendChild(o.R);}
  sw.innerHTML=swd;
  const s=st.sh; sh.setAttribute('opacity',s.v?1:0);
  /* schaduw van de shuttle op de vloer: hoe hoger, hoe kleiner en vager */
  if(s.v&&s.y<150){ const hgt=Math.max(0,152-s.y); shs.setAttribute('cx',s.x.toFixed(1)); shs.setAttribute('rx',Math.max(2,6-hgt/30).toFixed(1)); shs.setAttribute('opacity',Math.max(0,.28-hgt/500).toFixed(2)); } else shs.setAttribute('opacity',0);
  /* camera: korte schok bij een smash */
  const sm=pl.hits.find(h=>h.st==='smash'&&e>=h.t&&e<h.t+150);
  cam.setAttribute('transform',sm&&!fin?`translate(${(Math.sin(e*.9)*2.2*(1-(e-sm.t)/150)).toFixed(2)} ${(Math.cos(e*.7)*1.6*(1-(e-sm.t)/150)).toFixed(2)})`:'');
  if(s.v) sh.setAttribute('transform',`translate(${s.x.toFixed(1)} ${s.y.toFixed(1)}) rotate(${s.a.toFixed(1)}) translate(-16 -22.5)`);
  const flying=pl.flights.some(f=>e>=f.t&&e<f.t+f.durs.reduce((p,c)=>p+c,0));
  if(flying&&s.v){hist.push([s.x,s.y]); if(hist.length>12) hist.shift();} else if(hist.length) hist.shift();
  tr.innerHTML=hist.map((p,i)=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="${(0.6+i*0.13).toFixed(2)}" fill="#fff" opacity="${(i/hist.length*.8).toFixed(2)}"/>`).join('');
  const hv=pl.flights.find(f=>f.hit&&e>=f.t&&e<f.t+160);
  if(hv){const q=(e-hv.t)/160;hf.setAttribute('opacity',(1-q).toFixed(2));hf.setAttribute('transform',`translate(${hv.segs[0][0].toFixed(1)} ${hv.segs[0][1].toFixed(1)}) scale(${(.5+q).toFixed(2)})`);} else hf.setAttribute('opacity',0);
  const lf=pl.flights.filter(f=>f.endAng!=null&&!f.noPuff).map(f=>[f.t+f.durs.reduce((p,c)=>p+c,0),f.segs[f.segs.length-1]]).find(z=>e>=z[0]&&e<z[0]+500);
  if(lf){const k=(e-lf[0])/500;pf.setAttribute('opacity',(1-k).toFixed(2));pf.setAttribute('transform',`translate(${lf[1][4]} ${PR_FLOOR+6-k*6}) scale(${(.6+k*1.2).toFixed(2)})`);} else pf.setAttribute('opacity',0);
  ends.forEach(m=>m.style.opacity=e>END?Math.min(1,(e-END)/250):0);
  timed.forEach(m=>{const a=+m.dataset.at, z=m.dataset.to?+m.dataset.to:1e9; m.style.opacity=e<a?0:e>z?Math.max(0,1-(e-z)/200):Math.min(1,(e-a)/200);});
 };
 sv.__apply=apply;
 if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches){apply(TOTAL);done();return;}
 const t0=performance.now(); sv.dataset.run=t0; sv.__skip=false;
 (function step(now){ if(sv.dataset.run!=String(t0)) return; const e=sv.__skip?TOTAL:Math.max(0,now-t0); apply(Math.min(e,TOTAL)); if(e<TOTAL) requestAnimationFrame(step); else done(); })(t0);
}

/* ---------- alle scènes ---------- */
return {scene:prScene,anim:proAnim,B:(x=>({x,d:1,c:'blue'})),O:(x=>({x,d:-1,c:'orange'}))};
})();

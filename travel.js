/* "מצלמים את המילה" – travel photo game for Echo English.
   Loaded on demand by index.html; talks to the app through window.EchoAPI.
   Content: one record per word (level, postcard, en, he, picture), progress kept per learner in p.trav. */
(function(){
'use strict';
const A=window.EchoAPI;
const PTS=2; /* the app's value for a correct answer */

/* ---------- pictures (flat illustrations, viewBox 0 0 100 100) ---------- */
const I={
 passport:'<rect x="22" y="12" width="56" height="76" rx="6" fill="#7F1D1D"/><rect x="26" y="16" width="48" height="68" rx="4" fill="none" stroke="#B45309" stroke-width="1.5"/><circle cx="50" cy="44" r="13" fill="none" stroke="#F5B700" stroke-width="3"/><path d="M37 44h26M50 31v26M41 36q9 8 18 0M41 52q9-8 18 0" stroke="#F5B700" stroke-width="1.6" fill="none"/><rect x="34" y="66" width="32" height="4" rx="2" fill="#F5B700"/><rect x="38" y="73" width="24" height="3" rx="1.5" fill="#F5B700" opacity=".7"/>',
 suitcase:'<rect x="40" y="10" width="20" height="10" rx="4" fill="none" stroke="#1E3A8A" stroke-width="4"/><rect x="22" y="18" width="56" height="64" rx="9" fill="#3B82F6"/><path d="M36 22v56M64 22v56" stroke="#1D4ED8" stroke-width="4"/><rect x="22" y="46" width="56" height="5" fill="#1D4ED8" opacity=".5"/><circle cx="32" cy="88" r="5" fill="#1F2937"/><circle cx="68" cy="88" r="5" fill="#1F2937"/>',
 ticket:'<g transform="rotate(-10 50 50)"><path d="M10 30h80v14a6 6 0 0 0 0 12v14H10V56a6 6 0 0 0 0-12z" fill="#FDE68A"/><path d="M66 32v36" stroke="#D97706" stroke-width="1.5" stroke-dasharray="3 3"/><path d="M20 47l10-4 10 2 6-6 3 1-4 8 8 2-1 3-9-2-9 4z" fill="#2563EB"/><rect x="20" y="58" width="36" height="3" rx="1.5" fill="#B45309"/><path d="M72 38v24M75 38v24M79 38v24M82 38v24M84 38v24" stroke="#1F2937" stroke-width="1.6"/></g>',
 backpack:'<path d="M36 22q14-14 28 0" stroke="#166534" stroke-width="5" fill="none"/><rect x="24" y="22" width="52" height="66" rx="16" fill="#16A34A"/><rect x="32" y="54" width="36" height="26" rx="7" fill="#15803D"/><path d="M32 62h36" stroke="#FACC15" stroke-width="2"/><rect x="45" y="30" width="10" height="16" rx="4" fill="#15803D"/><path d="M24 40q-8 20 2 40M76 40q8 20-2 40" stroke="#166534" stroke-width="4" fill="none"/>',
 trolley:'<path d="M70 16v58H22" stroke="#64748B" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M62 16h16" stroke="#475569" stroke-width="6" stroke-linecap="round"/><rect x="26" y="38" width="38" height="30" rx="5" fill="#F97316"/><rect x="30" y="26" width="26" height="14" rx="4" fill="#A855F7"/><path d="M45 38v30" stroke="#EA580C" stroke-width="3"/><circle cx="28" cy="82" r="7" fill="#1F2937"/><circle cx="62" cy="82" r="7" fill="#1F2937"/>',
 gate:'<rect x="18" y="14" width="64" height="18" rx="4" fill="#1E293B"/><text x="50" y="28" text-anchor="middle" font-family="Arial" font-weight="800" font-size="13" fill="#FACC15">GATE B12</text><path d="M22 92V40h56v52" fill="#CBD5E1"/><path d="M30 92V48h40v44" fill="#334155"/><path d="M34 92l8-30h16l8 30" fill="#475569"/><rect x="38" y="66" width="24" height="3" fill="#94A3B8"/>',
 plane:'<path d="M8 54q0-8 10-8h60q14 0 18 8-4 8-18 8H18Q8 62 8 54z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.5"/><path d="M40 52L56 22h8L58 52z" fill="#3B82F6"/><path d="M44 58L60 84h8L60 58z" fill="#2563EB"/><path d="M12 48L6 30h8l10 18z" fill="#3B82F6"/><path d="M84 50q6 1 8 4h-10z" fill="#0EA5E9"/><path d="M26 52h4M34 52h4M66 52h4M74 52h4" stroke="#93C5FD" stroke-width="3" stroke-linecap="round"/>',
 pilot:'<path d="M20 96q2-28 30-28t30 28z" fill="#1E3A8A"/><path d="M38 70l12 14 12-14" fill="#fff"/><path d="M48 76h4v18h-4z" fill="#1F2937"/><path d="M24 88h14M62 88h14" stroke="#F5B700" stroke-width="3"/><circle cx="50" cy="48" r="17" fill="#FDBA74"/><path d="M30 36q20-18 40 0v4H30z" fill="#1E3A8A"/><rect x="28" y="38" width="44" height="5" rx="2" fill="#111827"/><circle cx="50" cy="31" r="3.5" fill="#F5B700"/><circle cx="44" cy="50" r="2" fill="#1F2937"/><circle cx="56" cy="50" r="2" fill="#1F2937"/><path d="M45 57q5 4 10 0" stroke="#9A3412" stroke-width="2" fill="none"/>',
 seat:'<rect x="30" y="10" width="34" height="56" rx="10" fill="#2563EB"/><rect x="34" y="8" width="26" height="14" rx="6" fill="#F8FAFC"/><rect x="26" y="60" width="50" height="16" rx="7" fill="#1D4ED8"/><path d="M24 52h12v8H24zM68 52h12v8H68z" fill="#64748B"/><path d="M34 76l-4 14M66 76l4 14" stroke="#475569" stroke-width="5" stroke-linecap="round"/>',
 runway:'<path d="M38 8h24l26 86H12z" fill="#475569"/><path d="M50 14v8M50 30v10M50 48v12M50 68v14" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><path d="M38 8L12 94M62 8l26 86" stroke="#E2E8F0" stroke-width="2"/><circle cx="34" cy="26" r="2" fill="#FACC15"/><circle cx="28" cy="48" r="2.4" fill="#FACC15"/><circle cx="21" cy="72" r="2.8" fill="#FACC15"/><circle cx="66" cy="26" r="2" fill="#FACC15"/><circle cx="72" cy="48" r="2.4" fill="#FACC15"/><circle cx="79" cy="72" r="2.8" fill="#FACC15"/>',
 harbour:'<rect x="6" y="50" width="88" height="44" rx="6" fill="#38BDF8"/><path d="M6 62q11-5 22 0t22 0 22 0 22 0" stroke="#E0F2FE" stroke-width="2" fill="none"/><rect x="40" y="30" width="20" height="64" fill="#A16207"/><path d="M40 40h20M40 52h20M40 64h20M40 76h20" stroke="#713F12" stroke-width="1.5"/><path d="M12 70h22l-4 8H16z" fill="#F8FAFC"/><path d="M22 70V56l8 12z" fill="#F43F5E"/><path d="M66 74h24l-4 8H70z" fill="#FACC15"/><path d="M77 74V58l8 14z" fill="#fff"/><rect x="36" y="30" width="5" height="8" rx="2" fill="#1F2937"/><rect x="59" y="30" width="5" height="8" rx="2" fill="#1F2937"/>',
 ferry:'<path d="M6 60h84l-10 20H16z" fill="#1E40AF"/><rect x="18" y="42" width="60" height="18" rx="3" fill="#F8FAFC"/><rect x="28" y="30" width="38" height="13" rx="3" fill="#F8FAFC"/><rect x="58" y="18" width="9" height="13" fill="#EF4444"/><path d="M22 48h6M32 48h6M42 48h6M52 48h6M62 48h6M33 35h5M43 35h5M53 35h5" stroke="#0EA5E9" stroke-width="4"/><path d="M6 60L-2 74h10" fill="#94A3B8"/><path d="M4 84q12-5 24 0t24 0 24 0 24 0" stroke="#38BDF8" stroke-width="3" fill="none"/>',
 anchor:'<circle cx="50" cy="16" r="8" fill="none" stroke="#334155" stroke-width="5"/><path d="M50 24v60" stroke="#334155" stroke-width="7" stroke-linecap="round"/><path d="M34 36h32" stroke="#334155" stroke-width="6" stroke-linecap="round"/><path d="M18 60q4 26 32 26t32-26" stroke="#334155" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M12 62l8-8 4 10zM88 62l-8-8-4 10z" fill="#334155"/><path d="M58 16q22 2 22 26" stroke="#B45309" stroke-width="2.5" fill="none" stroke-dasharray="4 3"/>',
 lighthouse:'<g class="beam"><path d="M50 22L98 8v24z" fill="#FEF08A" opacity=".8"/><path d="M50 22L2 8v24z" fill="#FEF08A" opacity=".5"/></g><path d="M38 92l4-58h16l4 58z" fill="#F8FAFC"/><path d="M41 50h18l-1 12H42zM40 74h20l-1 12H41z" fill="#EF4444"/><rect x="40" y="16" width="20" height="18" rx="3" fill="#FACC15"/><path d="M36 16h28l-14-10z" fill="#B91C1C"/><rect x="38" y="32" width="24" height="4" fill="#1F2937"/><path d="M20 96q14-12 30-6 16-6 30 6z" fill="#78716C"/>',
 seagull:'<g class="wl"><path d="M48 50Q30 26 6 34q20 4 30 22z" fill="#CBD5E1"/><path d="M6 34q8 0 12 4" stroke="#1F2937" stroke-width="3"/></g><g class="wr"><path d="M52 50Q70 26 94 34q-20 4-30 22z" fill="#CBD5E1"/><path d="M94 34q-8 0-12 4" stroke="#1F2937" stroke-width="3"/></g><ellipse cx="50" cy="56" rx="20" ry="11" fill="#F8FAFC"/><circle cx="66" cy="48" r="8" fill="#F8FAFC"/><path d="M73 48l10 2-10 3z" fill="#F59E0B"/><circle cx="68" cy="46" r="1.8" fill="#1F2937"/><path d="M28 56l-10 4 10 2z" fill="#94A3B8"/><path d="M46 66l-2 8M54 66l2 8" stroke="#F59E0B" stroke-width="2"/>',
 island:'<ellipse cx="50" cy="74" rx="46" ry="18" fill="#38BDF8"/><path d="M10 74q4-6 10 0M78 78q4-5 9 0" stroke="#E0F2FE" stroke-width="2" fill="none"/><path d="M20 72q30-30 60 0z" fill="#FDE68A"/><path d="M28 70q22-24 44 0z" fill="#4ADE80"/><path d="M52 66q2-22 6-30" stroke="#92400E" stroke-width="4" fill="none"/><path d="M58 36q-14-6-22 2M58 36q14-8 22 2M58 36q-6-12-16-12M58 36q8-12 18-10" stroke="#16A34A" stroke-width="5" fill="none" stroke-linecap="round"/><rect x="34" y="56" width="10" height="8" fill="#fff"/><path d="M33 56l6-5 6 5z" fill="#2563EB"/>',
 olive:'<path d="M8 30q40 4 84 40" stroke="#78716C" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="28" cy="22" rx="14" ry="5" fill="#65A30D" transform="rotate(-20 28 22)"/><ellipse cx="44" cy="44" rx="15" ry="5" fill="#4D7C0F" transform="rotate(30 44 44)"/><ellipse cx="72" cy="46" rx="14" ry="5" fill="#65A30D" transform="rotate(-30 72 46)"/><ellipse cx="78" cy="78" rx="13" ry="5" fill="#4D7C0F" transform="rotate(50 78 78)"/><path d="M58 52v8" stroke="#78716C" stroke-width="2"/><ellipse cx="58" cy="70" rx="10" ry="13" fill="#365314"/><ellipse cx="55" cy="65" rx="3" ry="4" fill="#84CC16" opacity=".6"/>',
 vineyard:'<path d="M0 30q50-14 100 0v70H0z" fill="#BEF264"/>'+[42,62,82].map((y,i)=>`<path d="M4 ${y}h92" stroke="#713F12" stroke-width="2"/><path d="M4 ${y-4}q10-8 20 0t20 0 20 0 20 0 12 0" stroke="#16A34A" stroke-width="6" fill="none" stroke-linecap="round"/>`+[16,40,64,86].map(x=>`<g fill="#7E22CE"><circle cx="${x}" cy="${y+3}" r="3"/><circle cx="${x+4}" cy="${y+3}" r="3"/><circle cx="${x+2}" cy="${y+7}" r="3"/></g>`).join('')).join(''),
 goat:'<path d="M18 92l2-24M34 92l1-22M60 92l-1-22M74 92l-2-24" stroke="#57534E" stroke-width="5" stroke-linecap="round"/><ellipse cx="46" cy="60" rx="32" ry="17" fill="#F5F5F4"/><path d="M14 52q-6-4-4-12" stroke="#E7E5E4" stroke-width="5" stroke-linecap="round"/><path d="M70 50l10-22q10 0 12 10l-6 14z" fill="#F5F5F4"/><path d="M80 28q-6-14-16-14M86 28q2-14-6-20" stroke="#A8A29E" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M90 46q-1 10-6 12-4-6-2-10" fill="#D6D3D1"/><circle cx="84" cy="34" r="2" fill="#1F2937"/><path d="M72 32l-8-2 8 6" fill="#D6D3D1"/>',
 vase:'<path d="M36 12h28v8q-6 6-4 14 22 10 22 34 0 18-14 26H32q-14-8-14-26 0-24 22-34 2-8-4-14z" fill="#EA580C"/><path d="M28 28q-12 2-10 14M72 28q12 2 10 14" stroke="#C2410C" stroke-width="4" fill="none"/><path d="M22 58h56M24 76h52" stroke="#1C1917" stroke-width="4"/><path d="M30 64l6 6 6-6 6 6 6-6 6 6 6-6 6 6" stroke="#1C1917" stroke-width="2.4" fill="none"/><path d="M38 44q12-8 24 0" stroke="#1C1917" stroke-width="3" fill="none"/>'
};
const pic=(id,cls='')=>`<svg class="tri ${cls}" viewBox="0 0 100 100" aria-hidden="true" style="overflow:visible">${I[id]||''}</svg>`;

/* postcard backdrops (viewBox 0 0 360 240) */
const BG={
 airA:'<rect width="360" height="240" fill="#E0F2FE"/><rect x="0" y="20" width="360" height="90" fill="#BAE6FD"/><path d="M0 20h360M90 20v90M180 20v90M270 20v90" stroke="#94A3B8" stroke-width="4"/><path d="M220 60l14-4 10 2 8-8 4 1-5 10 10 2-1 3-12-2-12 5z" fill="#fff" opacity=".9"/><rect x="0" y="110" width="360" height="130" fill="#E2E8F0"/><path d="M0 160h360M0 200h360" stroke="#CBD5E1" stroke-width="2"/><rect x="250" y="118" width="96" height="34" rx="4" fill="#1E293B"/><path d="M258 128h40M258 138h56M258 146h30" stroke="#FACC15" stroke-width="3"/>',
 airB:'<defs><linearGradient id="trsky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7DD3FC"/><stop offset="1" stop-color="#E0F2FE"/></linearGradient></defs><rect width="360" height="240" fill="url(#trsky)"/><ellipse cx="290" cy="40" rx="34" ry="12" fill="#fff" opacity=".8"/><ellipse cx="70" cy="30" rx="26" ry="9" fill="#fff" opacity=".7"/><rect x="0" y="150" width="360" height="90" fill="#94A3B8"/><rect x="0" y="80" width="110" height="80" fill="#CBD5E1"/><path d="M0 96h110M0 112h110M0 128h110M22 80v80M44 80v80M66 80v80M88 80v80" stroke="#E2E8F0" stroke-width="2"/>',
 grA:'<rect width="360" height="240" fill="#E0F2FE"/><circle cx="310" cy="38" r="20" fill="#FDE047"/><path d="M0 100q60-40 140-10 70-30 120 0 60-20 100 6v20H0z" fill="#FDE68A"/><g fill="#fff"><rect x="150" y="84" width="16" height="12"/><rect x="172" y="80" width="14" height="16"/><rect x="196" y="86" width="16" height="10"/></g><circle cx="179" cy="80" r="7" fill="#2563EB"/><rect x="0" y="112" width="360" height="128" fill="#38BDF8"/><path d="M0 140q30-8 60 0t60 0 60 0 60 0 60 0 60 0M0 190q30-8 60 0t60 0 60 0 60 0 60 0 60 0" stroke="#E0F2FE" stroke-width="3" fill="none" opacity=".7"/>',
 grB:'<rect width="360" height="240" fill="#DBEAFE"/><rect x="0" y="70" width="360" height="40" fill="#38BDF8"/><path d="M0 120q90-50 200-20 90-40 160 0v140H0z" fill="#FDE68A"/><path d="M0 170q120-40 360 0v70H0z" fill="#D9F99D"/><g fill="#fff"><rect x="214" y="96" width="22" height="18"/><rect x="240" y="100" width="18" height="14"/><rect x="262" y="94" width="20" height="20"/></g><circle cx="225" cy="96" r="9" fill="#2563EB"/><circle cx="272" cy="94" r="8" fill="#2563EB"/>'
};

/* ---------- content: 10 levels × 2 postcards × 5 words ---------- */
const W=(level,scene,id,en,he,x,y,s,anim)=>({level,scene,id,en,he,x,y,s,anim});
const LEVELS=[
 {id:'airport',n:'שדה התעופה',flag:'✈️',intro:'פותחים את המסע',cards:[
  {t:'בדלפק היציאה',bg:'airA',w:[W('airport',1,'passport','passport','דרכון',12,62,22,'zoom'),W('airport',1,'suitcase','suitcase','מזוודה',36,52,26,'hop'),W('airport',1,'ticket','ticket','כרטיס',62,66,22,'zoom'),W('airport',1,'backpack','backpack','תרמיל',84,56,22,'hop'),W('airport',1,'trolley','trolley','עגלה',58,30,24,'roll')]},
  {t:'מהשער אל המטוס',bg:'airB',w:[W('airport',2,'gate','gate','שער',14,46,26,'zoom'),W('airport',2,'plane','plane','מטוס',64,22,32,'fly'),W('airport',2,'pilot','pilot','טייס',40,60,24,'hop'),W('airport',2,'seat','seat','מושב',88,58,20,'hop'),W('airport',2,'runway','runway','מסלול',66,78,26,'zoom')]}]},
 {id:'italy',n:'איטליה',flag:'🇮🇹',soon:1},
 {id:'czechia',n:'צ׳כיה',flag:'🇨🇿',soon:1},
 {id:'japan',n:'יפן',flag:'🇯🇵',soon:1},
 {id:'uk',n:'בריטניה',flag:'🇬🇧',soon:1},
 {id:'netherlands',n:'הולנד',flag:'🇳🇱',soon:1},
 {id:'greece',n:'יוון',flag:'🇬🇷',intro:'יום באי יווני',cards:[
  {t:'בנמל',bg:'grA',w:[W('greece',1,'harbour','harbour','נמל',16,62,28,'zoom'),W('greece',1,'ferry','ferry','מעבורת',50,58,30,'sail'),W('greece',1,'anchor','anchor','עוגן',82,68,18,'drop'),W('greece',1,'lighthouse','lighthouse','מגדלור',86,26,22,'beam'),W('greece',1,'seagull','seagull','שחף',42,22,22,'flap')]},
  {t:'בכפר ובתצפית',bg:'grB',w:[W('greece',2,'island','island','אי',18,30,24,'zoom'),W('greece',2,'olive','olive','זית',50,56,22,'zoom'),W('greece',2,'vineyard','vineyard','כרם',82,40,26,'zoom'),W('greece',2,'goat','goat','עז',24,70,22,'hop'),W('greece',2,'vase','vase','אגרטל',72,70,18,'hop')]}]},
 {id:'brazil',n:'ברזיל',flag:'🇧🇷',soon:1},
 {id:'australia',n:'אוסטרליה',flag:'🇦🇺',soon:1},
 {id:'canada',n:'קנדה',flag:'🇨🇦',soon:1}
];
const LV=id=>LEVELS.find(l=>l.id===id);
const words=l=>l.cards.flatMap(c=>c.w);
const WD=(l,id)=>words(l).find(w=>w.id===id);
/* pictures that are easy to mix up never share a photo turn */
const CONF=[['harbour','ferry'],['island','harbour'],['gate','plane'],['runway','plane']];
const clash=(a,b)=>CONF.some(([x,y])=>(x===a&&y===b)||(x===b&&y===a));

/* ---------- progress ---------- */
function st(){const p=A.P();if(!p.trav)p.trav={v:1,cur:'airport',lv:{}};return p.trav}
function ls(id){const t=st();if(!t.lv[id])t.lv[id]={open:{},lab:{},mis:{},alb:{},rev:{},stamp:0,run:null};return t.lv[id]}
const albCount=id=>Object.keys(ls(id).alb).length;
const learned=l=>ls(l.id).lab[0]&&ls(l.id).lab[1];
const exitDone=()=>!!ls('airport').stamp;
const save=()=>A.save();
let say=t=>A.say(t);
const T=s=>{A.V.tr=s;A.render(true)};

/* ---------- screens ---------- */
function head(t,back){return A.subHead(t,back||'games')}
function vEntry(){
 const t=st(),l=LV(t.cur)||LEVELS[0],first=!Object.keys(t.lv).length;
 if(first)return head('מצלמים את המילה')+`<div class="wrap trw"><div class="trent">${pic('suitcase','big')}<div class="trdesk">✈️ DEPARTURES</div></div><h2>המסע מתחיל בשדה התעופה</h2><p class="note">נוגעים בדברים שבתמונה, לומדים איך קוראים להם באנגלית, ואז יוצאים לצלם אותם. כל תמונה נשמרת באלבום המסע.</p><button class="btn sun" data-a="tr:start" data-v="airport">מתחילים בשדה התעופה</button></div>`;
 const n=albCount(l.id);
 return head('מצלמים את המילה')+`<div class="wrap trw"><div class="trlast"><span class="trflag">${l.flag}</span><div><small>היעד האחרון</small><b>${l.n}</b><div class="pbar"><i style="width:${n*10}%"></i></div><small>${n}/10 תמונות באלבום</small></div></div>
 <button class="btn sun" data-a="tr:start" data-v="${l.id}">להמשיך ב${l.n}</button>
 <button class="btn ghost" data-a="tr:cardsof" data-v="${l.id}">🖼️ הגלויות של ${l.n}</button><div class="two eq"><button class="btn ghost" data-a="tr:map" ${exitDone()?'':'disabled'}>🗺️ מפה ודרכון</button><button class="btn ghost" data-a="tr:album">📔 אלבום</button></div>${exitDone()?'':'<p class="note" style="text-align:center">המפה נפתחת אחרי 10 תמונות בשדה התעופה.</p>'}</div>`;
}
/* a level: postcards first; once learned, the learner chooses */
function start(id){
 const l=LV(id);if(!l||l.soon)return;if(id!=='airport'&&!exitDone())return;
 st().cur=id;save();
 const s=ls(id);
 if(s.run&&s.run.turn){A.V.trl=id;return T('photo')}
 if(learned(l)){A.V.trl=id;return T('choose')}
 A.V.trl=id;A.V.trc=s.lab[0]?1:0;T('card');
}
function vChoose(){const l=LV(A.V.trl);return head(`${l.flag} ${l.n}`,'games')+`<div class="wrap trw"><p class="note">כבר למדת את המילים של ${l.n}. מה עושים עכשיו?</p><button class="btn sun" data-a="tr:shoot">📷 יוצאים לצלם</button><button class="btn ghost" data-a="tr:cards">🖼️ לחזור לגלויות</button><button class="btn ghost" data-a="tr:album">📔 אלבום</button></div>`}
function vCard(){
 const l=LV(A.V.trl),ci=A.V.trc||0,c=l.cards[ci],s=ls(l.id),open=c.w.filter(w=>s.open[w.id]).length,sel=A.V.trsel;
 const items=c.w.map(w=>{const o=s.open[w.id],edge=(w.x>68?' er':w.x<32?' el':'')+(w.y>82?' up':'');return `<button class="trit${o?' op':''}${sel===w.id?' sel':''}${edge}" style="left:${w.x}%;top:${w.y}%;width:${w.s}%" data-a="tr:touch" data-v="${w.id}" aria-label="${o?w.en+' · '+w.he:'פריט בגלויה'}"><span class="anim a-${w.anim}">${pic(w.id)}</span>${o?(sel===w.id?`<span class="trlab"><b class="en">${w.en}</b> · ${w.he}</span>`:`<span class="trlab sm en">${w.en}</span>`):'<span class="dot"></span>'}</button>`}).join('');
 return head(`${l.flag} ${l.n} · גלויה ${ci+1}/2`,'games')+`<div class="wrap trw"><div class="trcap"><b>${c.t}</b><span class="trcnt">${open}/5 מילים</span></div><div class="pcard"><svg class="pbg" viewBox="0 0 360 240" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${BG[c.bg]}</svg>${items}</div>
 ${learned(l)?`<div class="trtabs trct">${l.cards.map((x,i)=>`<button class="${i===ci?'on':''}" data-a="tr:ctab" data-v="${i}">גלויה ${i+1} · ${x.t}</button>`).join('')}</div><p class="note" style="text-align:center">נוגעים בכל פריט כדי לשמוע שוב את המילה.</p><button class="btn sun" data-a="tr:shoot">📷 ${s.run&&s.run.turn?'חזרה לצילום':'יוצאים לצלם'}</button><button class="btn ghost" data-a="tr:label">לתרגיל קצר</button>`
 :`<p class="note" style="text-align:center">${open<5?'נוגעים בדברים שבגלויה כדי לשמוע איך קוראים להם באנגלית.':'מעולה! כל חמש המילים נפתחו.'}</p>${open===5?`<button class="btn sun" data-a="tr:label">לתרגיל קצר</button>`:''}`}</div>`;
}
function touch(id){
 const l=LV(A.V.trl),s=ls(l.id),w=WD(l,id);if(!w)return;
 say(w.en);s.open[id]=1;A.V.trsel=id;save();A.render();
 const el=document.querySelector(`[data-a="tr:touch"][data-v="${id}"] .anim`);if(el){el.classList.remove('go');void el.offsetWidth;el.classList.add('go')}
}
/* label exercise: one picture, two English labels */
function mkLabel(){
 const l=LV(A.V.trl),c=l.cards[A.V.trc||0],t=A.shuffle(c.w)[0],o=A.shuffle(c.w.filter(w=>w.id!==t.id&&!clash(w.id,t.id)))[0];
 A.V.trq={t:t.id,o:o.id,opts:A.shuffle([t.id,o.id]),bad:null,ok:false};
}
function vLabel(){
 const l=LV(A.V.trl),c=l.cards[A.V.trc||0],q=A.V.trq,t=WD(l,q.t),bad=q.bad&&WD(l,q.bad);
 return head(`${l.flag} ${l.n} · תרגיל`,'games')+`<div class="wrap trw"><h3 class="trq">איזו תווית מתאימה לתמונה?</h3>
 <div class="trlb${q.ok?' ok':''}">${pic(t.id,'big')}${q.ok?`<span class="tag en">${t.en}</span>`:''}</div>
 ${bad?`<div class="trbad">${pic(bad.id)}<span><b class="en">${bad.en}</b> · ${bad.he}</span></div>`:''}
 <div class="two eq trtags">${q.opts.map(id=>`<button class="btn ghost en${q.ok&&id===q.t?' trright':''}" data-a="tr:lab" data-v="${id}" ${q.ok||q.bad===id?'disabled':''}>${WD(l,id).en}</button>`).join('')}</div>
 ${q.ok?`<button class="btn sun" data-a="tr:labnext">${(A.V.trc||0)===0&&!learned(l)?'לגלויה הבאה':'📷 יוצאים לצלם'}</button>`:''}</div>`;
}
function lab(id){
 const l=LV(A.V.trl),q=A.V.trq,s=ls(l.id),w=WD(l,id);say(w.en);
 if(id===q.t){q.ok=true;s.lab[A.V.trc||0]=1;save()}else{q.bad=id;s.mis[q.t]=1;save()}
 A.render();
}
/* ---------- the photo game ---------- */
function newRun(id){
 const l=LV(id),s=ls(id),all=words(l).map(w=>w.id);
 const miss=A.shuffle(all.filter(x=>s.mis[x])),rest=A.shuffle(all.filter(x=>!s.mis[x]));
 s.run={queue:miss.concat(rest),due:[],reviewed:{},turn:null,taken:0};save();
}
function pickOpts(l,target){
 const others=A.shuffle(words(l).filter(w=>w.id!==target&&!clash(w.id,target))).slice(0,Math.random()<.5?2:3).map(w=>w.id);
 return A.shuffle(others.concat(target));
}
function nextTurn(){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run;
 const due=r.due.find(d=>d.wait<=0)||(r.queue.length===0&&r.due[0]);
 if(due){r.due=r.due.filter(d=>d!==due);r.reviewed[due.id]=1;r.turn={id:due.id,type:'rev',opts:pickOpts(l,due.id),wrong:[],hint:0,shot:false}}
 else if(r.queue.length){const id=r.queue.shift();r.turn={id,type:'new',opts:pickOpts(l,id),wrong:[],hint:0,shot:false}}
 else{r.turn=null}
 save();
}
function shoot(){const id=A.V.trl;if(!ls(id).run||!ls(id).run.turn)newRun(id);if(!ls(id).run.turn)nextTurn();if(!ls(id).run.turn){T('stamp');return}T('photo')}
function vPhoto(){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run,tn=r.turn;if(!tn)return vStampV();
 const w=WD(l,tn.id),n=albCount(l.id);
 const opts=tn.opts.map(id=>{const x=WD(l,id),wr=tn.wrong.includes(id),hit=tn.shot&&id===tn.id,show=tn.hint>=2&&id===tn.id&&!tn.shot;
  return `<button class="trop${wr?' wr':''}${hit?' hit':''}${show?' show':''}" data-a="tr:snap" data-v="${id}" aria-label="${wr||hit?x.en+' · '+x.he:'תמונה לבחירה'}">${pic(id)}${wr||hit?`<span class="trlab"><b class="en">${x.en}</b> · ${x.he}</span>`:''}${hit?'<span class="frame"></span><span class="tick">✓</span>':''}</button>`}).join('');
 return head(`${l.flag} ${l.n} · מצלמים`,'games')+`<div class="wrap trw"><div class="trtop"><span>📷 ${n}/10</span>${tn.type==='rev'?'<span class="trrev">↻ חזרה</span>':''}</div>
 <div class="trword"><small>צלמו את</small><b class="en">${w.en}</b>${spkSmall(w.en)}</div>
 ${tn.hint>=1&&!tn.shot?`<div class="trhint"><b class="en">${w.en}</b> · ${w.he}</div>`:''}
 <div class="trview"><span class="vf tl"></span><span class="vf tr"></span><span class="vf bl"></span><span class="vf br"></span><div class="trgrid g${tn.opts.length}">${opts}</div></div>
 <div class="trfoot">${tn.shot?`<button class="btn sun" data-a="tr:next">הבא</button>`:tn.hint>=1?(tn.hint<2?`<button class="btn ghost" data-a="tr:showme">👀 הראה לי</button>`:''):`<button class="btn ghost" data-a="tr:hint">💡 רמז</button>`}</div><button class="lnk trback" data-a="tr:cards">🖼️ לשמוע שוב את המילים בגלויות</button></div>`;
}
const spkSmall=t=>`<button class="spk" data-a="tr:say" data-v="${t}" aria-label="השמעה">🔊</button>`;
function snap(id){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run,tn=r.turn;if(!tn)return;
 const x=WD(l,id);say(x.en);
 if(tn.shot){return}
 if(id!==tn.id){
  if(!tn.wrong.includes(id)){tn.wrong.push(id);if(tn.wrong.length>=2&&tn.hint<1)tn.hint=1}
  if(tn.type==='rev')tn.hint=2; /* a slip in a review: show the pair and outline the right picture */
  save();A.render();return;
 }
 /* the photo */
 tn.shot=true;const helped=tn.wrong.length>0||tn.hint>0;
 const first=!s.alb[id];
 if(first){s.alb[id]={t:Date.now()};const p=A.P();const k=`trav|${l.id}|${id}`;p.trCred=p.trCred||{};if(!p.trCred[k]){p.trCred[k]=1;p.xp+=PTS;if(p.todayDate!==A.day()){p.todayDate=A.day();p.todayXp=0}p.todayXp+=PTS;A.V.trgain=1}}
 if(tn.type==='new'){r.taken++;r.due.forEach(d=>d.wait--);if(helped){s.rev[id]=1;if(!r.reviewed[id])r.due.push({id,wait:2})}}
 else{if(helped)s.rev[id]=1;else delete s.rev[id]}
 A.bumpStreak(A.P());
 if(albCount(l.id)>=10&&!s.stamp){s.stamp=Date.now();A.V.trnew=l.id}
 save();A.render();
 const b=document.querySelector(`[data-a="tr:snap"][data-v="${id}"]`);
 if(b&&A.V.trgain){A.V.trgain=0;const[x1,y1]=A.mid(b);A.floatTxt(x1,y1-40,'+'+PTS)}
 const fl=document.createElement('div');fl.className='trflash';document.body.appendChild(fl);setTimeout(()=>fl.remove(),450);
}
function next(){
 const l=LV(A.V.trl),s=ls(l.id);
 if(A.V.trnew===l.id){A.V.trnew=null;nextTurn();return T('stamp')}
 nextTurn();if(!s.run.turn)return T('stamp');T('photo');
}
function vStampV(){
 const l=LV(A.V.trl),s=ls(l.id),r=s.run,pending=r&&r.due.length;
 return head(`${l.flag} ${l.n}`,'games')+`<div class="wrap trw"><div class="trstamp${s.stamp?' on':''}"><span>${l.flag}</span><b>${l.id==='airport'?'EXIT':l.n}</b><small>${s.stamp?new Date(s.stamp).toLocaleDateString('he-IL'):''}</small></div>
 <h2>${s.stamp?(l.id==='airport'?'חותמת יציאה! המפה נפתחה 🗺️':`חותמת של ${l.n} בדרכון!`):'סיבוב הצילום הסתיים'}</h2><p class="note">${albCount(l.id)}/10 תמונות באלבום של ${l.n}.</p>
 ${pending?`<button class="btn sun" data-a="tr:rev">↻ לחזרה קצרה</button>`:''}<button class="btn ${pending?'ghost':'sun'}" data-a="tr:map" ${exitDone()?'':'disabled'}>🗺️ למפה</button><button class="btn ghost" data-a="tr:album">📔 לאלבום</button><button class="btn ghost" data-a="tr:cards">🖼️ לגלויות</button></div>`;
}
function vMap(){
 const cs=LEVELS.filter(l=>l.id!=='airport');
 return head('🗺️ מפה ודרכון','games')+`<div class="wrap trw"><div class="trpass"><b>הדרכון שלי</b><div class="stamps">${LEVELS.map(l=>`<span class="sst${ls(l.id).stamp?' on':''}" title="${l.n}">${ls(l.id).stamp?l.flag:'·'}</span>`).join('')}</div><small>${LEVELS.filter(l=>ls(l.id).stamp).length}/10 חותמות</small></div>
 <div class="trmap">${cs.map(l=>`<button class="trc${l.soon?' soon':''}" data-a="tr:start" data-v="${l.id}" ${l.soon||!exitDone()?'disabled':''}><span>${l.flag}</span><b>${l.n}</b><small>${l.soon?'בקרוב':`${albCount(l.id)}/10 📷`}</small></button>`).join('')}</div></div>`;
}
function vAlbum(){
 const sel=A.V.tral||st().cur;
 const pages=LEVELS.filter(l=>!l.soon);
 const l=LV(sel)||pages[0],s=ls(l.id),revs=words(l).filter(w=>s.rev[w.id]&&s.alb[w.id]);
 return head('📔 אלבום המסע','games')+`<div class="wrap trw"><div class="trtabs">${pages.map(x=>`<button class="${x.id===l.id?'on':''}" data-a="tr:alp" data-v="${x.id}">${x.flag} ${x.n}</button>`).join('')}</div>
 <div class="tralb">${words(l).map(w=>s.alb[w.id]?`<button class="trph" data-a="tr:say" data-v="${w.en}">${pic(w.id)}<b class="en">${w.en}</b><small>${w.he}</small>${s.rev[w.id]?'<span class="rv">↻</span>':''}</button>`:'<div class="trph empty">📷</div>').join('')}</div>
 ${revs.length?`<button class="btn sun" data-a="tr:practice" data-v="${l.id}">↻ תרגול חוזר (${revs.length})</button>`:''}</div>`;
}
/* practice from the album: only ↻ words, no points */
function practice(id){
 const l=LV(id),s=ls(id),ids=words(l).filter(w=>s.rev[w.id]&&s.alb[w.id]).map(w=>w.id);if(!ids.length)return;
 A.V.trl=id;s.run={queue:[],due:ids.map(x=>({id:x,wait:0})),reviewed:{},turn:null,taken:0};nextTurn();T('photo');
}
const VIEWS={entry:vEntry,choose:vChoose,card:vCard,label:vLabel,photo:vPhoto,stamp:vStampV,map:vMap,album:vAlbum};
window.TRAVEL={
 view(){const s=A.V.tr||'entry';try{return (VIEWS[s]||vEntry)()}catch(e){A.V.tr='entry';return vEntry()}},
 act(a,v){
  if(a==='start')start(v);
  else if(a==='touch')touch(v);
  else if(a==='label'){mkLabel();T('label')}
  else if(a==='lab')lab(v);
  else if(a==='labnext'){if((A.V.trc||0)===0&&!learned(LV(A.V.trl))){A.V.trc=1;A.V.trsel=null;T('card')}else{shoot()}}
  else if(a==='shoot')shoot();
  else if(a==='cards'){A.V.trc=0;A.V.trsel=null;T('card')}
  else if(a==='ctab'){A.V.trc=+v;A.V.trsel=null;T('card')}
  else if(a==='cardsof'){const l=LV(v);if(!l||l.soon)return;A.V.trl=v;A.V.trc=learned(l)?0:(ls(v).lab[0]?1:0);A.V.trsel=null;T('card')}
  else if(a==='snap')snap(v);
  else if(a==='hint'){const tn=ls(A.V.trl).run.turn;tn.hint=Math.max(tn.hint,1);save();A.render()}
  else if(a==='showme'){const tn=ls(A.V.trl).run.turn;tn.hint=2;save();A.render()}
  else if(a==='next')next();
  else if(a==='rev'){nextTurn();T(ls(A.V.trl).run.turn?'photo':'stamp')}
  else if(a==='map'){if(exitDone())T('map')}
  else if(a==='album'){A.V.tral=A.V.trl||st().cur;T('album')}
  else if(a==='alp'){A.V.tral=v;A.render()}
  else if(a==='practice')practice(v);
  else if(a==='say')say(v);
 },
 enter(){A.V.tr='entry'},
 LEVELS,I,words
};
/* styles */
const css=`.trw{padding-bottom:30px}.trw h2{text-align:center;margin:14px 0 6px}
.tri{width:100%;height:auto;display:block;filter:drop-shadow(0 0 .7px #1E293B) drop-shadow(0 0 .7px #1E293B) drop-shadow(0 2px 2px rgba(0,0,0,.18))}.tri.big{width:150px;margin:0 auto}
.trent{position:relative;display:flex;align-items:flex-end;justify-content:center;gap:10px;margin:24px 0 8px}.trdesk{background:#1E293B;color:#FACC15;font:800 14px Arial;padding:10px 14px;border-radius:10px}
.trlast{display:flex;gap:14px;align-items:center;background:var(--card);border:2px solid var(--line);border-bottom-width:5px;border-radius:20px;padding:14px;margin:16px 0 12px}.trflag{font-size:46px}.trlast>div{flex:1}.trlast b{display:block;font-size:22px}.trlast small{color:var(--mute)}.pbar{height:8px;border-radius:8px;background:var(--line);margin:6px 0 4px;overflow:hidden}.pbar i{display:block;height:100%;background:#2f9e44}
.trcap{display:flex;justify-content:space-between;align-items:center;margin:14px 2px 8px}.trcap b{font-size:18px}.trcnt{background:var(--ink);color:var(--bg);border-radius:20px;padding:3px 12px;font-weight:800;font-size:14px}
.pcard{position:relative;width:100%;aspect-ratio:3/2;border-radius:18px;overflow:hidden;border:6px solid #fff;box-shadow:0 8px 20px rgba(0,0,0,.18);transform:rotate(-1deg);background:#E0F2FE}
.pbg{position:absolute;inset:0;width:100%;height:100%}
.trit{position:absolute;transform:translate(-50%,-50%);padding:0;background:none;border:0;min-height:44px}.trit .anim{display:block;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
.trit .dot{position:absolute;top:-4px;right:-4px;width:14px;height:14px;border-radius:50%;background:#fff;border:3px solid #F59E0B;animation:trpulse 1.6s infinite}
@keyframes trpulse{50%{transform:scale(1.35);opacity:.6}}
.trlab{position:absolute;left:50%;bottom:-6px;transform:translate(-50%,100%);white-space:nowrap;background:#fff;color:#1d2b64;border-radius:10px;padding:2px 7px;font-size:12px;box-shadow:0 2px 6px rgba(0,0,0,.2);z-index:2}.trlab b{font-size:13px;display:inline}.trlab.sm{font-size:11px;padding:1px 6px;opacity:.92}
.trit.sel{z-index:3}.trit.el .trlab{left:0;transform:translate(0,100%)}.trit.er .trlab{left:auto;right:0;transform:translate(0,100%)}.trit.up .trlab{bottom:auto;top:-6px;transform:translate(-50%,-100%)}.trit.up.el .trlab{transform:translate(0,-100%)}.trit.up.er .trlab{transform:translate(0,-100%)}.trit.sel .trlab{background:#FFD60A;font-size:13px}
.a-zoom.go{animation:trzoom .6s}.a-hop.go{animation:trhop .6s}.a-roll.go{animation:trroll .8s}.a-fly.go{animation:trfly 1.2s}.a-sail.go{animation:trsail 1.2s}.a-drop.go{animation:trdrop 1s}
.a-flap.go .wl{animation:trwl .3s 3 alternate;transform-origin:48px 50px}.a-flap.go .wr{animation:trwr .3s 3 alternate;transform-origin:52px 50px}.a-beam.go .beam{animation:trbeam 1.2s linear;transform-origin:50px 22px}
@keyframes trzoom{50%{transform:scale(1.3)}}@keyframes trhop{40%{transform:translateY(-14%)}}@keyframes trroll{50%{transform:translateX(-12%)}}@keyframes trfly{50%{transform:translate(10%,-14%) rotate(-8deg)}}@keyframes trsail{50%{transform:translateX(10%) rotate(3deg)}}@keyframes trdrop{50%{transform:translateY(16%)}}
@keyframes trwl{to{transform:rotate(-22deg)}}@keyframes trwr{to{transform:rotate(22deg)}}@keyframes trbeam{to{transform:rotate(360deg)}}
.trq{text-align:center;margin:16px 0 10px}.trlb{width:180px;margin:0 auto;padding:12px;background:#DCEBFA;border:3px solid var(--line);border-radius:22px;position:relative}.trlb.ok{border-color:#2f9e44}.trlb .tag{position:absolute;left:50%;bottom:-14px;transform:translateX(-50%);background:#2f9e44;color:#fff;font-weight:800;border-radius:10px;padding:3px 12px}
.trbad svg{background:#DCEBFA;border-radius:8px;padding:2px}.trbad{display:flex;align-items:center;gap:10px;justify-content:center;margin:16px auto 0;background:#FFF3BF;color:#3a3226;border-radius:14px;padding:6px 12px;width:max-content;animation:trzoom .5s}.trbad svg{width:44px}
.trtags{margin-top:26px}.trtags .btn.trright{border-color:#2f9e44;color:#2f9e44;background:color-mix(in srgb,#2f9e44 12%,transparent);opacity:1}.trtags+.btn{margin-top:22px}.trtags .btn{font-size:20px}
.trtop{display:flex;justify-content:space-between;align-items:center;margin:14px 2px 6px;font-weight:800}.trrev{background:#E0E7FF;color:#3730A3;border-radius:20px;padding:2px 10px;font-size:14px}
.trword{display:flex;align-items:center;justify-content:center;gap:10px;margin:4px 0 8px}.trword small{color:var(--mute);font-size:15px}.trword b{font-size:34px;direction:ltr}.trword .spk{font-size:20px;background:none}
.trhint{text-align:center;background:#FFF3BF;color:#3a3226;border-radius:12px;padding:6px;margin:0 auto 8px;width:max-content;font-size:17px}
.trview{position:relative;background:#0F172A;border-radius:20px;padding:22px 16px}.vf{position:absolute;width:26px;height:26px;border:4px solid #fff;opacity:.85}.vf.tl{top:8px;left:8px;border-right:0;border-bottom:0}.vf.tr{top:8px;right:8px;border-left:0;border-bottom:0}.vf.bl{bottom:8px;left:8px;border-right:0;border-top:0}.vf.br{bottom:8px;right:8px;border-left:0;border-top:0}
.trgrid{display:grid;gap:12px;grid-template-columns:1fr 1fr}.trgrid.g3 .trop:last-child{grid-column:1/-1;width:50%;margin:0 auto}
.trop{position:relative;background:#DCEBFA;border-radius:16px;padding:12px;border:4px solid transparent;min-height:110px}.trop .trlab{bottom:4px;transform:translate(-50%,0);font-size:13px}
.trop.wr{border-color:#F59E0B;opacity:.85}.trop.show{border-color:#22C55E;animation:trglow 1s infinite}@keyframes trglow{0%,100%{box-shadow:0 0 0 4px rgba(34,197,94,.5)}50%{box-shadow:0 0 0 12px rgba(34,197,94,.15)}}
.trop.hit{border-color:#2f9e44}.trop .frame{position:absolute;inset:-4px;border:4px solid #fff;border-radius:16px;animation:trframe .45s ease-out}.trop .tick{position:absolute;top:-10px;left:-10px;width:30px;height:30px;border-radius:50%;background:#2f9e44;color:#fff;display:grid;place-items:center;font-weight:800}
@keyframes trframe{from{inset:-40px;opacity:0}}
.trflash{position:fixed;inset:0;background:#fff;z-index:40;pointer-events:none;animation:trfl .45s forwards}@keyframes trfl{to{opacity:0}}
.trfoot{margin-top:14px;min-height:56px}
.trstamp{width:150px;height:150px;margin:24px auto 6px;border:5px dashed var(--line);border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;color:var(--mute);transform:rotate(-8deg)}.trstamp span{font-size:44px}.trstamp b{font-size:18px}.trstamp.on{border:5px double #DC2626;color:#DC2626;animation:trstamp .6s cubic-bezier(.3,1.6,.5,1)}
@keyframes trstamp{from{transform:scale(2.4) rotate(-20deg);opacity:0}}
.trpass{background:#1E3A8A;color:#fff;border-radius:18px;padding:14px;margin:16px 0;text-align:center}.trpass .stamps{display:grid;grid-template-columns:repeat(5,1fr);gap:8px;margin:10px 0}.sst{aspect-ratio:1;border-radius:50%;border:2px dashed rgba(255,255,255,.4);display:grid;place-items:center;font-size:24px}.sst.on{border:3px solid #FACC15;background:rgba(255,255,255,.12)}
.trmap{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.trc{display:flex;flex-direction:column;align-items:center;gap:2px;background:var(--card);border:2px solid var(--line);border-bottom-width:4px;border-radius:16px;padding:12px 4px}.trc span{font-size:34px}.trc b{font-size:15px}.trc small{color:var(--mute);font-size:12px}.trc.soon,.trc[disabled]{opacity:.5}
.trct{margin:12px 0 4px}.trct button{flex:1;font-size:13px}.trback{display:block;margin:10px auto 0}
.trtabs{display:flex;gap:6px;overflow-x:auto;margin:14px 0 10px}.trtabs button{white-space:nowrap;border:2px solid var(--line);border-radius:20px;padding:6px 12px;font-weight:700}.trtabs .on{background:var(--ink);color:var(--bg);border-color:var(--ink)}
.tralb{display:grid;grid-template-columns:repeat(2,1fr);gap:10px;margin-bottom:14px}.trph{position:relative;background:#fff;color:#1d2b64;border-radius:8px;padding:10px 10px 8px;box-shadow:0 3px 10px rgba(0,0,0,.15);display:flex;flex-direction:column;align-items:center}.trph svg{width:70%;background:#DCEBFA;border-radius:10px;padding:6px;margin-bottom:4px}.trph b{font-size:17px}.trph small{color:#64748b}.trph.empty{min-height:130px;justify-content:center;font-size:30px;opacity:.35;background:var(--card);border:2px dashed var(--line);box-shadow:none}
.trph .rv{position:absolute;top:6px;left:8px;background:#E0E7FF;color:#3730A3;border-radius:50%;width:24px;height:24px;display:grid;place-items:center;font-weight:800}
@media (prefers-reduced-motion:reduce){.anim.go,.anim.go *,.trop.show,.trit .dot,.trstamp.on,.trbad{animation:none!important}}`;
const stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);
})();

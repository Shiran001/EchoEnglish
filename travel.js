/* "מצלמים את המילה" – travel photo game for Echo English.
   Loaded on demand by index.html; talks to the app through window.EchoAPI.
   Content: one record per word (level, postcard, en, he, picture), progress kept per learner in p.trav. */
(function(){
'use strict';
const A=window.EchoAPI;
const PTS=2; /* the app's value for a correct answer */

/* Ten stops. Each row in the destination's picture sheet matches a postcard in order. */
const card=(level,scene,t,ws)=>({t,w:ws.map(([id,he,anim])=>({level,scene,id,en:id,he,anim}))});
const LEVELS=[
 {id:'airport',n:'שדה התעופה',flag:'✈️',intro:'פותחים את המסע',cards:[
  card('airport',1,'בדלפק היציאה',[['passport','דרכון','zoom'],['suitcase','מזוודה','hop'],['ticket','כרטיס','zoom'],['backpack','תרמיל','hop'],['trolley','עגלה','roll']]),
  card('airport',2,'מהשער אל המטוס',[['gate','שער','zoom'],['plane','מטוס','fly'],['pilot','טייס','hop'],['seat','מושב','hop'],['runway','מסלול','zoom']])]},
 {id:'italy',n:'איטליה',flag:'🇮🇹',intro:'יום ברומא',cards:[
  card('italy',1,'ברחובות רומא',[['coin','מטבע','spin'],['steps','מדרגות','zoom'],['alley','סמטה','zoom'],['market','שוק','hop'],['painter','צייר','hop']]),
  card('italy',2,'העתיקות והכנסייה',[['helmet','קסדה','hop'],['church','כנסייה','zoom'],['dome','כיפה','zoom'],['column','עמוד','zoom'],['ruins','חורבות','zoom']])]},
 {id:'czechia',n:'צ׳כיה',flag:'🇨🇿',intro:'העיר העתיקה של פראג',cards:[
  card('czechia',1,'בכיכר',[['clock','שעון','spin'],['square','כיכר','zoom'],['tower','מגדל','zoom'],['tram','חשמלית','roll'],['map','מפה','zoom']]),
  card('czechia',2,'ליד הגשר',[['bridge','גשר','zoom'],['river','נהר','zoom'],['castle','טירה','zoom'],['statue','פסל','hop'],['postcard','גלויה','zoom']])]},
 {id:'japan',n:'יפן',flag:'🇯🇵',intro:'ברכבת ובגן מקדש בקיוטו',cards:[
  card('japan',1,'בתחנת הרכבת',[['train','רכבת','roll'],['station','תחנה','zoom'],['platform','רציף','zoom'],['track','מסילה','zoom'],['tunnel','מנהרה','zoom']]),
  card('japan',2,'בגן המקדש',[['temple','מקדש','zoom'],['garden','גן','zoom'],['bamboo','במבוק','sway'],['lantern','עששית','sway'],['bell','פעמון','ring']])]},
 {id:'uk',n:'בריטניה',flag:'🇬🇧',intro:'סיור בלונדון',cards:[
  card('uk',1,'בדרך לארמון',[['bus','אוטובוס','roll'],['palace','ארמון','zoom'],['guard','שומר','hop'],['flag','דגל','sway'],['crown','כתר','zoom']]),
  card('uk',2,'ערב בתיאטרון',[['taxi','מונית','roll'],['umbrella','מטרייה','hop'],['fountain','מזרקה','zoom'],['theatre','תיאטרון','zoom'],['stage','במה','zoom']])]},
 {id:'netherlands',n:'הולנד',flag:'🇳🇱',intro:'רכיבה בין התעלות לשדות הצבעונים',cards:[
  card('netherlands',1,'רכיבה לצד התעלה',[['bicycle','אופניים','roll'],['wheel','גלגל','spin'],['pedal','דוושה','spin'],['basket','סל','hop'],['canal','תעלה','zoom']]),
  card('netherlands',2,'בשדות הפרחים',[['tulip','צבעוני','sway'],['field','שדה','zoom'],['mill','טחנה','spin'],['duck','ברווז','sail'],['clog','קבקב','hop']])]},
 {id:'greece',n:'יוון',flag:'🇬🇷',intro:'יום באי יווני',cards:[
  card('greece',1,'בנמל',[['harbour','נמל','zoom'],['ferry','מעבורת','sail'],['anchor','עוגן','drop'],['lighthouse','מגדלור','beam'],['seagull','שחף','flap']]),
  card('greece',2,'בכפר ובתצפית',[['island','אי','zoom'],['olive','זית','zoom'],['vineyard','כרם','zoom'],['goat','עז','hop'],['vase','אגרטל','hop']])]},
 {id:'brazil',n:'ברזיל',flag:'🇧🇷',intro:'הקרנבל בריו',cards:[
  card('brazil',1,'מתכוננים לקרנבל',[['drum','תוף','hop'],['whistle','משרוקית','zoom'],['feather','נוצה','sway'],['bead','חרוז','spin'],['costume','תחפושת','sway']]),
  card('brazil',2,'במצעד',[['speaker','רמקול','hop'],['dancer','רקדן','hop'],['singer','זמר','hop'],['parade','מצעד','roll'],['crowd','קהל','hop']])]},
 {id:'australia',n:'אוסטרליה',flag:'🇦🇺',intro:'מהחוף לשונית האלמוגים',cards:[
  card('australia',1,'על החוף',[['beach','חוף','zoom'],['wave','גל','sail'],['surfboard','גלשן','sway'],['lifeguard','מציל','hop'],['shell','צדף','zoom']]),
  card('australia',2,'בשונית',[['coral','אלמוג','sway'],['reef','שונית','zoom'],['turtle','צב','sail'],['shark','כריש','sail'],['crab','סרטן','roll']])]},
 {id:'canada',n:'קנדה',flag:'🇨🇦',intro:'טיול ביער ולילה ליד האגם',cards:[
  card('canada',1,'ביער וליד המים',[['forest','יער','zoom'],['lake','אגם','zoom'],['waterfall','מפל','zoom'],['bear','דוב','hop'],['beaver','בונה','hop']]),
  card('canada',2,'במחנה',[['tent','אוהל','zoom'],['cabin','בקתה','zoom'],['campfire','מדורה','flick'],['compass','מצפן','spin'],['leaf','עלה','sway']])]}
];
const LV=id=>LEVELS.find(l=>l.id===id);
const words=l=>l.cards.flatMap(c=>c.w);
const WD=(l,id)=>words(l).find(w=>w.id===id);
/* pictures that are easy to mix up never share a photo turn */
const CONF=[['harbour','ferry'],['island','harbour'],['gate','plane'],['runway','plane'],['alley','square'],['market','square'],['church','dome'],['column','ruins'],['steps','ruins'],['tower','clock'],['tower','castle'],['bridge','river'],['station','platform'],['platform','track'],['train','tunnel'],['track','tunnel'],['temple','garden'],['palace','guard'],['theatre','stage'],['bicycle','wheel'],['bicycle','pedal'],['wheel','pedal'],['field','tulip'],['mill','field'],['canal','duck'],['drum','speaker'],['dancer','singer'],['parade','crowd'],['parade','costume'],['dancer','costume'],['beach','wave'],['beach','surfboard'],['beach','lifeguard'],['coral','reef'],['reef','turtle'],['forest','lake'],['lake','waterfall'],['tent','cabin'],['tent','campfire']];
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


/* One local image request per ten words. I also supplies the app's 60-second challenge. */
const artVersion={italy:2,brazil:2,'brazil-views':2};
const artURL=name=>'img/travel/'+name+'.webp'+(artVersion[name]?'?v='+artVersion[name]:'');
const I={};
for(const l of LEVELS) words(l).forEach((w,i)=>{
 I[w.id]=`<svg width="100" height="100" viewBox="${(i%5)*100} ${i<5?0:100} 100 100" overflow="hidden"><image href="${artURL(l.id)}" width="500" height="200"/></svg>`;
});
const pic=id=>`<svg class="trv-pic" viewBox="0 0 100 100" aria-hidden="true">${I[id]}</svg>`;
const glyphs={
 lock:'M6 10h12v10H6z M8 10V7a4 4 0 0 1 8 0v3 M12 14v2',
 cam:'M3 7h4l2-3h6l2 3h4v13H3z M16 13a4 4 0 1 1-8 0 4 4 0 0 1 8 0',
 cards:'M4 6h17v13H4z M4 15l6-5 4 4 2-2 5 4 M2 16V3h16',
 hint:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9z M10 21h4 M9 8q0-3 3-3',
 check:'M4 12l5 5L20 6',
 replay:'M4 11a8 8 0 1 1 1 5 M4 5v6h6'
};
const icon=k=>`<svg class="trv-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="${glyphs[k]}"/></svg>`;
const count=(n,max)=>`<bdi dir="ltr" class="trv-count">${n}/${max}</bdi>`;
const sound=w=>`<button class="trv-sound" data-a="tr:say" data-v="${w.en}" aria-label="לשמוע שוב את ${w.en}"></button>`;
const english=w=>`<bdi lang="en" dir="ltr">${w.en}</bdi>`;
const cta=(action,label,id='',alt=false)=>`<button class="btn ${alt?'ghost':'sun'}" data-a="tr:${action}" data-v="${id}">${label}</button>`;
const canVisit=l=>!l.soon&&(l.id==='airport'||exitDone());
const camera='<img class="trv-camera" alt="" src="img/travel/camera.webp" draggable="false">';
function page(title,body,mode=''){
 const nav=mode==='map'?'':`<button data-a="tr:map" class="trv-maplink" aria-label="למפת היעדים"><img src="img/gp/map.webp" alt="">מפה</button>`;
 return A.subHead(title,'games',nav)+`<div class="trv-page trv-${mode}" dir="rtl">${body}</div>`;
}
function viewOf(l,ci=0){
 return `<span class="trv-land" style="background-image:url(${artURL(l.id+'-views')});background-position:center ${ci?'bottom':'top'}" aria-hidden="true"></span>`;
}
function thumbnail(l){
 const i=LEVELS.indexOf(l);
 return `<span class="trv-thumb" style="background-position:${(i%5)*25}% ${i<5?0:100}%" aria-hidden="true"></span>`;
}
function shortcuts(){
 const photos=LEVELS.reduce((n,l)=>n+albCount(l.id),0),stamps=LEVELS.filter(l=>ls(l.id).stamp).length;
 return `<div class="trv-shortcuts">
  <button data-a="tr:passport">${pic('passport')}<span>הדרכון שלי<small>${count(stamps,10)} חותמות</small></span></button>
  <button data-a="tr:album"><img src="img/journal.webp" alt=""><span>אלבום המסע<small>${count(photos,100)} תמונות</small></span></button>
 </div>`;
}
function hero(l,caption){
 return `<div class="trv-cover">${viewOf(l,l.id==='airport'?1:0)}${camera}<div><span>${caption}</span><h2>${l.n}</h2></div></div>`;
}
function vMap(){
 const cur=LV(st().cur),l=cur&&canVisit(cur)?cur:LEVELS[0],s=ls(l.id),fresh=!Object.keys(s.open).length;
 const route=LEVELS.filter(x=>x.id!=='airport');
 const grid=route.map(x=>{
  const ok=canVisit(x),done=!!ls(x.id).stamp;
  return `<button class="trv-country${l===x?' trv-current':''}" data-a="tr:start" data-v="${x.id}" ${ok?'':'disabled'} aria-label="${x.n}${!ok?' נעול':done?' הושלם':''}">
   ${thumbnail(x)}<b>${x.n}</b>${!ok?icon('lock'):done?icon('check'):`<small>${count(albCount(x.id),10)}</small>`}
  </button>`;
 }).join('');
 return page('מצלמים את המילה',`<div class="trv-paper">
  ${hero(l,fresh?'המסע מתחיל כאן':s.stamp?'חותמת בדרכון':'היעד האחרון')}
  <div class="trv-lead">${fresh?'מגלים מילים בשתי גלויות, ואז מצלמים את מה שלמדנו לאלבום.':`${l.intro} · ${count(albCount(l.id),10)} תמונות באלבום`}</div>
  ${cta('start',fresh?(l.id==='airport'?'מתחילים בשדה התעופה':'יוצאים לדרך'):s.run?.turn?'ממשיכים לצלם':s.stamp?'לסיבוב נוסף':'ממשיכים במסע',l.id)}
  ${shortcuts()}
  <div class="trv-section"><h3>יעדי המסע</h3>${exitDone()?'<button data-a="tr:start" data-v="airport">שדה התעופה</button>':''}</div>
  ${exitDone()?'':`<p class="trv-note">אחרי 10 תמונות בשדה התעופה, כל היעדים ייפתחו.</p>`}
  <div class="trv-countries">${grid}</div>
 </div>`,'map');
}
/* Ink colours & a local landmark for each passport stamp. */
const seals=['plane','dome','tower','temple','crown','mill','lighthouse','drum','turtle','leaf'];
function stamp(l){
 const i=LEVELS.indexOf(l),t=ls(l.id).stamp;
 const date=t&&Number.isFinite(+t)?new Date(+t).toLocaleDateString('he-IL'):'';
 return `<span class="trv-seal${t?' trv-ink':''}" style="--ink:${['#9c3c2a','#166958','#304e82','#8d3453'][i%4]};--tilt:${[-6,4,-3,5][i%4]}deg">
  <b>${l.n}</b>${t?pic(seals[i]):canVisit(l)?icon('cards'):icon('lock')}
  <small>${t?`<bdi dir="ltr">${date}</bdi>`:count(albCount(l.id),10)}</small></span>`;
}
function vPassport(){
 const n=LEVELS.filter(l=>ls(l.id).stamp).length;
 return page('הדרכון שלי',`<div class="trv-paper"><div class="trv-section"><h3>חותמות מהמסע</h3>${count(n,10)}</div>
  <p class="trv-note">מצלמים עשר תמונות ביעד ומקבלים חותמת. נוגעים בחותמת כדי לחזור לגלויות.</p>
  <div class="trv-stamps">${LEVELS.map(l=>`<button data-a="tr:cardsof" data-v="${l.id}" ${canVisit(l)?'':'disabled'}>${stamp(l)}</button>`).join('')}</div>
  ${cta('album','לאלבום המסע')}
 </div>`,'passport');
}
/* a level: postcards first; once learned, the learner chooses */
function start(id){
 const l=LV(id);if(!l||!canVisit(l))return;
 st().cur=id;A.V.trsel=null;save();
 const s=ls(id);
 if(s.run&&s.run.turn){A.V.trl=id;return T('photo')}
 if(learned(l)){A.V.trl=id;return T('choose')}
 A.V.trl=id;A.V.trc=s.lab[0]?1:0;T('card');
}

function vChoose(){
 const l=LV(A.V.trl);
 return page(l.n,`<div class="trv-paper">${hero(l,l.intro)}
 <p class="trv-lead">כבר הכרנו את כל המילים של היעד הזה. מוכנים לצלם?</p>
 ${cta('shoot','יוצאים לצלם') }${cta('cards','חוזרים לגלויות','',true)}${shortcuts()}</div>`,'choose');
}
function vCard(){
 const l=LV(A.V.trl),ci=A.V.trc||0,c=l.cards[ci],s=ls(l.id),open=c.w.filter(w=>s.open[w.id]).length;
 const sel=c.w.find(w=>w.id===A.V.trsel&&s.open[w.id]),done=learned(l);
 const items=c.w.map((w,i)=>{
  const o=s.open[w.id];
  return `<button class="trv-item${o?' trv-found':''}${sel===w?' trv-selected':''}" data-a="tr:touch" data-v="${w.id}" aria-label="${o?w.en+' · '+w.he:'פריט '+(i+1)+' בגלויה'}">
   <span class="trv-motion trv-${w.anim}">${pic(w.id)}</span>
   ${o?english(w):'<span class="trv-plus" aria-hidden="true">+</span>'}
  </button>`;
 }).join('');
 const tabs=done?`<div class="trv-tabs">${l.cards.map((x,i)=>`<button data-a="tr:ctab" data-v="${i}" aria-pressed="${i===ci}">גלויה ${i+1}</button>`).join('')}</div>`:'';
 const prompt=sel?`${sound(sel)}<strong>${english(sel)}</strong><span>${sel.he}</span>`:'נוגעים בכל איור כדי לשמוע את המילה ולגלות את הפירוש.';
 return page(l.n,`<div class="trv-paper">
  ${tabs}<div class="trv-postcard">${viewOf(l,ci)}
   <div class="trv-caption"><span>גלויה ${count(ci+1,2)}</span><h2>${c.t}</h2></div>
  </div>
  <div class="trv-section"><h3>${open===5?'כל המילים התגלו!':'מילים לגלות'}</h3><span>${count(open,5)}</span></div>
  <div class="trv-items">${items}</div>
  <div class="trv-translation" role="status">${prompt}</div>
  ${done?cta('shoot',s.run?.turn?'חזרה לצילום':'יוצאים לצלם')+cta('label','לתרגיל קצר','',true):open===5?cta('label','לתרגיל קצר'):''}
 </div>`,'card');
}
function touch(id){
 const l=LV(A.V.trl),s=ls(l.id),w=WD(l,id);if(!w)return;
 say(w.en);s.open[id]=1;A.V.trsel=id;save();A.render();
 const el=document.querySelector(`[data-a="tr:touch"][data-v="${id}"] .trv-motion`);if(el){el.classList.remove('trv-go');void el.offsetWidth;el.classList.add('trv-go')}
}
/* label exercise: one picture, two English labels */
function mkLabel(){
 const l=LV(A.V.trl),c=l.cards[A.V.trc||0],t=A.shuffle(c.w)[0],o=A.shuffle(c.w.filter(w=>w.id!==t.id&&!clash(w.id,t.id)))[0];
 A.V.trq={t:t.id,o:o.id,opts:A.shuffle([t.id,o.id]),bad:null,ok:false};
}

function vLabel(){
 const l=LV(A.V.trl),ci=A.V.trc||0,q=A.V.trq,t=WD(l,q.t),bad=q.bad&&WD(l,q.bad);
 const answers=q.opts.map(id=>`<button class="trv-tag${q.ok&&id===q.t?' trv-correct':''}${q.bad===id?' trv-incorrect':''}" data-a="tr:lab" data-v="${id}" ${q.ok||q.bad===id?'disabled':''}>
  ${q.ok&&id===q.t?icon('check'):''}${english(WD(l,id))}
 </button>`).join('');
 return page(l.n,`<div class="trv-paper">
  <div class="trv-kicker">גלויה ${count(ci+1,2)} · ${l.cards[ci].t}</div>
  <h2>איזו מילה מתאימה לתמונה?</h2>
  <div class="trv-print">${pic(t.id)}<div>${q.ok?`${english(t)} · ${t.he}`:'?'}</div></div>
  <div class="trv-tags" dir="ltr">${answers}</div>
  <div role="status" class="trv-response">${bad?`${pic(bad.id)}<span>${english(bad)} · ${bad.he}. ננסה שוב?</span>`:q.ok?'בדיוק! התאמת את המילה לתמונה.':''}</div>
  ${q.ok?cta('labnext',ci===0&&!learned(l)?'לגלויה הבאה':'יוצאים לצלם'):''}
 </div>`,'label');
}
function lab(id){
 const l=LV(A.V.trl),q=A.V.trq,s=ls(l.id),w=WD(l,id);say(w.en);
 if(id===q.t){q.ok=true;q.bad=null;s.lab[A.V.trc||0]=1;save()}else{q.bad=id;s.mis[q.t]=1;save()}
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
 const l=LV(A.V.trl),r=ls(l.id).run,tn=r.turn;if(!tn)return vStampV();
 const w=WD(l,tn.id),n=albCount(l.id);
 const opts=tn.opts.map((id,i)=>{
  const x=WD(l,id),wr=tn.wrong.includes(id),hit=tn.shot&&id===tn.id,show=tn.hint>=2&&id===tn.id&&!tn.shot;
  const status=wr?' trv-incorrect':hit?' trv-correct':show?' trv-focus':'';
  return `<button class="trv-option${status}" data-a="tr:snap" data-v="${id}" aria-label="${wr||hit?x.en+' · '+x.he:show?'כאן מצלמים':'תמונה '+(i+1)}">
   ${pic(id)}${wr||hit?`<span>${english(x)} · ${x.he}</span>`:''}
   ${hit?icon('check'):wr?'<i aria-hidden="true">×</i>':''}
  </button>`;
 }).join('');
 const help=tn.shot?`${icon('check')} ${w.he} · ${tn.type==='rev'?'כל הכבוד!':'התמונה באלבום'}`:tn.hint>=1?`${w.he}${tn.hint>=2?' · התמונה מסומנת':''}`:tn.wrong.length?'כמעט! ננסה תמונה אחרת':'';
 const foot=tn.shot?cta('next','המשך'):tn.hint===2?'':`<button class="trv-link" data-a="tr:${tn.hint?'showme':'hint'}">${icon('hint')}${tn.hint?'לסמן לי את התמונה':'רמז'}</button>`;
 return page(l.n,`${A.nl?.()&&A.seaBar?A.seaBar(n,10):''}
  <div class="trv-body">
   <div class="trv-meter"><span>${icon('cam')} ${count(n,10)}</span><b>${tn.type==='rev'?'צילום חוזר':'צלמו את המילה'}</b></div>
   <div class="trv-word">${sound(w)}${english(w)}</div>
   ${help?`<div class="trv-help" role="status">${help}</div>`:''}
   <div class="trv-viewfinder"><div class="trv-options trv-n${tn.opts.length}">${opts}</div></div>
   <div class="trv-foot">${foot}<button class="trv-link" data-a="tr:cards">${icon('cards')} לגלויות</button></div>
  </div>`,'photo');
}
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
 const fl=document.createElement('div');fl.className='trv-flash';document.querySelector('.trv-viewfinder')?.appendChild(fl);setTimeout(()=>fl.remove(),450);
}
function next(){
 const l=LV(A.V.trl),s=ls(l.id);
 if(A.V.trnew===l.id){A.V.trnew=null;nextTurn();return T('stamp')}
 nextTurn();if(!s.run.turn)return T('stamp');T('photo');
}

function vStampV(){
 const l=LV(A.V.trl),s=ls(l.id),pending=!!s.run?.turn;
 const title=!s.stamp?'סיבוב הצילום הסתיים':l.id==='airport'?'קיבלת חותמת יציאה!':`חותמת בדרכון · ${l.n}`;
 return page('סיום הצילום',`<div class="trv-paper">
  <div class="trv-reward">${viewOf(l,1)}${stamp(l)}</div>
  <h2>${title}</h2>
  <p class="trv-lead">${s.stamp&&l.id==='airport'?'כל תשעת היעדים פתוחים עכשיו לבחירה.':`${count(albCount(l.id),10)} תמונות באלבום של ${l.n}.`}</p>
  ${pending?cta('rev',s.run.turn.type==='rev'?'לחזרה קצרה':'להמשך הצילום'):''}
  ${cta('map','למפת היעדים','',pending)}${shortcuts()}
  <button class="trv-link" data-a="tr:cards">${icon('cards')} לגלויות</button>
 </div>`,'stamp');
}
function vAlbum(){
 const l=LV(A.V.tral)||LV(st().cur)||LEVELS[0],s=ls(l.id),all=words(l),n=albCount(l.id);
 const revs=all.filter(w=>s.rev[w.id]&&s.alb[w.id]);
 const tabs=LEVELS.filter(x=>!x.soon).map(x=>`<button class="trv-page-tab" data-a="tr:alp" data-v="${x.id}" aria-pressed="${x===l}" aria-label="${x.n}">${thumbnail(x)}<span>${x.id==='airport'?'השדה':x.n}</span></button>`).join('');
 const photos=all.map(w=>s.alb[w.id]?`<button class="trv-photo-item" data-a="tr:say" data-v="${w.en}">
  ${pic(w.id)}${english(w)}<small>${w.he}</small>${s.rev[w.id]?icon('replay'):''}
 </button>`:`<div class="trv-photo-item trv-empty" aria-hidden="true">${icon('cam')}</div>`).join('');
 return page('אלבום המסע',`<div class="trv-paper">
  <div class="trv-pages">${tabs}</div>
  <div class="trv-section"><h3>${l.n}</h3><span>${count(n,10)} תמונות</span></div>
  <p class="trv-note">${n?'נוגעים בתמונה כדי לשמוע את המילה.':canVisit(l)?'כאן יישמרו התמונות מהמסע שלך.':'היעד ייפתח אחרי עשר תמונות בשדה התעופה.'}</p>
  ${revs.length?cta('practice',`תרגול חוזר (${revs.length})`,l.id):''}
  <div class="trv-album-grid">${photos}</div>
  ${canVisit(l)?cta('start',n?'בחזרה ליעד':'יוצאים לדרך',l.id):cta('start','לשדה התעופה','airport')}
 </div>`,'album');
}
/* practice from the album: only ↻ words, no points */
function practice(id){
 const l=LV(id),s=ls(id),ids=words(l).filter(w=>s.rev[w.id]&&s.alb[w.id]).map(w=>w.id);if(!ids.length)return;
 A.V.trl=id;s.run={queue:[],due:ids.map(x=>({id:x,wait:0})),reviewed:{},turn:null,taken:0};nextTurn();T('photo');
}
const VIEWS={entry:vMap,passport:vPassport,choose:vChoose,card:vCard,label:vLabel,photo:vPhoto,stamp:vStampV,map:vMap,album:vAlbum};
window.TRAVEL={
 view(){const s=A.V.tr==='entry'||!A.V.tr?'map':A.V.tr;try{return (VIEWS[s]||vMap)()}catch(e){A.V.tr='entry';return vMap()}},
 act(a,v){
  if(a==='start')start(v);
  else if(a==='touch')touch(v);
  else if(a==='label'){mkLabel();T('label')}
  else if(a==='lab')lab(v);
  else if(a==='labnext'){if((A.V.trc||0)===0&&!learned(LV(A.V.trl))){A.V.trc=1;A.V.trsel=null;T('card')}else{shoot()}}
  else if(a==='shoot')shoot();
  else if(a==='cards'){A.V.trc=0;A.V.trsel=null;T('card')}
  else if(a==='ctab'){A.V.trc=+v;A.V.trsel=null;T('card')}
  else if(a==='cardsof'){const l=LV(v);if(!l||!canVisit(l))return;A.V.trl=v;A.V.trc=learned(l)?0:(ls(v).lab[0]?1:0);A.V.trsel=null;T('card')}
  else if(a==='snap')snap(v);
  else if(a==='hint'){const tn=ls(A.V.trl).run.turn;tn.hint=Math.max(tn.hint,1);save();A.render()}
  else if(a==='showme'){const tn=ls(A.V.trl).run.turn;tn.hint=2;save();A.render()}
  else if(a==='next')next();
  else if(a==='rev'){if(!ls(A.V.trl).run.turn)nextTurn();T(ls(A.V.trl).run.turn?'photo':'stamp')}
  else if(a==='map')T('map');
  else if(a==='passport')T('passport');
  else if(a==='album'){A.V.tral=(A.V.tr==='map'||A.V.tr==='entry'||A.V.tr==='passport')?st().cur:A.V.trl||st().cur;T('album')}
  else if(a==='alp'){A.V.tral=v;A.render()}
  else if(a==='practice')practice(v);
  else if(a==='say')say(v);
 },
 enter(){A.V.tr='entry'},
 LEVELS,I,words
};

/* Keep all styles scoped: the game remains loaded when the learner returns home. */
const css=`
.trv-page{--navy:#143e51;--teal:#146453;--red:#9e3525;--ink:#412813;--line:#b79659;--paper:#fff8df;--shadow:0 2px 5px #52280342,0 1px 1px #6f48263b;color:var(--ink);width:calc(100% - 22px);max-width:534px;margin:12px auto calc(36px + env(safe-area-inset-bottom));line-height:1.35;text-align:center;isolation:isolate}
.trv-page button,.trv-maplink{touch-action:manipulation}
.trv-page button:focus-visible,.trv-maplink:focus-visible{outline:3px solid #008fc1;outline-offset:3px;z-index:2}
.trv-page button:not(.btn):active:not(:disabled){transform:scale(.97)}
.trv-maplink{display:flex;gap:3px;align-items:center;flex:none;min-height:44px;font-size:15px;font-weight:700}
.trv-maplink img{width:34px;height:34px;object-fit:contain;filter:drop-shadow(0 1px 1px #41281370)}
.jtop .trv-maplink{color:#40230e}
.trv-page .btn{margin:10px 0 0;line-height:1.2;font-size:18px;padding:12px 0;min-height:53px}
.trv-paper{position:relative;border:1px solid #e2be78;border-radius:8px 6px 10px 6px;padding:clamp(11px,3.6vw,19px);background:radial-gradient(ellipse at 75% 16%,#fff8e8a0,transparent 55%),radial-gradient(ellipse at 8% 68%,#ba783118,transparent 46%),#f5e3b7;box-shadow:inset 0 0 25px #9c621e4d,0 6px 22px #1d100a7a}
.trv-paper:before{content:"";position:absolute;inset:5px;border:1px solid #a87c4040;border-radius:4px;pointer-events:none}
.trv-page h2{font-size:clamp(22px,6vw,28px);line-height:1.15}
.trv-page h3{font-size:20px}
.trv-page bdi[lang=en]{font-weight:700;unicode-bidi:isolate}
.trv-icon{display:inline-block;width:21px;height:21px;vertical-align:middle;flex:none}
.trv-pic{display:block;width:100%;aspect-ratio:1;height:auto;overflow:hidden;pointer-events:none;filter:drop-shadow(0 2px 1px #562f142b)}
.trv-section{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:14px 0 7px;padding-bottom:6px;border-bottom:1.5px dashed #ac834d99;color:var(--navy);font-weight:700}
.trv-section button{font-size:15px;text-decoration:underline;text-underline-offset:4px;min-height:42px}
.trv-count{font-weight:700;font-variant-numeric:tabular-nums}
.trv-lead,.trv-note{text-wrap:pretty;margin:10px auto 6px;max-width:30em}
.trv-lead{font-size:17px;font-weight:500}
.trv-note{font-size:15px;margin:0 0 12px;color:#64462a}
.trv-link{display:inline-flex;align-items:center;justify-content:center;gap:6px;font-size:16px;color:var(--navy);font-weight:700;min-height:44px;padding:4px 12px}
.trv-sound{width:46px;height:46px;flex:none;background:url(img/btn/r-spk.webp?v=1) center/contain no-repeat;filter:drop-shadow(0 2px 2px #452a1780);border-radius:50%}
/* Travel prints and the two reference books */
.trv-cover,.trv-postcard,.trv-reward{position:relative;border:6px solid #fff9e5;border-radius:3px;box-shadow:var(--shadow);background:#b2dfd6}
.trv-land{display:block;width:100%;aspect-ratio:2;background-size:100% 200%;background-repeat:no-repeat}
.trv-cover,.trv-postcard{transform:rotate(-.85deg);margin:1px 0 15px}
.trv-cover:after,.trv-postcard:after,.trv-print:after{content:"";position:absolute;left:40%;top:-12px;width:21%;height:21px;transform:rotate(4deg);background:repeating-linear-gradient(73deg,#fff3c182 0 1px,#f2d28877 2px 4px),#f0d9919e;box-shadow:0 .6px 1px #68381366;pointer-events:none}
.trv-camera{position:absolute;bottom:-4%;left:-3%;width:49%;height:auto;transform:rotate(-5deg);filter:drop-shadow(2px 4px 3px #27100370);z-index:1;pointer-events:none}
.trv-cover>div,.trv-caption{position:absolute;inset:auto 0 0;background:linear-gradient(transparent,#091e2fba 48%,#091e2fee);padding:19% 4% 4%;color:white;text-align:right;text-shadow:0 2px 3px #071929}
.trv-cover>div{padding-left:45%}
.trv-cover>div span,.trv-caption span{font-weight:700;color:#ffebad;font-size:15px}
.trv-cover h2,.trv-caption h2{font-size:clamp(23px,6.8vw,32px)}
.trv-shortcuts{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px;margin:14px 0 4px}
.trv-shortcuts button{background:#fff6daaa;border:1px solid #c69d60;display:flex;align-items:center;text-align:right;font-size:clamp(15px,4.1vw,18px);color:var(--navy);padding:7px 4px;gap:5px;font-weight:700;border-radius:5px;box-shadow:0 2px 2px #7d492927}
.trv-shortcuts small{display:block;color:#664626;font-weight:500;font-size:14px;margin-top:1px}
.trv-shortcuts :is(img,.trv-pic){width:31%;max-width:58px;flex:none;aspect-ratio:1;object-fit:contain;transform:rotate(5deg)}
.trv-countries,.trv-album-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px 10px}
.trv-thumb{background:#a4d3cc url(img/travel/places.webp) no-repeat;background-size:500% 200%;display:block;aspect-ratio:236/132}
.trv-country,.trv-photo-item,.trv-page-tab,.trv-item,.trv-print,.trv-option{position:relative;box-shadow:var(--shadow);background:linear-gradient(135deg,#fffdf2,#fff8e9);border-radius:3px}
.trv-country{padding:5px 5px 6px;font-size:clamp(15px,4.2vw,18px);transform:rotate(-1.3deg);color:var(--navy)}
.trv-country:nth-child(even){transform:rotate(1.2deg)}
.trv-country b{display:block;margin-top:4px}
.trv-country>.trv-icon,.trv-country small{position:absolute;top:7px;left:7px;background:#123445ed;color:white;padding:3px;border-radius:20px;width:24px;height:24px}
.trv-country small{width:auto;height:auto;padding:2px 7px;font-size:13px}
.trv-country:not(:disabled) .trv-icon{background:#12624f}
.trv-current{box-shadow:0 0 0 2px #117565,var(--shadow)}
.trv-country:disabled .trv-thumb{filter:saturate(.6) sepia(.14)}
/* Discover words without hiding the landscape or covering up neighbouring objects. */
.trv-items{display:flex;flex-wrap:wrap;justify-content:center;gap:10px 3%;margin:10px 0 12px}
.trv-item{width:31%;padding:3px 2px 7px;color:#183d4e;display:flex;flex-direction:column;align-items:center;justify-content:space-between;font-size:clamp(14px,4.1vw,19px)}
.trv-motion{display:block;width:91%;max-width:115px;margin-bottom:1px}
.trv-item:nth-child(odd){transform:rotate(.75deg)}
.trv-item:nth-child(even){transform:rotate(-.8deg)}
.trv-item bdi{line-height:24px;letter-spacing:-.3px}
.trv-plus{display:grid;place-items:center;color:#fffaf1;background:#146654;border-radius:50%;font:700 21px/1 Arial;width:24px;height:24px}
.trv-found{background:#f7fbef}
.trv-selected{box-shadow:0 0 0 2.5px #0c7668,0 4px 8px #4d2c133b;background:#e1f6e9}
.trv-translation,.trv-response{display:flex;gap:9px;align-items:center;justify-content:center;min-height:58px;font-size:16px;padding:5px;text-wrap:balance}
.trv-translation{background:#fff6d5aa;border-block:1px dashed #bb995f}
.trv-translation strong{font-size:clamp(18px,5.2vw,23px);color:var(--navy)}
.trv-translation span{font-size:18px}
.trv-tabs,.trv-tags{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}
.trv-tabs{margin:0 0 16px}
.trv-tabs button{padding:9px;color:var(--navy);font-weight:700;border-bottom:3px solid #a6855675;min-height:44px}
.trv-tabs button[aria-pressed=true]{border-color:var(--teal);color:var(--teal);background:#fff3cf}
.trv-kicker{margin:3px 0 9px;font-size:15px;color:var(--teal);font-weight:700}
.trv-print{margin:26px auto 20px;padding:9px;transform:rotate(2deg);width:min(70%,30svh,256px);color:var(--navy);font-size:21px;font-weight:700}
.trv-print .trv-pic{background:radial-gradient(#fffdf0,#eddfc4)}
.trv-print>div{margin-top:6px}
.trv-tag{border-radius:9px;background:var(--navy);color:#fff8d7;min-height:56px;font-size:clamp(17px,4.8vw,22px);padding:10px 4px;box-shadow:inset 0 -4px #0002,var(--shadow)}
.trv-tag .trv-icon{margin-inline-end:4px}
.trv-tag.trv-correct{background:var(--teal)}
.trv-tag.trv-incorrect{background:var(--red);text-decoration:line-through}
.trv-response .trv-pic{width:54px;height:54px}
.trv-response:empty{display:none}
/* Camera. Keep all options at the same scale, including a three-picture round. */
.trv-photo .ls-sea{width:100%;margin:0 auto 10px}
.trv-body{padding:14px;border:2px solid #24170f;background:radial-gradient(ellipse at 20% 10%,#28566a,transparent 60%),#112e3f;border-radius:23px;color:#fff6d9;box-shadow:inset 0 0 0 2px #c5a46c,inset 0 0 0 5px #071e2b,0 7px 18px #20120988}
.trv-meter,.trv-meter span,.trv-word,.trv-foot{display:flex;align-items:center;gap:8px}
.trv-meter{justify-content:space-between;color:#ffe4a8;padding:0 6px;font-size:16px}
.trv-word{margin:6px auto 8px;justify-content:center;gap:12px;font-size:clamp(27px,8vw,36px);color:white;line-height:1.12}
.trv-help{color:#fff3cb;min-height:26px;margin:0 auto 7px;font-size:17px}
.trv-viewfinder{position:relative;background:linear-gradient(#061d2b,#082234);border:1px solid #8eafae;border-radius:13px;overflow:hidden;padding:12px;box-shadow:inset 0 2px 8px #0007}
.trv-options{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:10px;max-width:min(100%,52svh);margin:auto;align-items:stretch}
.trv-option{grid-column:span 2;padding:5px;border-radius:7px;border:2px solid transparent;display:grid;place-items:center;color:#153446;font-size:clamp(14px,3.8vw,17px);overflow:hidden;aspect-ratio:1}
.trv-option>.trv-pic{max-width:100%;max-height:100%}
.trv-n3 .trv-option:last-child{grid-column:2 / span 2}
.trv-option>span{position:absolute;background:#f6e7cc;bottom:0;width:100%;padding:3px;line-height:1.12;inset-inline:0}
.trv-option.trv-incorrect{background:#ffede9;border-color:#ee866a}
.trv-option.trv-incorrect>span{background:#ffe0d6;color:#762214}
.trv-option.trv-correct{border-color:#73ffd1;background:#e0f8e9;box-shadow:0 0 0 2px #168268}
.trv-option.trv-correct>span{background:#116754;color:white}
.trv-correct>.trv-pic,.trv-incorrect>.trv-pic{transform:translateY(-10%) scale(.77)}
.trv-option>i,.trv-option>.trv-icon,.trv-photo-item>.trv-icon{position:absolute;left:3px;top:3px;display:grid;place-items:center;width:25px;height:25px;color:white;border-radius:50%;background:var(--teal);padding:4px;font:700 21px/.8 Arial}
.trv-option>i{background:var(--red)}
.trv-option.trv-focus{outline:4px solid #ffd25a;outline-offset:1px;box-shadow:inset 0 0 0 3px #e3ae26}
.trv-foot{margin-top:9px;justify-content:space-evenly;flex-wrap:wrap}
.trv-foot .trv-link{color:#ffe9b5}
.trv-foot .btn{margin:0;flex:1;min-width:48%}
.trv-flash{position:absolute;inset:0;pointer-events:none;background:#fff9df;animation:trv-flash .36s ease-out forwards}
@keyframes trv-flash{from{opacity:.82}to{opacity:0}}
/* Album and passport */
.trv-pages{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:7px 5px}
.trv-page-tab{display:flex;flex-direction:column;align-items:stretch;justify-content:space-between;padding:3px;font-size:clamp(12px,3.35vw,15px);font-weight:600;color:var(--navy);min-height:48px;letter-spacing:-.25px}
.trv-page-tab span+span{margin-block:3px 2px}
.trv-page-tab[aria-pressed=true]{color:white;background:var(--teal);box-shadow:0 0 0 1px var(--teal)}
.trv-album-grid{gap:10px;margin:13px 0 15px}
.trv-photo-item{padding:4px 2px 8px;font-size:clamp(14px,4vw,18px);color:var(--navy)}
.trv-photo-item .trv-pic{width:90%;margin:auto}
.trv-photo-item small{display:block;font-size:15px;color:var(--ink)}
.trv-photo-item>.trv-icon{background:var(--red)}
.trv-empty{display:grid;place-items:center;background:#81571b0d;border:1.5px dashed #ad8852;box-shadow:inset 0 1px 5px #7e552216;aspect-ratio:4/5;width:100%}
.trv-empty>.trv-icon{position:static;background:none;color:#9a7842;width:36px;height:36px}
.trv-stamps{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));justify-items:center;gap:14px;margin:16px 0}
.trv-stamps button{width:100%}
.trv-seal{display:flex;flex-direction:column;align-items:center;justify-content:center;transform:rotate(var(--tilt));background:#fff4d864;border:2px dashed #ac8d57;border-radius:50%;width:100%;max-width:150px;aspect-ratio:1;color:#745338;margin:auto;font-size:clamp(16px,4.35vw,20px);line-height:1.1}
.trv-seal b{font-size:clamp(15px,4vw,17px)}
.trv-seal small{font-size:14px;letter-spacing:.4px;font-weight:700}
.trv-seal .trv-icon{width:25%;height:25%;margin:5px auto}
.trv-ink{color:var(--ink);border:5px double currentColor;box-shadow:inset 0 0 0 3px #fff5d7,inset 0 0 0 4px currentColor;background:radial-gradient(#fff8e1,#f8e8bd)}
.trv-seal .trv-pic{width:42%;margin:2px auto}
.trv-reward{margin:3px auto 58px}
.trv-reward .trv-seal{position:absolute;bottom:-44px;left:50%;margin-left:-73px;width:146px;box-shadow:0 2px 5px #41210978,inset 0 0 0 3px #fff5d7,inset 0 0 0 4px currentColor}
.trv-reward .trv-ink{animation:trv-mark .48s ease-out both}
.trv-stamp .trv-link{margin-top:6px}
@keyframes trv-mark{0%{opacity:0;transform:scale(1.36) rotate(-18deg)}70%{opacity:1;transform:scale(.9) rotate(var(--tilt))}100%{transform:rotate(var(--tilt))}}
.trv-go{animation:trv-hop .48s both}
.trv-go:is(.trv-spin,.trv-sway,.trv-ring,.trv-flap,.trv-flick){animation-name:trv-tilt}
.trv-go:is(.trv-sail,.trv-fly,.trv-roll){animation-name:trv-move}
@keyframes trv-hop{40%{transform:translateY(-6px) scale(1.1)}}
@keyframes trv-tilt{30%{transform:rotate(-11deg)}70%{transform:rotate(9deg)}}
@keyframes trv-move{40%{transform:translate(8%,-5%) rotate(-4deg)}}
@media(max-width:365px){
 .trv-page{width:calc(100% - 14px)}.trv-paper{padding:10px}.trv-cover h2{font-size:21px}.trv-camera{width:46%}
 .trv-shortcuts button{padding:6px 3px;gap:2px;font-size:14px}.trv-shortcuts small{font-size:13px}
 .trv-body{padding:11px}.trv-viewfinder{padding:9px}.trv-translation{gap:5px}
 .trv-tag{font-size:16px}.trv-item bdi,.trv-photo-item bdi{font-size:13px}.trv-tag .trv-icon{width:16px;margin-inline-end:1px}
 .trv-page-tab{font-size:12px;padding:2px}.trv-pages{column-gap:4px}.trv-page-tab span+span{letter-spacing:-.6px}
}
@media(max-height:750px){
 .trv-item .trv-motion{max-width:72px}.trv-card .trv-postcard{max-width:360px;margin-inline:auto}
 .trv-card .trv-section{margin:9px 0 6px}.trv-photo .ls-sea{margin-bottom:6px}.trv-options{max-width:min(100%,48svh)}
}
@media(prefers-reduced-motion:reduce){
 .trv-page *{animation:none!important;transition:none!important}.trv-flash{display:none}
}
`;
const stl=document.createElement('style');stl.textContent=css;document.head.appendChild(stl);
})();

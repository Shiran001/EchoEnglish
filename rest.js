/* "מזמינים במסעדה" – restaurant ordering game for Echo English.
   Loaded on demand by index.html (loadRest); talks to the app through window.EchoAPI.
   20 levels x 5 words. Every level opens with word cards. Levels 1-5 and 18-20: the waiter says the words
   (recordings in audio/rest/) and the learner picks pictures / words. Levels 6-17: the kitchen – an order
   ticket in English, the learner puts the items on the counter, marks ✕ (without) / ×2 (extra), size,
   a little / a lot, hot / cold / grill, and rings the bell.
   Progress per learner in p.rest = {top, pass:{L:1}} (merged in index.html mergeP). Art: img/rest/<word>.webp */
(function(){
'use strict';
const A=window.EchoAPI;
const PTS=2,ORDER_PTS=5,LIVES=3,AV='1',IMV='5';
/* flags: m = main dish, a = side/extra (with / without / extra), s = sauce (also a little / a lot),
   Z = has sizes, T = hot / cold, G = can come from the grill, M = meat, D = dairy, P = plural, N = no article, J = taste word */
const RAW=[
 [1,'קבלת פנים','waiter|מלצר,guest|אורח,reservation|הזמנת מקום,bench|ספסל,welcome|ברוכים הבאים'],
 [2,'כלים על השולחן','plate|צלחת|m,glass|כוס|m,fork|מזלג|a,knife|סכין|a,spoon|כף|a'],
 [3,'עוד דברים לשולחן','napkin|מפית|a,bowl|קערה|m,mug|ספל|m,tray|מגש,straw|קש|a'],
 [4,'המטבח והתפריט','chef|שף,kitchen|מטבח,dish|מנה,starter|מנה ראשונה,dessert|קינוח'],
 [5,'מזמינים בדיוק','without|בלי,extra|תוספת,large|גדול,half|חצי,portion|גודל מנה'],
 [6,'רטבים','ketchup|קטשופ|sN,mustard|חרדל|sN,mayonnaise|מיונז|sN,pickle|מלפפון חמוץ|a,salsa|סלסה|sN'],
 [7,'ארוחה ים־תיכונית','soup|מרק|mZT,salad|סלט|mZ,hummus|חומוס|mZN,tahini|טחינה|sN,falafel|פלאפל|mN'],
 [8,'נשנושים','fries|צ׳יפס|mZP,toast|טוסט|mTN,sandwich|כריך|mT,tortilla|טורטייה|m,nachos|נאצ׳וס|mZP'],
 [9,'מנות בשר','schnitzel|שניצל|mM,meatballs|קציצות|mMPT,kebab|קבב|mMG,shawarma|שווארמה|mM,steak|סטייק|mMG'],
 [10,'מהגריל','burger|המבורגר|mMG,wings|כנפיים|mMPG,nuggets|נאגטס|mMP,grill|גריל,sauce|רוטב|sN'],
 [11,'דגים','salmon|סלמון|mGN,tuna|טונה|mGN,sushi|סושי|mN,ginger|ג׳ינג׳ר|aN,parsley|פטרוזיליה|aN'],
 [12,'פסטה ועוד','spaghetti|ספגטי|mNT,noodles|אטריות|mPTZ,ravioli|רביולי|mN,couscous|קוסקוס|mNZ,toothpick|קיסם|a'],
 [13,'ארוחת בוקר','omelette|חביתה|mT,pancakes|פנקייקים|mPDw,waffles|ופלים|mPw,cereal|דגני בוקר|mNDw,granola|גרנולה|mNDw'],
 [14,'תוספות מתוקות','syrup|סירופ|sNw,whipped cream|קצפת|sNDw,cinnamon|קינמון|sNw,vanilla|וניל|aNw,sprinkles|סוכריות צבעוניות|aPw'],
 [15,'קינוחים','brownie|בראוניז|mDw,cupcake|קאפקייק|mDw,cheesecake|עוגת גבינה|mDw,pudding|פודינג|mDTw,sorbet|סורבה|mZw'],
 [16,'שתייה','milkshake|מילקשייק|mDZw,ice|קרח|aN,latte|לאטה|mDZTw,espresso|אספרסו|mZTw,refill|מילוי נוסף|m'],
 [17,'טעמים','spicy|חריף|mJ,sweet|מתוק|mJ,sour|חמוץ|mJ,salty|מלוח|mJ,crispy|פריך|mJ'],
 [18,'אחרי האוכל','delicious|טעים מאוד,tasty|טעים,thirsty|צמא,full|שבע,enjoy|תיהנו'],
 [19,'משלמים','tip|טיפ,receipt|קבלה,cash|מזומן,change|עודף,cashier|קופאי'],
 [20,'נפרדים','takeaway|טייק אוויי,leftovers|שאריות,see you|נתראה,cheers|לחיים,excuse me|סליחה']
];
const LEVELS=RAW.map(([L,n,s])=>({L,n,w:s.split(',').map(x=>{const[en,he,f='']=x.split('|');return{en,he,f,L,id:en.replace(/ /g,'-')}})}));
const ALL=LEVELS.flatMap(l=>l.w);
const W=id=>ALL.find(w=>w.id===id)||{id,en:id,he:id,f:'m'};
const N=LEVELS.length;
const WAITER=L=>L<=5||L>=18;
const has=(w,c)=>w.f.includes(c);
const img=id=>`img/rest/${id}.webp?v=${IMV}`;
const save=()=>A.save();
const esc=A.esc;

/* ---------- progress ---------- */
function st(){const p=A.P();if(!p.rest)p.rest={top:1,pass:{}};return p.rest}
let G=null; /* the running level (kept in memory only) */

/* ---------- audio ---------- */
const sayW=(w,slow)=>{if(WAITER(w.L))A.sayClip(`audio/rest/${w.id}.mp3?v=${AV}`,w.en,slow);else A.say(w.en,slow)};

/* ---------- orders (kitchen levels 6-17) ---------- */
const UTENS=['plate','bowl','glass','mug','fork','spoon','knife','napkin','straw'];
const pool=L=>['fork','spoon','knife','napkin','straw'].concat(LEVELS.filter(l=>l.L>=6&&l.L<L&&l.L<=17).flatMap(l=>l.w.filter(w=>w.f&&w.id!=='grill').map(w=>w.id)));
const NEUT=['plate','bowl','glass','mug','fork','spoon','knife','napkin','straw','toothpick','ice','refill'];
const swt=id=>NEUT.includes(id)||has(W(id),'J')?0:has(W(id),'w')?1:-1;
const fits=ids=>{const v=ids.map(swt);return !(v.includes(1)&&v.includes(-1))};
const kosherOk=ids=>fits(ids)&&!(ids.some(i=>has(W(i),'M'))&&ids.some(i=>has(W(i),'D')));
const rnd=a=>a[Math.floor(Math.random()*a.length)];
/* which changes an item can take in this level */
function modsFor(id,L){
 const w=W(id),m=[];if(UTENS.includes(id)||id==='toothpick')return m;
 if(has(w,'s'))m.push('little','lot','extra','without');
 else if(has(w,'a'))m.push('extra','without');
 else{if(has(w,'Z'))m.push('small','large');if(has(w,'T'))m.push('hot','cold');if(has(w,'G')&&L>=10)m.push('grill')}
 return m;
}
function makeOrders(L){
 const lw=LEVELS[L-1].w.filter(w=>w.id!=='grill').map(w=>w.id),sh=A.shuffle(lw.slice());
 const groups=L===10?[[sh[0],sh[1]],[sh[2],sh[3]],[sh[0],sh[3]]]:[[sh[0],sh[1]],[sh[2],sh[3]],[sh[4],rnd(sh.slice(0,4))]];
 const pl=pool(L);
 return groups.map((g,k)=>{
  let ids=g.slice();
  const extra=A.shuffle(pl.filter(i=>!ids.includes(i)&&kosherOk(ids.concat(i))));
  if(k>0&&extra.length)ids.push(extra.shift());
  /* every order needs a main dish to put things on */
  if(!ids.some(i=>has(W(i),'m'))){const m=extra.find(i=>has(W(i),'m')&&!UTENS.includes(i)&&kosherOk(ids.concat(i)))||'plate';if(!ids.includes(m))ids.unshift(m)}
  const req=ids.map(id=>({id,x:0,sz:null,amt:null,tp:null}));
  /* order 1 has no changes, order 2 has one, order 3 has two; the grill level always uses the grill */
  let want=k,cand=A.shuffle(req.filter(r=>modsFor(r.id,L).length));
  if(L===10&&k>0){const g=cand.find(r=>modsFor(r.id,L).includes('grill'));if(g){g.tp='grill';want--;cand=cand.filter(r=>r!==g)}}
   cand.slice(0,Math.max(0,want)).forEach(r=>{
   const ms=modsFor(r.id,L).filter(m=>!(m==='without'&&req.filter(q=>q.x===1).length));const m=rnd(ms);
   if(m==='little')r.amt=1;else if(m==='lot')r.amt=2;else if(m==='extra')r.x=2;else if(m==='without')r.x=1;
   else if(m==='small')r.sz=0;else if(m==='large')r.sz=2;else r.tp=m;
  });
  const mt=orderText(req);return{req,text:plain(mt),html:tHtml(mt)};
 });
}
const MK=e=>'\u27e6'+e+'\u27e7';
const art=(w,adj)=>{const t=(adj?adj+' ':'')+w.en,m=(adj?adj+' ':'')+MK(w.en);if(has(w,'P')||has(w,'N'))return m;return(/^[aeiou]/i.test(t)?'an ':'a ')+m};
function phrase(r){
 const w=W(r.id);
 if(has(w,'J'))return 'something '+MK(w.en);
 if(r.amt===1)return 'a little '+MK(w.en);
 if(r.amt===2)return 'a lot of '+MK(w.en);
 if(r.x===2)return 'extra '+MK(w.en);
 const adj=[r.sz===0?'small':r.sz===2?'large':'',r.tp==='hot'||r.tp==='cold'?r.tp:''].filter(Boolean).join(' ');
 return art(w,adj)+(r.tp==='grill'?' from the grill':'');
}
const join=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];
function orderText(req){
 const mains=req.filter(r=>has(W(r.id),'m')&&r.x!==1),sides=req.filter(r=>!has(W(r.id),'m')&&r.x!==1),no=req.filter(r=>r.x===1);
 let t=join(mains.map(phrase));
 if(sides.length)t+=' with '+join(sides.map(phrase));
 if(no.length)t+=', without '+join(no.map(r=>MK(W(r.id).en)));
 t+=', please.';
 t=t.charAt(0).toUpperCase()+t.slice(1);
 if(t.charAt(0)==='\u27e6')t='\u27e6'+t.charAt(1).toUpperCase()+t.slice(2);
 return t;
}
/* lesson 2 of a kitchen level: single items with one change word (extra, without, a little, a lot of,
   small, large, hot, cold, from the grill), the change word highlighted, before full sentences */
const DRILL_N=6;
const MODHE={extra:'תוספת',without:'בלי',little:'קצת',lot:'הרבה',small:'קטן',large:'גדול',hot:'חם',cold:'קר',grill:'על הגריל'};
const MW=e=>'\u27ea'+e+'\u27eb';
function dPhrase(r){
 const w=W(r.id),n=MK(w.en),bare=has(w,'P')||has(w,'N'),a=x=>bare?'':(/^[aeiou]/i.test(x)?'an ':'a ');
 let t;
 if(r.m==='without')t=MW('without')+' '+n;
 else if(r.m==='extra')t=MW('extra')+' '+n;
 else if(r.m==='little')t=MW('a little')+' '+n;
 else if(r.m==='lot')t=MW('a lot of')+' '+n;
 else if(r.m==='grill')t=a(w.en)+n+' '+MW('from the grill');
 else t=a(r.m)+MW(r.m)+' '+n;
 t+=', please.';
 const i=t.charAt(0)==='\u27e6'||t.charAt(0)==='\u27ea'?1:0;return t.slice(0,i)+t.charAt(i).toUpperCase()+t.slice(i+1);
}
function makeDrill(L){
 const lw=LEVELS[L-1].w.filter(w=>w.id!=='grill').map(w=>w.id),pl=pool(L);
 const opts=[];lw.concat(pl).forEach((id,i)=>modsFor(id,L).forEach(m=>opts.push({id,m,own:i<lw.length})));
 const types=A.shuffle([...new Set(opts.map(o=>o.m))]);if(L===10&&types.includes('grill')){types.splice(types.indexOf('grill'),1);types.unshift('grill')}
 const out=[],used=new Set();let k=0,guard=0;
 while(out.length<DRILL_N&&guard++<200&&types.length){
  const m=types[k++%types.length],c=A.shuffle(opts.filter(o=>o.m===m&&!used.has(o.id)));
  const o=c.find(x=>x.own)||c[0];if(!o)continue;used.add(o.id);out.push(o);
 }
 return out.map(o=>{const r={id:o.id,x:0,sz:null,amt:null,tp:null,m:o.m};
  if(o.m==='without')r.x=1;else if(o.m==='extra')r.x=2;else if(o.m==='little')r.amt=1;else if(o.m==='lot')r.amt=2;
  else if(o.m==='small')r.sz=0;else if(o.m==='large')r.sz=2;else r.tp=o.m;
  const t=dPhrase(r);return{req:[r],text:plain(t),html:tHtml(t),m:o.m}});
}
/* plain text for the voice, and the ticket HTML with the items to add in bold */
const plain=t=>t.replace(/[\u27e6\u27e7\u27ea\u27eb]/g,'');
const tHtml=t=>esc(t).replace(/\u27e6([^\u27e7]*)\u27e7/g,'<b class="rst-iw">$1</b>').replace(/\u27ea([^\u27eb]*)\u27eb/g,'<b class="rst-mw">$1</b>');
/* the first thing that is wrong on the counter, in Hebrew, for the chef */
const nm=id=>{const w=W(id);return `<b>${esc(w.he)}</b> (<span class="en">${esc(w.en)}</span>)`};
function check(o,tray){
 for(const r of o.req)if(!tray.find(t=>t.id===r.id))return r.x===1?`גם כשמבקשים <b>בלי</b>, שמים את ${nm(r.id)} ומסמנים עליו ✕`:`חסר ${nm(r.id)}`;
 for(const t of tray)if(!o.req.find(r=>r.id===t.id))return `לא הזמינו ${nm(t.id)}`;
 for(const r of o.req){const t=tray.find(x=>x.id===r.id);
  if(r.x!==t.x)return r.x===1?`ביקשו ${nm(r.id)} <b>בלי</b>. הקישו עליו כדי לסמן ✕`:r.x===2?`ביקשו <b>תוספת</b> ${nm(r.id)}. הקישו עליו פעמיים כדי לסמן ×2`:t.x===1?`על ${nm(r.id)} לא ביקשו ✕`:`על ${nm(r.id)} לא ביקשו תוספת ×2`;
  if(r.sz!=null&&r.sz!==t.sz)return `ביקשו ${nm(r.id)} <b>${r.sz===2?'גדול (large)':'קטן (small)'}</b>`;
  if(r.amt!=null&&r.amt!==t.amt)return `ביקשו <b>${r.amt===2?'הרבה (a lot of)':'קצת (a little)'}</b> ${nm(r.id)}`;
  if(r.tp&&r.tp!==t.tp)return r.tp==='grill'?`את ${nm(r.id)} צריך להכין <b>על הגריל</b>`:`ביקשו ${nm(r.id)} <b>${r.tp==='hot'?'חם (hot): שימו על הכיריים':'קר (cold): שימו בתיבת הקרח'}</b>`;
 }
 return '';
}

/* ---------- running a level ---------- */
function start(L,skip){
 const lv=LEVELS[L-1];
 G={gid:Date.now().toString(36),L,stage:skip?'play':'cards',ci:0,flip:false,cards:A.shuffle(lv.w.slice()),lives:LIVES,pts:0,bad:null,msg:''};
 if(WAITER(L)){const ws=A.shuffle(lv.w.slice());G.rounds=ws.map(w=>({k:'pic',id:w.id})).concat(A.shuffle(ws.slice()).map(w=>({k:'word',id:w.id})));G.ri=0;G.rounds.forEach(r=>r.opts=opts(L,r.id))}
 else{G.orders=makeOrders(L);G.oi=0;G.drill=makeDrill(L);G.di=0;G.tray=[];if(skip&&G.drill.length)G.stage='drill';G.pan=pantry(G.stage==='play'?G.orders[0]:G.drill[0]||G.orders[0],L);if(!G.drill.length&&G.stage==='drill')G.stage='play'}
 A.V.screen='restp';A.render(true);enter();
}
function opts(L,id){
 const same=LEVELS[L-1].w.map(w=>w.id).filter(i=>i!==id),other=LEVELS.filter(l=>WAITER(l.L)&&l.L!==L&&l.L<=Math.max(L,5)).flatMap(l=>l.w.map(w=>w.id));
 return A.shuffle([id].concat(A.shuffle(same).slice(0,2),A.shuffle(other).slice(0,1)));
}
function pantry(o,L){
 const ids=o.req.map(r=>r.id),pl=pool(L).concat(LEVELS[L-1].w.filter(w=>w.id!=='grill').map(w=>w.id));
 const more=A.shuffle([...new Set(pl)].filter(i=>!ids.includes(i))).slice(0,Math.max(2,7-ids.length));
 return A.shuffle(ids.concat(more));
}
const KST=()=>G.orders&&(G.stage==='drill'||G.stage==='play');
const cur=()=>G.stage==='drill'?G.drill[G.di]:G.orders[G.oi];
function afterCards(){G.stage=G.orders&&G.drill.length?'drill':'play';if(G.orders){G.tray=[];G.pan=pantry(cur(),G.L)}}
function enter(){
 if(!G)return;
 if(G.stage==='cards'&&!G.flip)setTimeout(()=>{if(G&&G.stage==='cards')sayW(G.cards[G.ci])},250);
 else if(G.stage==='play'&&G.rounds){const r=G.rounds[G.ri];if(r&&r.k==='pic')setTimeout(()=>{if(G&&G.rounds[G.ri]===r)sayW(W(r.id))},350)}
 else if(KST()){const o=cur();setTimeout(()=>{if(G&&KST()&&cur()===o)A.say(o.text)},450)}
}
function gain(n){const p=A.P();p.xp+=n;if(p.todayDate!==A.day()){p.todayDate=A.day();p.todayXp=0}p.todayXp=(p.todayXp||0)+n;G.pts+=n}
function finish(ok){
 const p=A.P(),s=st();G.stage=ok?'done':'fail';
 if(ok){const was=s.top;s.pass[G.L]=1;if(s.top===G.L&&s.top<N)s.top++;G.unl=s.top>was}
 if(G.pts)A.bumpStreak(p);
 save();A.render(true);
 if(ok)setTimeout(()=>{try{const e=document.querySelector('.rst-done');if(e){const[x,y]=A.mid(e);A.burst(x,y,30,1)}}catch(e){}},200);
}
function fx(sel,cls){try{const b=document.querySelector(sel);if(b){b.classList.remove(cls);void b.offsetWidth;b.classList.add(cls)}}catch(e){}}
function pop(sel,t){try{const b=document.querySelector(sel);if(b){const[x,y]=A.mid(b);A.floatTxt(x,y-30,t);A.burst(x,y,14,.6)}}catch(e){}}

/* ---------- practice (15 words from the levels passed, no clock, no progress bar) and the menu ---------- */
const PRAC_N=15,PRAC_MIN=3;
const learned=()=>{const s=st();return LEVELS.filter(l=>s.pass[l.L]).flatMap(l=>l.w)};
const passedN=()=>Object.keys(st().pass).length;
function startPrac(){
 const ws=learned();if(passedN()<PRAC_MIN||ws.length<4)return;
 const pick=A.shuffle(ws.slice());while(pick.length<PRAC_N)pick.push(...A.shuffle(ws.slice()));
 const qs=pick.slice(0,PRAC_N).map(w=>{const d=rnd(['en2he','he2en','pic']);return{w,d,o:A.shuffle([w].concat(A.shuffle(ws.filter(x=>x.id!==w.id)).slice(0,3)))}});
 G={mode:'prac',qs,qi:0,ok:0,pts:0,mark:null,stage:'play'};A.V.screen='restp';A.render(true);pracEnter();
}
function pracEnter(){if(G&&G.mode==='prac'&&G.stage==='play'){const q=G.qs[G.qi];if(q.d!=='he2en')setTimeout(()=>{if(G&&G.qs&&G.qs[G.qi]===q)sayW(q.w)},300)}}
function pracAns(v){
 const q=G.qs[G.qi];if(G.mark)return;
 const good=v===q.w.id;G.mark={good:q.w.id,bad:good?null:v};
 if(good){A.beep(true);G.ok++;gain(1)}else{A.beep(false);sayW(q.w)}
 A.render();if(good)pop(`[data-a="rs:pans"][data-v="${v}"]`,'+1');
 setTimeout(()=>{if(!G||G.mode!=='prac')return;G.mark=null;G.qi++;if(G.qi>=G.qs.length){G.stage='done';if(G.pts)A.bumpStreak(A.P());save();A.render(true)}else{A.render(true);pracEnter()}},good?850:1700);
}

/* ---------- actions (data-a="rs:…") ---------- */
function act(a,v){
 if(a==='open'){A.V.screen='rest';A.render(true);return}
 if(a==='lvl'){const L=+v;if(L>st().top)return;start(L);return}
 if(a==='prac'){startPrac();return}
 if(a==='menu'){G={mode:'menu'};A.V.screen='restp';A.render(true);return}
 if(a==='say'){const w=W(v);if(w)sayW(w);return}
 if(!G)return;
 if(a==='pans'&&G.mode==='prac'){pracAns(v);return}
 if(a==='spk'){sayW(W(v));return}
 if(a==='slow'){sayW(W(v),true);return}
 if(a==='flip'&&G.stage==='cards'){G.flip=!G.flip;const f=document.querySelector('.rst-card .flip');if(f)f.classList.toggle('on',G.flip);const fb=document.querySelector('.rst-foot .btn');if(fb&&G.flip){fb.textContent=G.ci<4?'לקלף הבא':(WAITER(G.L)?'למשחק!':'למטבח!');fb.dataset.a='rs:next'}return}
 if(a==='next'&&G.stage==='cards'){if(G.ci<4){G.ci++;G.flip=false}else afterCards();A.render(true);enter();return}
 if(a==='skip'&&G.stage==='cards'){afterCards();A.render(true);enter();return}
 if(a==='again'){start(G.L,true);return}
 if(a==='cards'){start(G.L);return}
 if(a==='order'){if(KST())A.say(cur().text);return}
 if(a==='slowo'){if(KST())A.say(cur().text,true);return}
 /* waiter rounds */
 if(a==='pick'&&G.stage==='play'&&G.rounds){
  const r=G.rounds[G.ri];if(!r||G.lock)return;
  if(r.k==='word')sayW(W(v));
  if(v===r.id){
   A.beep(true);gain(PTS);G.ok=v;G.lock=true;A.render();pop(`[data-a="rs:pick"][data-v="${v}"]`,'+'+PTS);
   setTimeout(()=>{if(!G)return;G.ok=null;G.bad=null;G.lock=false;G.ri++;if(G.ri>=G.rounds.length)finish(true);else{A.render();enter()}},r.k==='word'?1100:800);
  }else{
   A.beep(false);G.lives--;G.bad=v;
   if(G.lives<=0){finish(false);return}
   A.render();fx(`[data-a="rs:pick"][data-v="${v}"]`,'no');
  }
  return;
 }
 /* kitchen */
 if(!KST()||G.lock)return;
 if(a==='add'){
  const i=G.tray.findIndex(t=>t.id===v);
  if(i>=0)G.tray.splice(i,1);else{G.tray.push({id:v,x:0,sz:1,amt:0,tp:''});A.say(W(v).en)}
  G.msg='';A.render();if(i<0)fx(`.rst-tray [data-v="${v}"]`,'in');return;
 }
 const t=G.tray.find(x=>x.id===v);
 if(a==='mark'&&t){t.x=(t.x+1)%3;G.msg='';A.render();fx(`.rst-tray [data-v="${v}"]`,'in');return}
 if(a==='bell'){
  const o=cur(),err=check(o,G.tray),dr=G.stage==='drill',pts=dr?PTS:ORDER_PTS;
  if(!err){
   A.beep(true);gain(pts);G.lock=true;G.served=true;G.msg='';A.render();pop('.rst-bell','+'+pts);
   setTimeout(()=>{if(!G)return;G.served=false;G.lock=false;
    if(dr){G.di++;if(G.di>=G.drill.length){G.stage='play';G.lives=LIVES;G.intro=true}}else{G.oi++;if(G.oi>=G.orders.length){finish(true);return}}
    G.tray=[];G.pan=pantry(cur(),G.L);A.render(true);enter()},dr?1300:1900);
  }else{
   A.beep(false);G.lives--;G.msg=err;
   if(G.lives<=0){finish(false);return}
   A.render();fx('.rst-chef','in');
  }
  return;
 }
}
function act2(a,v,b){
 /* controls that carry two values: "id:value" */
 if(G&&KST()&&!G.lock&&['size','amt','temp'].includes(a)){
  const[id,val]=String(v).split(':'),t=G.tray.find(x=>x.id===id);if(!t)return;
  if(a==='size')t.sz=+val;
  if(a==='amt')t.amt=t.amt===+val?0:+val;
  if(a==='temp')t.tp=t.tp===val?'':val;
  G.msg='';A.render();return;
 }
 act(a,v,b);
}

/* ---------- views ---------- */
const lockI=()=>A.shopArt(105),doneI=()=>A.shopArt(104);
function vLevels(){
 const s=st();
 const lv=LEVELS.map(l=>{const ok=s.pass[l.L],lock=l.L>s.top;return `<button class="shlv${lock?' lock':''}${ok?' done':''}" data-a="rs:lvl" data-v="${l.L}" ${lock?'disabled':''} aria-label="שלב ${l.L}"><b>${lock?lockI():ok?doneI():l.L}</b><small>${l.n}</small></button>`}).join('');
 return A.subHead('מזמינים במסעדה','games')+`<div class="wrap"><div class="gmc"><div class="gmh"><img class="rst-gart" src="img/rest/waiter-h.webp" alt=""><div><b>מזמינים במסעדה</b><small>לומדים 5 מילים בכרטיסים. בשלבי האולם המלצר אומר את המילים, ובשלבי המטבח מכינים הזמנות באנגלית.</small></div></div><div class="shlvs">${lv}</div><div class="rst-more"><button class="rst-mb" data-a="rs:prac" ${passedN()<PRAC_MIN?'disabled':''}><img src="${img('spoon')}" alt=""><b>תרגול</b><small>${passedN()<PRAC_MIN?`נפתח אחרי ${PRAC_MIN} שלבים (${passedN()}/${PRAC_MIN})`:`${PRAC_N} מילים ממה שלמדת`}</small></button><button class="rst-mb" data-a="rs:menu"><img src="${img('receipt')}" alt=""><b>תפריט</b><small>${learned().length}/100 מילים</small></button></div><small class="note">משלימים שלב כדי לפתוח את הבא. בכל שלב יש ${LIVES} ניסיונות.</small></div></div>`;
}
const lives=()=>`<span class="rst-lives" aria-label="נשארו ${G.lives} ניסיונות">${Array.from({length:LIVES},(_,i)=>`<span class="${i<G.lives?'':'lost'}">${A.shopArt(103)}</span>`).join('')}</span>`;
function vCards(){
 const w=G.cards[G.ci],wt=WAITER(G.L);
 return `<div class="wrap rst-w"><h3 class="shh">מילה חדשה · ${G.ci+1}/5</h3>
 ${wt?`<div class="rst-wt"><img src="img/rest/waiter.webp" alt="המלצר"><div class="rst-bub en">${G.ci===0&&G.L===1?'Welcome!':esc(w.en)}</div></div>`:''}
 <div class="rst-card"><div class="flip${G.flip?' on':''}" data-a="rs:flip" role="button" tabindex="0" aria-label="הפכו את הכרטיס"><div class="face front"><div class="big en">${esc(w.en)}</div><div class="row2"><button class="spk" data-a="rs:spk" data-v="${w.id}" aria-label="השמעה">${A.IC.spk}</button><button class="slow" data-a="rs:slow" data-v="${w.id}">לאט</button></div><div class="hint">הקישו על הכרטיס כדי לראות את התמונה</div></div><div class="face back"><img class="rst-cimg" src="${img(w.id)}" alt=""><div class="big en" style="font-size:32px">${esc(w.en)}</div><div class="pron">${esc(w.he)}</div></div></div></div>
 <div class="shfoot rst-foot">${G.flip?`<button class="btn sun" data-a="rs:next">${G.ci<4?'לקלף הבא':(wt?'למשחק!':'למטבח!')}</button>`:`<button class="btn sun" data-a="rs:flip">הפכו את הכרטיס</button>`}<button class="lnk" data-a="rs:skip">כבר מכיר/ה את המילים · ישר ${wt?'למשחק':'למטבח'}</button></div></div>`;
}
function vRound(){
 const r=G.rounds[G.ri],w=W(r.id);
 const o=r.opts.map(id=>{const x=W(id),cls=`${G.ok===id?' ok':''}${G.bad===id?' bad':''}`;
  return r.k==='pic'?`<button class="rst-op rst-pic${cls}" data-a="rs:pick" data-v="${id}" aria-label="תמונה"><img src="${img(id)}" alt=""></button>`:`<button class="rst-op rst-wd en${cls}" data-a="rs:pick" data-v="${id}">${esc(x.en)}</button>`}).join('');
 return `<div class="wrap rst-w"><div class="rst-hd"><b>${r.k==='pic'?'המלצר אומר מילה. מה הוא אמר?':'מה המילה באנגלית?'}</b>${lives()}</div>
 <div class="rst-wt sm"><img src="img/rest/waiter.webp" alt="המלצר">${r.k==='pic'?`<button class="rst-bub rst-rep" data-a="rs:spk" data-v="${w.id}" aria-label="להשמיע שוב">${A.IC.spk}</button>`:`<div class="rst-bub"><img class="rst-qimg" src="${img(w.id)}" alt=""></div>`}</div>
 <div class="rst-ops ${r.k}">${o}</div></div>`;
}
const SZL=['קטן','רגיל','גדול'];
function card(t){
 const w=W(t.id),c=[];
 if(has(w,'Z'))c.push(`<div class="rst-sz" role="group" aria-label="גודל">${[0,1,2].map(s=>`<button class="${t.sz===s?'on':''}" data-a="rs:size" data-v="${t.id}:${s}" aria-label="${SZL[s]}"><i style="--s:${.55+s*.25}"></i></button>`).join('')}</div>`);
 if(has(w,'s'))c.push(`<div class="rst-amt" role="group" aria-label="כמות"><button class="${t.amt===1?'on':''}" data-a="rs:amt" data-v="${t.id}:1">קצת</button><button class="${t.amt===2?'on':''}" data-a="rs:amt" data-v="${t.id}:2">הרבה</button><span class="rst-fill" style="--f:${[0,.35,1][t.amt]}"></span></div>`);
 const tps=[];if(has(w,'T'))tps.push('hot','cold');if(has(w,'G')&&G.L>=10)tps.push('grill');
 if(tps.length)c.push(`<div class="rst-tp">${tps.map(x=>`<button class="${t.tp===x?'on':''}" data-a="rs:temp" data-v="${t.id}:${x}" aria-label="${x==='hot'?'לחמם על הכיריים':x==='cold'?'לקרר בתיבת הקרח':'לצלות על הגריל'}"><img src="${img(x==='hot'?'stove':x==='cold'?'icebox':'grill')}" alt=""><span>${x==='hot'?'חם':x==='cold'?'קר':'גריל'}</span></button>`).join('')}</div>`);
 return `<div class="rst-it${t.tp?' tp-'+t.tp:''}"><button class="rst-ib" data-a="rs:mark" data-v="${t.id}" aria-label="${esc(w.he)}: הקישו לסמן בלי או תוספת"><img src="${img(t.id)}" alt="" style="transform:scale(${[.72,.88,1.04][t.sz]})">${t.x===1?'<span class="rst-x">✕</span>':t.x===2?'<span class="rst-2">×2</span>':''}</button><span class="rst-nm en">${esc(w.en)}</span>${c.join('')}</div>`;
}
function vKitchen(){
 const o=cur(),dr=G.stage==='drill';
 const pan=G.pan.map(id=>{const on=G.tray.some(t=>t.id===id);return `<button class="rst-pi${on?' on':''}" data-a="rs:add" data-v="${id}" aria-label="${esc(W(id).he)}"><img src="${img(id)}" alt="">${on?'<span class="rst-ok">✓</span>':''}</button>`}).join('');
 return `<div class="wrap rst-w rst-k"><div class="rst-steps" aria-label="שיעור ${dr?2:3} מתוך 3"><span class="done">1 · כרטיסיות</span><span class="${dr?'on':'done'}">2 · מילות הזמנה</span><span class="${dr?'':'on'}">3 · משפטים</span></div>
 <div class="rst-hd"><b>${dr?`מילת הזמנה ${G.di+1} מתוך ${G.drill.length}`:`הזמנה ${G.oi+1} מתוך ${G.orders.length}`}</b>${lives()}</div>
 <div class="rst-ticket${dr?' sm':''}"><span class="rst-pin"></span><small>${dr?'KITCHEN NOTE':'ORDER #'+(G.oi+1)}</small><p class="en">${o.html}</p>${dr?`<div class="rst-mh2"><b class="en">${esc(o.m==='little'?'a little':o.m==='lot'?'a lot of':o.m==='grill'?'from the grill':o.m)}</b> = ${MODHE[o.m]}</div>`:''}<div class="row2"><button class="spk" data-a="rs:order" aria-label="המלצר מקריא">${A.IC.spk}</button><button class="slow" data-a="rs:slowo">לאט</button></div></div>
 <div class="rst-counter${G.served?' go':''}"><div class="rst-tray">${G.tray.length?G.tray.map(card).join(''):'<p class="rst-empty">הקישו על מה שהוזמן מהמדף למטה</p>'}</div>${G.served?'<img class="rst-serve" src="img/rest/waiter.webp" alt="">':''}</div>
 ${G.msg?`<div class="rst-chef" role="status"><img src="${img('chef')}" alt="השף"><p>${G.msg}</p></div>`:`<p class="rst-tip">${dr&&G.intro!==false&&G.di===0?'שיעור 2: מתרגלים את מילות ההזמנה, כל פעם פריט אחד. ':''}${!dr&&G.intro&&G.oi===0?'שיעור 3: עכשיו הזמנות שלמות! ':''}הקשה על פריט על הדלפק: <b>✕</b> = בלי, הקשה נוספת: <b>×2</b> = תוספת.</p>`}
 <div class="rst-shelf">${pan}</div>
 <button class="rst-bell" data-a="rs:bell" aria-label="לצלצל בפעמון ולשלוח את ההזמנה" ${G.tray.length?'':'disabled'}><img src="${img('bell')}" alt=""><span>שולחים!</span></button></div>`;
}
function vEnd(){
 const s=st(),ok=G.stage==='done',L=G.L;
 return `<div class="wrap" style="text-align:center"><div class="rcpt rst-done"><div class="rch"><img class="rst-gart sm" src="img/rest/waiter-h.webp" alt=""> <span class="en" dir="ltr">${ok?'Thank you!':'Oops!'}</span></div><small class="rcd">שלב ${L} · ${LEVELS[L-1].n}</small>
 <p>${ok?(G.orders?'כל ההזמנות יצאו מהמטבח!':'ענית נכון על כל המילים!'):'נגמרו הניסיונות.'}</p><div class="rct"><span>נקודות</span><b>${G.pts}</b></div></div>
 ${ok&&G.unl&&L<N?`<p class="note" style="font-weight:700">שלב ${L+1} נפתח!</p>`:''}
 ${ok&&s.top>L&&L<N?`<button class="btn sun" data-a="rs:lvl" data-v="${L+1}">לשלב ${L+1} ←</button><button class="btn ghost" data-a="rs:again">לשחק שוב בשלב ${L}</button>`:`<button class="btn sun" data-a="rs:again">${ok?'לשחק שוב':'לנסות שוב'}</button>`}
 <button class="btn ghost" data-a="rs:cards">לחזור לכרטיסים</button><button class="btn ghost" data-a="go" data-v="rest">לכל השלבים</button></div>`;
}
function vPrac(){
 if(G.stage==='done')return `<div class="wrap" style="text-align:center"><div class="rcpt rst-done"><div class="rch"><img class="rst-gart sm" src="img/rest/waiter-h.webp" alt=""> <span class="en" dir="ltr">Well done!</span></div><small class="rcd">תרגול</small><p>${G.ok} תשובות נכונות מתוך ${G.qs.length}</p><div class="rct"><span>נקודות</span><b>${G.pts}</b></div></div><button class="btn sun" data-a="rs:prac">עוד תרגול</button><button class="btn ghost" data-a="rs:menu">לתפריט</button><button class="btn ghost" data-a="go" data-v="rest">לכל השלבים</button></div>`;
 const q=G.qs[G.qi],m=G.mark,cls=id=>`${m&&m.good===id?' ok':''}${m&&m.bad===id?' bad':''}`;
 const prompt=q.d==='en2he'?`<img class="rst-qimg" src="${img(q.w.id)}" alt=""><div class="rst-pw en">${esc(q.w.en)}</div><button class="spk" data-a="rs:spk" data-v="${q.w.id}" aria-label="השמעה">${A.IC.spk}</button>`
  :q.d==='he2en'?`<img class="rst-qimg" src="${img(q.w.id)}" alt=""><div class="rst-pw">${esc(q.w.he)}</div>`
  :`<button class="rst-bub rst-rep" data-a="rs:spk" data-v="${q.w.id}" aria-label="להשמיע שוב">${A.IC.spk}</button>`;
 const ops=q.o.map(o=>q.d==='pic'?`<button class="rst-op rst-pic${cls(o.id)}" data-a="rs:pans" data-v="${o.id}" ${m?'disabled':''} aria-label="תמונה"><img src="${img(o.id)}" alt=""></button>`
  :`<button class="rst-op rst-wd${q.d==='he2en'?' en':' rst-he'}${cls(o.id)}" data-a="rs:pans" data-v="${o.id}" ${m?'disabled':''}>${esc(q.d==='he2en'?o.en:o.he)}</button>`).join('');
 return `<div class="wrap rst-w"><div class="rst-hd"><b>${q.d==='en2he'?'מה זה בעברית?':q.d==='he2en'?'איך אומרים באנגלית?':'מה שמעת?'}</b><span class="rst-sc">✓ ${G.ok}</span></div><div class="rst-pq">${prompt}</div><div class="rst-ops ${q.d==='pic'?'pic':'word'}">${ops}</div></div>`;
}
function vMenu(){
 const s=st(),n=learned().length;
 const secs=LEVELS.map(l=>{const ok=s.pass[l.L];
  const rows=l.w.map(w=>ok?`<button class="rst-mi" data-a="rs:say" data-v="${w.id}"><img src="${img(w.id)}" alt=""><span class="en">${esc(w.en)}</span><i></i><span>${esc(w.he)}</span></button>`:`<div class="rst-mi lock" aria-hidden="true"><span class="rst-cl">?</span><span class="en">· · ·</span><i></i><span></span></div>`).join('');
  return `<section class="rst-ms${ok?'':' lock'}"><h4><span>${l.L}</span>${esc(l.n)}</h4>${rows}${ok?'':`<small>נפתח אחרי שלב ${l.L}</small>`}</section>`}).join('');
 return A.subHead('התפריט','rest')+`<div class="wrap rst-w rst-k"><div class="rst-menu"><div class="rst-mh"><small>Echo's Restaurant</small><b class="en">MENU</b><span>${n}/100 מילים · נוגעים במנה כדי לשמוע</span></div>${secs}</div></div>`;
}
function view(){
 if(A.V.screen==='rest'||!G)return vLevels();
 if(G.mode==='menu')return vMenu();
 if(G.mode==='prac')return A.subHead('מסעדה · תרגול','rest')+vPrac();
 const head=A.subHead(`מסעדה · שלב ${G.L}`,'rest');
 if(G.stage==='cards')return head+vCards();
 if(G.stage==='done'||G.stage==='fail')return head+vEnd();
 return head+(G.rounds?vRound():vKitchen());
}

/* ---------- styles (all classes start with rst-) ---------- */
const css=`
.rst-gart{width:clamp(60px,18vw,88px);height:auto;border-radius:50%;flex:none;filter:drop-shadow(0 3px 3px #46210440)}
.rst-gart.sm{width:34px;vertical-align:middle}
.rst-wt{display:flex;align-items:flex-end;justify-content:center;gap:8px;margin:4px 0 8px}
.rst-wt>img{height:150px;width:auto;filter:drop-shadow(0 4px 4px #0003)}
.rst-wt.sm>img{height:120px}
.rst-bub{position:relative;background:#fffaf0;color:#3b2a14;border:2px solid #c9a46a;border-radius:16px;padding:10px 14px;font-weight:800;font-size:20px;margin-bottom:60px;box-shadow:0 3px 8px #0002}
.rst-bub::before{content:"";position:absolute;right:-9px;bottom:14px;border:8px solid transparent;border-left-color:#c9a46a;border-right:0}
.rst-rep{cursor:pointer;display:flex;align-items:center;gap:6px;font-family:inherit}
.rst-rep{padding:10px 16px}.rst-rep svg{width:30px;height:30px}
.rst-qimg{width:120px;height:120px;object-fit:contain;display:block}
.rst-card .flip{height:330px}
.rst-cimg{width:150px;height:150px;object-fit:contain;background:#fffaf0;border-radius:20px;padding:10px;box-shadow:inset 0 0 0 2px #e4d3b0}
.rst-hd{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0}
.rst-lives{display:flex;gap:2px;font-size:22px}.rst-lives .lost{opacity:.25;filter:grayscale(1)}
.rst-ops{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:6px}
.rst-op{border:2px solid #c9a46a;background:#fffaf0;border-radius:16px;cursor:pointer;font-family:inherit;transition:transform .15s}
.rst-op:active{transform:scale(.97)}
.rst-pic{aspect-ratio:1;padding:10px}.rst-pic img{width:100%;height:100%;object-fit:contain}
.rst-wd{padding:16px 6px;font-size:22px;font-weight:800;color:#3b2a14}
.rst-op.ok{border-color:#3d9a4a;box-shadow:0 0 0 4px #3d9a4a55}
.rst-op.bad{border-color:#c0392b;box-shadow:0 0 0 4px #c0392b44;opacity:.75}
.rst-op.no{animation:rstShake .4s}
@keyframes rstShake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
.wrap.rst-k{background:url(img/rest/kitchen-bg.webp) center top/cover!important;border:0!important;border-radius:18px;padding-bottom:18px}
.rst-k .rst-hd b{background:#fffaf0e6;border-radius:10px;padding:2px 10px;color:#3b2a14}
.rst-ticket{position:relative;background:#fffdf6;color:#2b2112;margin:14px auto 10px;max-width:330px;padding:16px 16px 10px;border-radius:4px;box-shadow:0 6px 14px #0003;transform:rotate(-1.2deg);text-align:center;background-image:repeating-linear-gradient(#fffdf6 0 27px,#e8dcc4 27px 28px)}
.rst-ticket small{font-weight:800;letter-spacing:2px;color:#a3753a}
.rst-ticket p{font-size:20px;font-weight:700;line-height:28px;margin:6px 0;direction:ltr}
.rst-ticket .row2{justify-content:center}
.rst-mw{color:#1f5fa8;font-weight:900;background:linear-gradient(transparent 62%,#bfe0ff 62%);padding:0 2px;border-radius:2px}
.rst-ticket.sm p{font-size:24px}
.rst-mh2{display:inline-block;margin:2px 0 4px;background:#eaf4ff;border:1px solid #9cc6f0;border-radius:10px;padding:2px 10px;font-size:15px;color:#1f3f63}.rst-mh2 b{color:#1f5fa8}
.rst-steps{display:flex;gap:4px;justify-content:center;margin:2px 0 4px}.rst-steps span{font-size:12px;font-weight:800;background:#fffaf0cc;color:#8a6a3f;border-radius:10px;padding:2px 8px;border:1px solid #e4d3b0}.rst-steps .on{background:#ffe9a8;color:#3b2a14;border-color:#c58a1e}.rst-steps .done{opacity:.7}
.rst-iw{color:#b8401f;font-weight:900;background:linear-gradient(transparent 62%,#ffd98a 62%);padding:0 2px;border-radius:2px}
.rst-pin{position:absolute;top:-10px;left:50%;width:18px;height:18px;margin-left:-9px;border-radius:50%;background:radial-gradient(circle at 35% 35%,#e8b04a,#8a5a14);box-shadow:0 2px 3px #0005}
.rst-counter{position:relative;min-height:150px;background:linear-gradient(#b98a52,#9b6d3a);border-radius:14px;padding:10px 6px;box-shadow:inset 0 3px 0 #d9ad73,0 5px 10px #0003;overflow:hidden}
.rst-tray{display:flex;flex-wrap:wrap;justify-content:center;gap:8px}
.rst-empty{color:#fff6e6;font-weight:700;text-align:center;margin:44px 8px}
.rst-it{display:flex;flex-direction:column;align-items:center;gap:4px;min-width:104px;background:#fffaf0;border-radius:14px;padding:6px 4px 7px;box-shadow:0 3px 6px #0003}
.rst-it.in,.rst-ib.in{animation:rstIn .3s}
@keyframes rstIn{0%{transform:scale(.8)}70%{transform:scale(1.06)}100%{transform:none}}
.rst-ib{position:relative;width:84px;height:84px;border:0;background:none;padding:0;cursor:pointer}
.rst-ib img{width:100%;height:100%;object-fit:contain;transition:transform .2s}
.rst-x{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#d0302a;font-size:76px;font-weight:900;line-height:1;text-shadow:0 0 4px #fff,0 0 2px #fff}
.rst-2{direction:ltr;position:absolute;top:-4px;left:-4px;background:linear-gradient(#f4c64e,#c58a1e);color:#3b2a14;border-radius:12px;padding:1px 7px;font-weight:900;font-size:17px;box-shadow:0 2px 3px #0004}
.rst-nm{font-weight:800;font-size:14px;color:#3b2a14}
.rst-sz{display:flex;gap:3px}
.rst-sz button{width:28px;height:28px;border-radius:8px;border:2px solid #d9c49c;background:#fff;display:flex;align-items:center;justify-content:center;cursor:pointer;padding:2px}
.rst-tp button{width:46px;height:58px;border-radius:10px;border:2px solid #d9c49c;background:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;cursor:pointer;padding:3px 2px;font-family:inherit}
.rst-tp button span{font-size:11px;font-weight:800;color:#3b2a14;line-height:1}
.rst-sz i{display:block;width:calc(20px*var(--s));height:calc(20px*var(--s));border-radius:50%;background:#a3753a}
.rst-sz .on,.rst-tp .on,.rst-amt .on{border-color:#c58a1e;background:#ffe9a8;box-shadow:0 0 0 2px #f1c24a88}
.rst-tp{display:flex;gap:4px;justify-content:center}.rst-tp img{width:36px;height:36px;object-fit:contain}
.rst-amt{position:relative;display:flex;gap:3px}
.rst-amt button{font-family:inherit;font-size:12px;font-weight:800;border:2px solid #d9c49c;background:#fff;border-radius:8px;padding:2px 6px;color:#3b2a14;cursor:pointer}
.rst-fill{position:absolute;left:4px;right:4px;bottom:-5px;height:3px;border-radius:2px;background:linear-gradient(90deg,#c0392b calc(var(--f)*100%),#0000 0)}
.rst-it.tp-hot .rst-ib::after{content:"♨";position:absolute;top:-10px;right:-2px;font-size:26px;color:#e07a28;animation:rstSteam 1.6s infinite}
.rst-it.tp-cold .rst-ib::after{content:"❄";position:absolute;top:-8px;right:0;font-size:22px;color:#4aa3d8}
.rst-it.tp-grill .rst-ib::after{content:"";position:absolute;inset:18% 12%;background:repeating-linear-gradient(-35deg,#0000 0 12px,#3a1f0d88 12px 15px);border-radius:10px;pointer-events:none}
@keyframes rstSteam{0%{transform:translateY(4px);opacity:.3}50%{opacity:1}100%{transform:translateY(-6px);opacity:0}}
.rst-serve{position:absolute;bottom:0;left:-40%;height:140px;animation:rstServe 1.8s ease-in-out forwards}
.rst-counter.go .rst-tray{animation:rstAway 1.8s ease-in forwards}
@keyframes rstServe{0%{left:-40%}35%{left:4%}100%{left:4%}}
@keyframes rstAway{0%,40%{transform:none;opacity:1}100%{transform:translateX(-120%);opacity:0}}
.rst-tip{background:#fffaf0e6;color:#3b2a14;border-radius:10px;padding:6px 10px;font-size:14px;text-align:center;margin:8px 0}
.rst-chef{display:flex;align-items:center;gap:8px;background:#fffaf0;color:#3b2a14;border:2px solid #c0392b;border-radius:14px;padding:6px 10px;margin:8px 0}
.rst-chef img{width:52px;height:52px;object-fit:contain;flex:none}.rst-chef p{margin:0;font-size:15px}
.rst-chef.in{animation:rstShake .4s}
.rst-shelf{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;background:#fffaf0d9;border-radius:14px;padding:8px;margin-top:6px}
.rst-pi{position:relative;aspect-ratio:1;border:2px solid #e4d3b0;background:#fff;border-radius:12px;padding:6px;cursor:pointer}
.rst-pi img{width:100%;height:100%;object-fit:contain}
.rst-pi.on{border-color:#3d9a4a;opacity:.55}
.rst-ok{position:absolute;top:2px;left:4px;color:#3d9a4a;font-weight:900}
.rst-bell{display:flex;align-items:center;justify-content:center;gap:10px;margin:12px auto 0;border:0;background:#fffaf0;border-radius:40px;padding:6px 22px 6px 14px;box-shadow:0 4px 10px #0003;cursor:pointer;font-family:inherit;font-weight:900;font-size:20px;color:#3b2a14}
.rst-bell img{width:58px;height:58px;object-fit:contain}
.rst-bell:not(:disabled):active img{animation:rstRing .4s}
.rst-bell:disabled{opacity:.5}
@keyframes rstRing{25%{transform:rotate(-14deg)}75%{transform:rotate(14deg)}}
.rst-more{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0 6px}
.rst-mb{display:flex;flex-direction:column;align-items:center;gap:2px;background:#fffaf0;border:2px solid #c9a46a;border-radius:16px;padding:10px 6px;cursor:pointer;font-family:inherit;color:#3b2a14;box-shadow:0 3px 8px #0002}
.rst-mb img{width:54px;height:54px;object-fit:contain}.rst-mb b{font-size:19px}.rst-mb small{font-size:12px;opacity:.8;text-align:center}
.rst-mb:disabled{opacity:.55;filter:grayscale(.7);cursor:default}
.rst-sc{background:#fffaf0;border:2px solid #c9a46a;border-radius:12px;padding:2px 10px;font-weight:900;color:#3d7a3f}
.rst-pq{display:flex;flex-direction:column;align-items:center;gap:6px;background:#fffaf0;border:2px solid #e4d3b0;border-radius:18px;padding:14px;margin:8px 0 12px}
.rst-pq .rst-bub{margin:20px 0}
.rst-pw{font-size:28px;font-weight:900;color:#3b2a14}
.rst-he{font-size:20px}
.rst-menu{background:#fffbf1;color:#3b2a14;border-radius:6px;padding:16px 14px 20px;box-shadow:0 8px 20px #0004;border:3px double #7a4f25;outline:6px solid #fffbf1;outline-offset:-12px;margin-top:6px}
.rst-mh{text-align:center;border-bottom:2px solid #7a4f25;padding-bottom:10px;margin-bottom:6px}
.rst-mh small{display:block;letter-spacing:3px;font-weight:800;color:#a3753a;font-size:12px}
.rst-mh b{display:block;font-family:'Amatic SC',cursive;font-size:54px;line-height:1;letter-spacing:6px}
.rst-mh span{font-size:13px;opacity:.8}
.rst-ms{margin-top:14px}
.rst-ms h4{display:flex;align-items:center;gap:8px;margin:0 0 4px;font-size:18px;border-bottom:1px dashed #c9a46a;padding-bottom:4px}
.rst-ms h4 span{display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:50%;background:#7a4f25;color:#fffbf1;font-size:13px}
.rst-ms.lock h4{opacity:.5}.rst-ms small{display:block;font-size:12px;opacity:.6;margin-top:2px}
.rst-mi{display:flex;align-items:center;gap:8px;width:100%;background:none;border:0;padding:3px 0;font-family:inherit;color:inherit;cursor:pointer;text-align:start}
.rst-mi img{width:40px;height:40px;object-fit:contain;flex:none}
.rst-mi .en{font-weight:800;font-size:16px;direction:ltr}
.rst-mi i{flex:1;border-bottom:2px dotted #c9a46a;margin:0 4px;transform:translateY(4px)}
.rst-mi.lock{opacity:.35;cursor:default}
.rst-cl{display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:50%;border:2px dashed #a3753a;font-weight:900;flex:none}
@media (prefers-reduced-motion:reduce){.rst-serve,.rst-counter.go .rst-tray,.rst-it.tp-hot .rst-ib::after{animation:none}}
`;
try{const s=document.createElement('style');s.textContent=css;document.head.appendChild(s)}catch(e){}

window.REST={view,act:act2,LEVELS,words:ALL,check,makeOrders,makeDrill,orderText,plain,G:()=>G};
})();

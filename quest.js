/* Treasure-hunt quest: the island map that replaces the lesson path, plus the letters island games.
   Loaded lazily by index.html (loadQuest). Reaches the app only through window.EchoAPI.
   Every CSS class here starts with "qs" so it can never collide with the app's own classes. */
(()=>{
const A=window.EchoAPI;
const css=`
.qs-cap{display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#1e293b,#0f3b57);color:#fff;border-radius:20px;padding:12px 14px;margin:6px 0 14px;box-shadow:0 5px 0 rgba(0,0,0,.18)}
.qs-cap svg{flex:none}.qs-cap>div{flex:1;min-width:0}.qs-cap b{display:block;font-size:16px}.qs-cap small{opacity:.85;font-size:13px}
.qs-bar{height:12px;border-radius:9px;background:rgba(255,255,255,.18);overflow:hidden;margin-top:7px}.qs-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ffc93c,#ff9f1c);transition:width .8s}
.qs-sea{position:relative;border-radius:26px;padding:70px 10px 30px;background:linear-gradient(180deg,#38bdf8 0%,#0ea5e9 45%,#0369a1 100%);overflow:hidden}
.qs-sea::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 15%,rgba(255,255,255,.25) 0 2px,transparent 3px) 0 0/46px 38px,radial-gradient(circle at 70% 60%,rgba(255,255,255,.18) 0 2px,transparent 3px) 0 0/58px 52px;pointer-events:none}
.qs-row{position:relative;display:flex;justify-content:flex-start;padding:0 6%}.qs-row.r{justify-content:flex-end}
.qs-link{position:relative;height:34px}.qs-link svg{position:absolute;inset:0;width:100%;height:100%}
.qs-isl{position:relative;width:58%;max-width:230px;text-align:center;color:#fff}
.qs-isl button{display:block;width:100%;background:none;border:0;padding:0;position:relative}
.qs-isl svg.qs-land{width:100%;height:auto;display:block;filter:drop-shadow(0 6px 0 rgba(0,0,0,.18))}
.qs-isl.lock svg.qs-land{filter:grayscale(.85) brightness(.85) drop-shadow(0 6px 0 rgba(0,0,0,.18))}
.qs-isl b{display:block;font-size:16px;margin-top:2px;text-shadow:0 2px 3px rgba(0,0,0,.35)}
.qs-isl small{display:inline-block;margin-top:3px;font-size:12px;font-weight:800;background:rgba(0,0,0,.28);border-radius:20px;padding:1px 9px}
.qs-pin{position:absolute;top:-30px;left:50%;width:34px;height:44px;margin-left:-17px;z-index:2;pointer-events:none}
.qs-isl.cur .qs-pin{animation:qsbob 1.1s ease-in-out infinite}
@keyframes qsbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.qs-here{position:absolute;top:-58px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#c92a2a;font-weight:800;font-size:12px;border-radius:10px;padding:2px 8px;z-index:3}
.qs-ship{position:absolute;font-size:30px;transform:scaleX(-1)}
.qs-hero{text-align:center;padding:10px 4px 0}.qs-hero h2{font-size:26px;margin:8px 0 6px}.qs-hero p{color:var(--mute);margin:6px 0}
.qs-story{background:linear-gradient(180deg,#0c4a6e,#082f49);color:#fff;border-radius:26px;padding:22px 18px;text-align:center;margin-top:8px}
.qs-story h1{font-size:27px;margin:10px 0}.qs-story p{line-height:1.6;margin:8px 0;opacity:.95}.qs-story .qs-kept{background:rgba(255,255,255,.12);border-radius:14px;padding:10px 12px;margin-top:14px;font-weight:700}
.qs-ib{background:var(--card);border-radius:22px;border:2px solid var(--line);padding:14px;margin:8px 0 16px;display:flex;gap:12px;align-items:center}.qs-ib svg{flex:none}.qs-ib h2{margin:0;font-size:22px}.qs-ib p{margin:2px 0 0;color:var(--mute);font-size:14px}
.qs-ib details{margin-top:6px}.qs-ib summary{font-weight:700;font-size:14px;cursor:pointer;color:var(--ink)}
.qs-path{position:relative;padding:6px 0 10px}
.qs-node{position:relative;display:flex;flex-direction:column;align-items:center;margin:0 auto 26px;width:150px;transform:translateX(var(--x))}
.qs-node>button.qs-st{width:78px;height:78px;border-radius:50%;border:0;display:grid;place-items:center;font-weight:800;font-size:19px;color:#fff;background:var(--c);box-shadow:0 7px 0 rgba(0,0,0,.25);direction:ltr}
.qs-node.done>button.qs-st{background:#f5b301;color:#5c3d00}
.qs-node.lock>button.qs-st{background:var(--lock);color:var(--mute);box-shadow:0 7px 0 rgba(0,0,0,.08)}
.qs-node.cur>button.qs-st{animation:qspulse 1.6s infinite}
@keyframes qspulse{0%,100%{box-shadow:0 7px 0 rgba(0,0,0,.25),0 0 0 0 rgba(229,72,77,.45)}50%{box-shadow:0 7px 0 rgba(0,0,0,.25),0 0 0 12px rgba(229,72,77,0)}}
.qs-node .qs-lab{margin-top:10px;font-weight:700;font-size:14px;text-align:center}
.qs-node .qs-tag{position:absolute;top:-26px;background:#e5484d;color:#fff;font-size:12px;font-weight:800;border-radius:10px;padding:2px 9px;white-space:nowrap}
.qs-node .qs-x{position:absolute;top:-6px;inset-inline-end:14px;font-size:22px;font-weight:900;color:#e5484d;transform:rotate(-8deg)}
.qs-node .vchip{margin-top:6px}
.qs-node.chest>button.qs-st{background:#8b5a2b;color:#ffd166;border-radius:20px}.qs-node.chest.ready>button.qs-st{animation:qswig 1.2s infinite}.qs-node.chest.lock>button.qs-st{background:var(--lock);color:var(--mute)}
@keyframes qswig{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}40%{transform:rotate(7deg)}60%{transform:rotate(-4deg)}}
.qs-dots{position:absolute;top:0;bottom:0;left:50%;width:0;border-inline-start:4px dotted rgba(139,90,43,.45);z-index:-1}
.qs-top{display:flex;align-items:center;gap:10px;padding:10px 0 6px}.qs-top .bar{flex:1}
.qs-card{text-align:center;background:var(--card);border:2px solid var(--line);border-radius:24px;padding:18px 14px;margin-top:8px}
.qs-big{display:flex;justify-content:center;align-items:center;gap:14px}
.qs-big .qs-L{font-size:92px;font-weight:800;line-height:1;direction:ltr;color:var(--ink)}
.qs-spk{width:58px;height:58px;border-radius:50%;border:0;background:#ffc93c;color:#1d2b64;display:grid;place-items:center;box-shadow:0 4px 0 rgba(0,0,0,.2)}
.qs-spk.sm{width:44px;height:44px}
.qs-ex{margin-top:16px;padding-top:14px;border-top:2px dashed var(--line)}
.qs-em{font-size:64px;line-height:1.1}
.qs-word{display:flex;justify-content:center;align-items:center;gap:6px;direction:ltr;margin:10px 0 4px;flex-wrap:wrap}
.qs-word button.qs-ch{min-width:46px;height:56px;border-radius:14px;border:2px solid var(--line);border-bottom-width:5px;background:var(--card);color:var(--ink);font-size:30px;font-weight:800;padding:0 6px}
.qs-word button.qs-ch.hit{background:#fff3bf;border-color:#f59f00;color:#7a4b00}
.qs-word .qs-gap{width:12px}
.qs-he{color:var(--mute);font-weight:600}
.qs-hint{color:var(--mute);font-size:14px;margin:10px 0 0}
.qs-ask{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0 12px;font-size:19px;font-weight:700;text-align:center}
.qs-ask .en{font-size:32px;color:#e8590c}
.qs-beach{background:linear-gradient(180deg,#ffe8a3,#f6d27a);border-radius:24px;padding:14px;box-shadow:inset 0 -6px 0 rgba(160,110,30,.25)}
.qs-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:10px}
.qs-grid button{aspect-ratio:1;border-radius:16px;border:0;background:#f9dd92;box-shadow:inset 0 -5px 0 rgba(160,110,30,.35),0 2px 0 rgba(0,0,0,.08);font-size:34px;font-weight:800;color:#7a5a1e;direction:ltr;position:relative}
.qs-grid button.dug{background:radial-gradient(circle,#8a6a2e 0 45%,#b48a3c 60%,#f9dd92 72%);color:transparent;box-shadow:none}
.qs-grid button.dug::after{content:"🪙";position:absolute;inset:0;display:grid;place-items:center;font-size:30px;color:#000;animation:qscoin .5s cubic-bezier(.3,1.6,.5,1)}
@keyframes qscoin{from{transform:scale(0) translateY(10px)}}
.qs-grid button.bad{animation:qsshk .4s}
@keyframes qsshk{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.qs-coins{display:flex;justify-content:center;gap:6px;margin:12px 0 0;font-size:22px}.qs-coins span{opacity:.25}.qs-coins span.on{opacity:1}
.qs-win{text-align:center;padding-top:20px}
.qs-win .qs-chest{width:150px;height:150px;margin:10px auto;border:0;background:none;color:#8b5a2b;display:block}
.qs-win .qs-chest svg{width:150px;height:150px}
.qs-win .qs-chest.shut{animation:qswig 1.2s infinite}
.qs-win h1{margin:8px 0}.qs-win p{color:var(--mute)}
.qs-lives{font-size:16px;letter-spacing:1px;white-space:nowrap}
.qs-rw button.qs-ch{min-width:60px;height:74px;font-size:46px}
.qs-micw{display:flex;flex-direction:column;align-items:center;gap:8px;margin:22px 0 6px}
.qs-mic{width:92px;height:92px;border-radius:50%;border:0;background:#3b5bfd;color:#fff;display:grid;place-items:center;box-shadow:0 6px 0 rgba(0,0,0,.22)}.qs-mic svg{width:40px;height:40px}
.qs-mic.on{background:#e5484d;animation:qspulse 1.2s infinite}
.qs-badmsg{text-align:center;color:var(--bad);font-weight:700;margin:8px 0}
.qs-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.qs-two .btn{margin:0}
.qs-sand{position:relative}.qs-sand .qs-xmark{position:absolute;top:4px;inset-inline-end:10px;font-size:26px;color:#c92a2a;font-weight:900}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* letters island: stages in a phonics order (letters that build words early), confusable letters apart */
const LST=[['s','a','t','p'],['i','n','m','d'],['g','o','c','k'],['e','u','r','h'],['b','f','l'],['j','v','w','y'],['x','q','z'],['b','d','p','q']];
const BOSS=7;
/* the island's stage order: a short-word reading stage after every ~8 letters learned */
const SEQ=[{k:'l',s:0},{k:'l',s:1},{k:'r',r:0},{k:'l',s:2},{k:'l',s:3},{k:'r',r:1},{k:'l',s:4},{k:'l',s:5},{k:'r',r:2},{k:'l',s:6},{k:'r',r:3},{k:'l',s:7}];
const skey=x=>x.k==='l'?'ql-'+x.s:'qr-'+x.r;
/* reading words: at most 4 letters, only letters taught before the stage. [word, emoji, Hebrew] */
const RW=[
 [['map','🗺️','מפה'],['sad','😢','עצוב'],['pin','📌','סיכה'],['man','👨','איש'],['pan','🍳','מחבת'],['dad','👨‍👧','אבא'],['ant','🐜','נמלה'],['sit','🪑','לשבת'],['nap','😴','תנומה'],['mint','🌿','נענע'],['sand','🏖️','חול'],['tap','🚰','ברז']],
 [['dog','🐶','כלב'],['cat','🐱','חתול'],['sun','☀️','שמש'],['hat','🎩','כובע'],['red','🔴','אדום'],['cup','🥤','כוס'],['hug','🤗','חיבוק'],['egg','🥚','ביצה'],['run','🏃','לרוץ'],['nest','🪺','קן'],['duck','🦆','ברווז'],['rock','🪨','סלע'],['pot','🍲','סיר'],['ten','🔟','עשר'],['hen','🐔','תרנגולת'],['nut','🥜','אגוז']],
 [['bed','🛏️','מיטה'],['frog','🐸','צפרדע'],['jam','🍓','ריבה'],['web','🕸️','רשת'],['van','🚐','טנדר'],['bus','🚌','אוטובוס'],['leg','🦵','רגל'],['wolf','🐺','זאב'],['yes','👍','כן'],['flag','🚩','דגל'],['lamp','💡','מנורה'],['bell','🔔','פעמון'],['fog','🌫️','ערפל'],['jet','✈️','מטוס סילון']],
 [['box','📦','קופסה'],['fox','🦊','שועל'],['six','6️⃣','שש'],['zip','🤐','רוכסן'],['quiz','❓','חידון'],['wax','🕯️','שעווה'],['buzz','🐝','זמזום'],['zap','⚡','זבנג'],['yak','🐂','יאק'],['jog','🏃','ריצה קלה']]
];
const HOMO={sun:['son'],ant:['aunt'],nap:['knap'],quiz:['quizz'],hen:['hand'],jam:['jamb'],yes:['yeah'],red:['read'],ten:['tin'],tin:['ten'],buzz:['buzzed']};
const RN=5,TRIES=3;
/* example word per letter: a short-sound word that starts with the letter where possible */
const EX={a:['apple','🍎','תפוח'],b:['ball','⚽','כדור'],c:['cat','🐱','חתול'],d:['dog','🐶','כלב'],e:['egg','🥚','ביצה'],f:['fish','🐟','דג'],g:['gift','🎁','מתנה'],h:['hat','🎩','כובע'],i:['insect','🐜','חרק'],j:['juice','🧃','מיץ'],k:['key','🔑','מפתח'],l:['lion','🦁','אריה'],m:['moon','🌙','ירח'],n:['nose','👃','אף'],o:['octopus','🐙','תמנון'],p:['pizza','🍕','פיצה'],q:['queen','👑','מלכה'],r:['rain','🌧️','גשם'],s:['sun','☀️','שמש'],t:['tent','⛺','אוהל'],u:['umbrella','☂️','מטרייה'],v:['van','🚐','טנדר'],w:['water','💧','מים'],x:['box','📦','קופסה'],y:['yellow','🟡','צהוב'],z:['zebra','🦓','זברה']};

const P=()=>A.P(),U=()=>A.UNITS;
const isl=()=>[{k:'abc',t:'אי האותיות',d:'26 אותיות, צליל אחר צליל',c:'#f08c00'}].concat(U().map((u,ui)=>({k:'u',ui,t:u.t,d:u.d,c:u.c,tip:u.tip})));
const hasUnits=p=>U().some((_,ui)=>[0,1,2].some(li=>p.done[ui+'-'+li]));
const cnt=(p,i)=>{const I=isl()[i];if(I.k==='abc')return[SEQ.filter(x=>p.done[skey(x)]).length,SEQ.length];return[[0,1,2].filter(li=>p.done[I.ui+'-'+li]).length,3]};
const full=(p,i)=>{const[a,b]=cnt(p,i);return a===b};
const open=(p,i)=>i<=1||full(p,i-1)||cnt(p,i)[0]>0;
const curIsl=p=>{const L=isl();let c=L.findIndex((_,i)=>open(p,i)&&!full(p,i)&&!(i===0&&hasUnits(p)));if(c<0&&!full(p,0))c=0;return c};
const freed=p=>isl().filter((_,i)=>full(p,i)).length;

/* sounds: recorded letter clips (name + sound), with the app voice as a fallback */
const AV='3'; /* bump when a letter recording is replaced, so phones skip the cached copy */
let au=null;
function playL(l){try{speechSynthesis.cancel()}catch(e){}try{if(au)au.pause();au=new Audio(A.root+'audio/letters/'+l+'.mp3?v='+AV);const pr=au.play();if(pr&&pr.catch)pr.catch(()=>A.say(l.toUpperCase()))}catch(e){A.say(l.toUpperCase())}}
function preload(ls){ls.forEach(l=>{try{const a=new Audio();a.preload='auto';a.src=A.root+'audio/letters/'+l+'.mp3?v='+AV}catch(e){}})}
function gain(p,n){p.xp+=n;if(p.todayDate!==A.day()){p.todayDate=A.day();p.todayXp=0}p.todayXp+=n}

const Q={i:null,g:null,fx:null};

/* drawings */
const pin=(c,ok)=>`<svg class="qs-pin" viewBox="0 0 34 44" aria-hidden="true"><ellipse cx="17" cy="42" rx="7" ry="2" fill="rgba(0,0,0,.25)"/><path d="M17 1C8.7 1 2 7.5 2 15.6 2 26 17 41 17 41s15-15 15-25.4C32 7.5 25.3 1 17 1z" fill="${c}" stroke="#fff" stroke-width="2"/><circle cx="17" cy="15.5" r="${ok?8:6}" fill="#fff"/>${ok?'<path d="M13 15.5l3 3 5-6" stroke="#b07d00" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':''}</svg>`;
function land(c,i){const s=i%3;return `<svg class="qs-land" viewBox="0 0 200 120" aria-hidden="true"><ellipse cx="100" cy="92" rx="92" ry="24" fill="#7dd3fc" opacity=".55"/><ellipse cx="100" cy="86" rx="80" ry="22" fill="#f6d27a"/><path d="M34 84 C50 ${44+s*4} 150 ${40-s*3} 168 84 Z" fill="#4caf50"/><path d="M52 82 C70 ${58+s*3} 130 ${54} 150 82Z" fill="#66bb6a"/><circle cx="${70+s*18}" cy="70" r="7" fill="${c}"/><g transform="translate(${126-s*20} 20)"><path d="M6 60 C8 40 4 22 0 8" stroke="#8d5a2b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M0 8 C-14 0 -26 4 -32 12 C-20 8 -10 10 0 8Z M0 8 C10 -6 24 -6 32 0 C20 0 10 4 0 8Z M0 8 C-6 -8 -18 -14 -26 -12 C-14 -6 -6 0 0 8Z M0 8 C12 2 22 8 26 18 C16 12 8 10 0 8Z" fill="#2e7d32"/></g><path d="M60 92 l6 -4 6 4 M118 96 l5 -3 5 3" stroke="#e0b453" stroke-width="2" fill="none"/></svg>`}
function captain(fr,tot){const k=tot?fr/tot:0;const bars=k>=1?'':[14,24,34,44,54].map(x=>`<rect x="${x}" y="10" width="3.2" height="52" rx="1.6" fill="#94a3b8" opacity="${(1-k*.7).toFixed(2)}"/>`).join('');return `<svg width="68" height="72" viewBox="0 0 68 72" aria-hidden="true"><circle cx="34" cy="40" r="14" fill="#f2c79b"/><path d="M20 44 C22 58 46 58 48 44 C44 50 24 50 20 44Z" fill="#6b4226"/><circle cx="29" cy="38" r="2" fill="#1e293b"/><circle cx="39" cy="38" r="2" fill="#1e293b"/><path d="M14 30 C20 16 48 16 54 30 C46 26 22 26 14 30Z" fill="#111827"/><circle cx="34" cy="23" r="3" fill="#fff"/><rect x="20" y="54" width="28" height="14" rx="6" fill="#1d4ed8"/>${bars}${k<1?'<rect x="10" y="8" width="48" height="4" rx="2" fill="#64748b"/><rect x="10" y="60" width="48" height="4" rx="2" fill="#64748b"/>':''}</svg>`}

/* ---------- views ---------- */
function vStory(p){
 const kept=Object.keys(p.done||{}).length>0;
 return A.subHead('מפת המטמון','home')+`<div class="wrap"><div class="qs-story">${A.mascot(110)}<h1>הקפטן נלכד!</h1><p>סערה גדולה הטביעה את הספינה, והקפטן של אקו נלקח לאי רחוק.</p><p>הדרך היחידה לחלץ אותו: לחפש את המטמון באיים, לאסוף את חלקי המפה, ולהגיע אליו. בכל אי מחכות תיבות אוצר, ובכל תיבה יש עוד רמז.</p><p>ומה המפתח לכל תיבה? <b>אנגלית.</b></p>${kept?'<div class="qs-kept">✓ המסלול הישן הפך למפת אוצר, וכל ההתקדמות שלך נשמרה. איים שכבר השלמת מסומנים בסיכת זהב.</div>':''}</div><button class="btn sun" style="margin-top:16px" data-a="q:intro">יוצאים למסע!</button></div>`;
}
function vMap(){
 const p=P();
 if(!p.qmig)migrate(p);
 if(!p.qintro)return vStory(p);
 const L=isl(),fr=freed(p),cur=curIsl(p);
 let h=A.subHead('מפת המטמון','home',`<span class="stat" title="לבבות">${A.IC.heart}${p.hearts}</span>`)+`<div class="wrap">`;
 h+=`<div class="qs-cap">${captain(fr,L.length)}<div><b>${fr>=L.length?'הקפטן חופשי! 🎉':'הצילו את הקפטן'}</b><small>${fr} מתוך ${L.length} איים הושלמו</small><div class="qs-bar"><i style="width:${Math.round(fr/L.length*100)}%"></i></div></div></div>`;
 h+=`<div class="qs-sea">`;
 L.forEach((I,i)=>{
  const[a,b]=cnt(p,i),f=a===b,o=open(p,i),c=i===cur,side=i%2?'r':'';
  if(i)h+=`<div class="qs-link"><svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><path d="${i%2?'M65 0 C65 20 35 14 35 34':'M35 0 C35 20 65 14 65 34'}" stroke="#fff" stroke-width="2.2" stroke-dasharray="1 6" stroke-linecap="round" fill="none" vector-effect="non-scaling-stroke" opacity=".8"/></svg></div>`;
  const pc=f?'#f5b301':c?'#e5484d':o?'#3b82f6':'#9ca3af';
  h+=`<div class="qs-row ${side}"><div class="qs-isl${f?' done':''}${c?' cur':''}${o?'':' lock'}">${c?`<span class="qs-here">${a?'ממשיכים כאן':'מתחילים כאן'}</span>`:''}<button data-a="q:isle" data-v="${i}" aria-label="${A.esc(I.t)}${f?', הושלם':o?'':', נעול'}">${pin(pc,f)}${land(I.c,i)}</button><b>${A.esc(I.t)}</b><small>${f?'✓ הושלם':o?`${a}/${b}`:'🔒 נעול'}</small></div></div>`;
 });
 return h+`</div></div>`;
}
function vIsle(){
 const p=P();if(!p.qintro)return vMap();
 const L=isl();if(Q.i==null||Q.i<0||Q.i>=L.length)Q.i=curIsl(p);
 const i=Q.i,I=L[i];
 let h=A.subHead(A.esc(I.t),'qmap',`<span class="stat" title="לבבות">${A.IC.heart}${p.hearts}</span>`)+`<div class="wrap"><div class="qs-ib" style="--c:${I.c}"><div style="width:96px;flex:none">${land(I.c,i)}</div><div style="flex:1;min-width:0"><h2>${A.esc(I.t)}</h2><p>${A.esc(I.d)}</p>${I.tip?`<details><summary>${A.IC.bulb} טיפ לדוברי עברית</summary><p>${A.bidi(I.tip)}</p></details>`:''}</div></div><div class="qs-path">`;
 const X=[0,-56,0,56];
 if(I.k==='abc'){
  const nx=SEQ.findIndex(x=>!p.done[skey(x)]);
  SEQ.forEach((S,j)=>{const d=!!p.done[skey(S)],c=j===nx,o=d||j<=nx||nx<0,x=X[j%4],rd=S.k==='r',ls=rd?null:LST[S.s];
   h+=`<div class="qs-node${d?' done':c?' cur':o?'':' lock'}${rd?' rd':''}" style="--x:${x}px;--c:${rd?'#7048e8':I.c}">${c?`<span class="qs-tag">${j?'ממשיכים כאן':'מתחילים כאן'}</span>`:''}${!d&&o?'<span class="qs-x">✕</span>':''}<button class="qs-st" data-a="${rd?'q:read':'q:let'}" data-v="${rd?S.r:S.s}" ${o?'':'disabled'} aria-label="${rd?'קריאת מילים':'האותיות '+ls.join(' ')}">${d?A.IC.check:!o?A.IC.lock:rd?'📖':(S.s===BOSS?'⚔️':ls.join(''))}</button><span class="qs-lab">${rd?'קריאת מילים קצרות':S.s===BOSS?'שלב בוס: b d p q':'האותיות '+`<bdi class="en">${ls.join(' ')}</bdi>`}</span></div>`});
  const all=nx<0,op=!!(p.qchest&&p.qchest[0]);
  h+=`<div class="qs-node chest${all&&!op?' ready':''}${all?'':' lock'}" style="--x:0px"><button class="qs-st" data-a="q:big" data-v="0" ${all&&!op?'':'disabled'} aria-label="תיבת האי">${op?A.IC.chestO:A.IC.chest}</button><span class="qs-lab">${op?'נפתחה':all?'פתחו את תיבת האי!':'תיבת האי'}</span></div>`;
 }else{
  const ui=I.ui,nx=A.LESSONS.find(id=>!p.done[id]);
  A.LABS.forEach((lab,li)=>{const id=ui+'-'+li,d=!!p.done[id],c=id===nx,o=d||c,x=X[li];
   h+=`<div class="qs-node${d?' done':c?' cur':o?'':' lock'}" style="--x:${x}px;--c:${I.c}">${c?`<span class="qs-tag">${Object.keys(p.done).length?'ממשיכים כאן':'מתחילים כאן'}</span>`:''}${!d&&o?'<span class="qs-x">✕</span>':''}<button class="qs-st" data-a="start" data-v="${id}" aria-label="שלב ${li+1}: ${lab}${d?', הושלם':o?'':', מתקדם'}">${d?A.IC.check:o?A.IC.star:A.IC.lock}</button><span class="qs-lab">${lab}</span><button class="vchip" data-a="vocab" data-v="${id}">${A.IC.list.replace('width="24" height="24"','width="16" height="16"')}אוצר מילים</button></div>`});
  const ud=[0,1,2].every(li=>p.done[ui+'-'+li]),op=!!(p.chest&&p.chest[ui]);
  h+=`<div class="qs-node chest${ud&&!op?' ready':''}${ud?'':' lock'}" style="--x:${X[3]}px"><button class="qs-st" data-a="chest" data-v="${ui}" ${ud&&!op?'':'disabled'} aria-label="תיבת אוצר${op?', נפתחה':ud?', מוכנה לפתיחה':', נעולה'}">${op?A.IC.chestO:A.IC.chest}</button><span class="qs-lab">${op?'נפתחה':ud?'פתחו אותי!':'תיבת האוצר'}</span></div>`;
 }
 return h+`</div></div>`;
}

/* ---------- letters stage game ---------- */
const shuffle=a=>A.shuffle(a.slice());
function newGame(s){
 const ls=LST[s],rounds=[];
 if(s===BOSS){shuffle(ls).forEach(t=>rounds.push({t,show:false,n:3}));shuffle(ls).slice(0,2).forEach(t=>rounds.push({t,show:false,n:3}))}
 else{ls.forEach(t=>rounds.push({t,show:true,n:4}));shuffle(ls).slice(0,2).forEach(t=>rounds.push({t,show:false,n:3}))}
 preload(ls);
 return {type:'l',key:'ql-'+s,s,ls,step:'learn',k:0,rounds,r:0,tiles:null,found:0,miss:0,opened:false};
}
function mkTiles(g){
 const R=g.rounds[g.r],known=LST.slice(0,Math.max(1,g.s)).flat(),pool=[...new Set(g.ls.concat(g.s===BOSS?[]:known).filter(x=>x!==R.t))];
 const t=Array(R.n).fill(R.t);while(t.length<16)t.push(pool[Math.floor(Math.random()*pool.length)]||'o');
 g.tiles=shuffle(t).map(l=>({l,d:0}));g.found=0;
}
function steps(g){return g.ls.length*(g.s===BOSS?0:1)+g.rounds.length+1}
function stepNo(g){const lc=g.s===BOSS?0:g.ls.length;return g.step==='learn'?g.k:g.step==='dig'?lc+g.r:lc+g.rounds.length}
function vLet(){
 const g=Q.g;if(!g)return vIsle();
 if(g.type==='r'&&g.step!=='chest')return vRead(g);
 const pct=g.type==='r'?100:Math.round(stepNo(g)/steps(g)*100);
 let h=`<div class="ltop"><button class="x" data-a="q:quit" aria-label="יציאה">${A.IC.close}</button><div class="bar"><i style="width:${pct}%"></i></div></div><div class="wrap">`;
 if(g.step==='learn'){
  const l=g.ls[g.k],[w,e,he]=EX[l];
  h+=`<div class="qs-card"><div class="qs-big"><span class="qs-L">${l.toUpperCase()} ${l}</span><button class="qs-spk" data-a="q:pl" data-v="${l}" aria-label="להשמיע את האות">${A.IC.spk}</button></div><div class="qs-ex"><div class="qs-em">${e}</div><div class="qs-word">${[...w].map(ch=>ch===' '?'<span class="qs-gap"></span>':`<button class="qs-ch${ch===l?' hit':''}" data-a="q:pl" data-v="${ch}">${ch}</button>`).join('')}<button class="qs-spk sm" data-a="q:sw" data-v="${w}" aria-label="להשמיע את המילה">${A.IC.spk}</button></div><div class="qs-he">${he}</div><p class="qs-hint">לחצו על כל אות כדי לשמוע אותה, ועל הרמקול כדי לשמוע את כל המילה</p></div></div><button class="btn sun" style="margin-top:16px" data-a="q:next">${g.k<g.ls.length-1?'לאות הבאה':'לחפש את האותיות בחוף!'}</button>`;
 }else if(g.step==='dig'){
  const R=g.rounds[g.r];if(!g.tiles)mkTiles(g);
  h+=R.show?`<div class="qs-ask"><span>חפרו את כל ה-<bdi class="en">${R.t}</bdi></span><button class="qs-spk sm" data-a="q:pl" data-v="${R.t}" aria-label="להשמיע שוב">${A.IC.spk}</button></div>`:`<div class="qs-ask">🎧 איזו אות שמעתם? חפרו אותה<button class="qs-spk" data-a="q:pl" data-v="${R.t}" aria-label="להשמיע שוב">${A.IC.spk}</button></div>`;
  h+=`<div class="qs-beach qs-sand"><div class="qs-grid">${g.tiles.map((t,j)=>`<button class="${t.d?'dug':''}${Q.fx===j?' bad':''}" data-a="q:dig" data-v="${j}" ${t.d?'disabled':''} aria-label="${t.d?'נחפר':t.l}">${t.l}</button>`).join('')}</div><div class="qs-coins">${Array.from({length:R.n},(_,j)=>`<span class="${j<g.found?'on':''}">🪙</span>`).join('')}</div></div><p class="qs-hint" style="text-align:center">סבב ${g.r+1} מתוך ${g.rounds.length}</p>`;
 }else{
  const pts=10+(g.miss?0:5);
  h+=`<div class="qs-win">${g.opened?A.mascot(90,'happy'):''}<h1>${g.opened?'עוד חלק מהמפה!':'מצאתם תיבת אוצר!'}</h1><button class="qs-chest${g.opened?'':' shut'}" data-a="q:open" ${g.opened?'disabled':''} aria-label="לפתוח את התיבה">${g.opened?A.IC.chestO:A.IC.chest}</button>${g.opened?`<p>+${pts} נקודות${g.miss?'':' (כולל בונוס בלי טעויות)'} · הקפטן קרוב יותר</p><p class="qs-hint">חוזרים לאי…</p>`:'<p>לחצו על התיבה כדי לפתוח</p>'}</div>`;
 }
 return h+'</div>';
}

/* ---------- short-word reading stage ---------- */
const SRC=window.SpeechRecognition||window.webkitSpeechRecognition;
let REC=null;
function newRead(r){return {type:'r',key:'qr-'+r,r,words:shuffle(RW[r]).slice(0,RN),i:0,fails:0,miss:0,step:'read',ok:false,bad:false,heard:'',rec:false,err:'',self:!SRC,heardSelf:false,opened:false}}
/* speech recognition often writes numbers as digits ("10" for ten), so spell them out before comparing */
const NUMW=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const toks=a=>String(a).toLowerCase().replace(/\d+/g,d=>' '+(NUMW[+d]||d)+' ').replace(/[^a-z ]/g,' ').split(/\s+/).filter(Boolean);
const readOk=(w,alts)=>alts.some(a=>{const t=toks(a);return t.includes(w)||(HOMO[w]||[]).some(h=>t.includes(h))});
function vRead(g){
 if(g.step==='fail')return `<div class="wrap qs-win">${A.mascot(110,'sad')}<h1>השיעור לא הושלם</h1><p>היו ${TRIES} הקראות לא נכונות. לא נורא! אפשר לחזור לאותיות, להקשיב לצלילים, ולנסות שוב.</p><button class="btn sun" data-a="q:read" data-v="${g.r}">לנסות שוב</button><button class="btn ghost" data-a="q:back">חזרה לאי</button></div>`;
 const [w,e,he]=g.words[g.i],pct=Math.round(g.i/RN*100);
 let h=`<div class="ltop"><button class="x" data-a="q:quit" aria-label="יציאה">${A.IC.close}</button><div class="bar"><i style="width:${pct}%"></i></div><span class="qs-lives" aria-label="ניסיונות שנשארו">${Array.from({length:TRIES},(_,j)=>j<TRIES-g.fails?'❤️':'🤍').join('')}</span></div><div class="wrap">`;
 h+=`<div class="qs-card"><p class="qs-hint" style="margin:0 0 8px">${g.ok?'נכון מאוד!':'קראו את המילה בקול'}</p>${g.ok?`<div class="qs-em">${e}</div>`:''}<div class="qs-word qs-rw">${[...w].map(ch=>`<button class="qs-ch" data-a="q:pl" data-v="${ch}">${ch}</button>`).join('')}</div>${g.ok?`<div class="qs-he">${he}</div>`:'<p class="qs-hint">נתקעתם? לחצו על אות כדי לשמוע את הצליל שלה</p>'}</div>`;
 if(g.ok)h+=`<button class="btn ok" style="margin-top:16px" data-a="q:rnext">${g.i<RN-1?'למילה הבאה':'לתיבת האוצר!'}</button>`;
 else if(g.self){
  h+=g.heardSelf?`<p class="qs-ask">קראתם נכון?</p><div class="qs-two"><button class="btn ok" data-a="q:selfok">כן ✓</button><button class="btn bad" data-a="q:selfno">לא ✗</button></div>`:`<p class="qs-hint" style="text-align:center">קראו את המילה בקול, ואז בדקו את עצמכם</p><button class="btn sun" style="margin-top:10px" data-a="q:selfhear">${A.IC.spk} קראתי. תשמיעו לי</button>`;
  if(SRC)h+=`<button class="lnk" data-a="q:mic1">לחזור לבדיקה עם המיקרופון</button>`;
 }else{
  h+=`<div class="qs-micw"><button class="qs-mic${g.rec?' on':''}" data-a="q:mic" aria-label="להקריא">${A.IC.mic}</button><b>${g.rec?'מקשיבים…':'לחצו ודברו'}</b></div>`;
  if(g.bad)h+=`<p class="qs-badmsg">${g.heard?`שמענו: <bdi class="en">${A.esc(g.heard)}</bdi>. `:''}נסו שוב</p>`;
  if(g.err)h+=`<p class="qs-badmsg">${g.err}</p>`;
  h+=`<button class="lnk" data-a="q:selfmode">אין אפשרות לדבר עכשיו? בדיקה עצמית</button>`;
 }
 return h+'</div>';
}
function readFail(g){g.fails++;g.miss++;g.bad=true;A.beep(false);A.buzz(60);if(g.fails>=TRIES){g.step='fail';A.render(true)}else A.render(false)}
function readGood(g){g.ok=true;g.bad=false;g.err='';A.beep(true);A.render(false);setTimeout(()=>A.say(g.words[g.i][0]),200);try{const el=document.querySelector('.qs-rw');if(el){const[x,y]=A.mid(el);A.burst(x,y,30,.9)}}catch(e){}}
function listen(g){
 if(!SRC){g.self=true;A.render(false);return}
 try{if(REC)REC.abort()}catch(e){}
 const w=g.words[g.i][0],r=new SRC();REC=r;r.lang='en-US';r.interimResults=false;r.maxAlternatives=5;
 g.rec=true;g.err='';A.render(false);
 r.onresult=ev=>{if(Q.g!==g)return;const alts=[...ev.results[0]].map(a=>a.transcript);g.rec=false;g.heard=alts[0]||'';if(readOk(w,alts))readGood(g);else readFail(g)};
 r.onerror=ev=>{if(Q.g!==g)return;g.rec=false;g.err=ev.error==='not-allowed'||ev.error==='service-not-allowed'?'צריך לאשר גישה למיקרופון, או לעבור לבדיקה עצמית.':ev.error==='no-speech'?'לא שמענו כלום. נסו שוב, קרוב יותר לטלפון.':'משהו השתבש בהקלטה. נסו שוב.';A.render(false)};
 r.onend=()=>{if(Q.g===g&&g.rec){g.rec=false;A.render(false)}};
 try{r.start()}catch(e){g.rec=false;g.err='לא הצלחנו להפעיל את המיקרופון.';A.render(false)}
}

/* ---------- actions ---------- */
function migrate(p){
 /* lessons whose words the learner already met elsewhere count as done (sentences keep their own record) */
 U().forEach((u,ui)=>{const h=Math.ceil(u.words.length/2);[u.words.slice(0,h),u.words.slice(h)].forEach((ws,li)=>{if(!p.done[ui+'-'+li]&&ws.length&&ws.every(w=>p.seen[w.en]))p.done[ui+'-'+li]=1})});
 p.qmig=1;A.save();
}
function act(a,v,b){
 const p=P();
 if(a==='intro'){p.qintro=1;A.save();A.render(true);return}
 if(a==='isle'){const L=isl(),i=v==='auto'?null:+v;
  if(i!=null&&!open(p,i)){A.toast('האי הזה ייפתח אחרי שתשלימו את האי הקודם');return}
  if(i==null){const nx=A.LESSONS.find(id=>!p.done[id]);Q.i=nx?1+(+nx.split('-')[0]):curIsl(p)}else Q.i=i;
  A.V.screen='qisle';A.render(true);return}
 if(a==='let'){Q.g=newGame(+v);Q.i=0;A.V.screen='qlet';A.render(true);setTimeout(()=>{if(Q.g&&Q.g.step==='learn')playL(Q.g.ls[0])},350);return}
 if(a==='read'){try{if(REC)REC.abort()}catch(e){}Q.g=newRead(+v);Q.i=0;A.V.screen='qlet';A.render(true);return}
 if(a==='pl'){if(/^[a-z]$/.test(v))playL(v);return}
 if(a==='sw'){A.say(v);return}
 if(a==='quit'||a==='back'){try{if(REC)REC.abort()}catch(e){}Q.g=null;Q.i=0;A.V.screen='qisle';A.render(true);return}
 const g=Q.g;if(!g)return;
 if(a==='mic'){if(!g.rec)listen(g);return}
 if(a==='selfmode'){try{if(REC)REC.abort()}catch(e){}g.rec=false;g.self=true;g.heardSelf=false;A.render(false);return}
 if(a==='mic1'){g.self=false;A.render(false);return}
 if(a==='selfhear'){g.heardSelf=true;A.say(g.words[g.i][0]);A.render(false);return}
 if(a==='selfok'){g.heardSelf=false;readGood(g);return}
 if(a==='selfno'){g.heardSelf=false;readFail(g);return}
 if(a==='rnext'){if(g.i<RN-1){g.i++;g.ok=false;g.bad=false;g.heard='';A.render(false)}else{g.step='chest';A.render(true)}return}
 if(a==='next'){if(g.k<g.ls.length-1){g.k++;A.render(true);playL(g.ls[g.k])}else{g.step='dig';g.r=0;g.tiles=null;A.render(true);setTimeout(()=>playL(g.rounds[0].t),300)}return}
 if(a==='dig'){const j=+v,t=g.tiles[j],R=g.rounds[g.r];if(!t||t.d)return;
  if(t.l===R.t){t.d=1;g.found++;playL(t.l);A.beep(true);try{const[x,y]=A.mid(b);A.burst(x,y,14,.6)}catch(e){}
   Q.fx=null;A.render(false);
   if(g.found>=R.n)setTimeout(()=>{if(Q.g!==g)return;if(g.r<g.rounds.length-1){g.r++;g.tiles=null;A.render(false);playL(g.rounds[g.r].t)}else{g.step='chest';A.render(true)}},700);
  }else{g.miss++;A.beep(false);A.buzz(60);Q.fx=j;A.render(false);Q.fx=null;setTimeout(()=>playL(t.l),250)}
  return}
 if(a==='open'){if(g.opened)return;g.opened=true;const first=!p.done[g.key];p.done[g.key]=1;const pts=10+(g.miss?0:5);gain(p,pts);try{A.bumpStreak(p)}catch(e){}A.save();
  try{const[x,y]=A.mid(b);A.burst(x,y,60,1.2);A.floatTxt(x,y-40,'+'+pts)}catch(e){}A.beep(true);A.buzz([20,40,20]);A.render(false);
  setTimeout(()=>{if(Q.g!==g)return;Q.g=null;Q.i=0;A.V.screen='qisle';A.render(true)},2400);
  if(first&&SEQ.every(x=>p.done[skey(x)]))setTimeout(()=>A.toast('אי האותיות הושלם! הקפטן קרוב יותר 🏴‍☠️'),600);return}
 if(a==='big'){if(!p.qchest)p.qchest={};if(p.qchest[v])return;p.qchest[v]=1;gain(p,20);A.save();try{const[x,y]=A.mid(b);A.burst(x,y,80,1.4);A.floatTxt(x,y-40,'+20')}catch(e){}A.beep(true);A.render(false);return}
}
function after(s,top){
 if(top&&s==='qmap'){const h=document.querySelector('.qs-isl.cur');if(h)try{h.scrollIntoView({block:'center'})}catch(e){}}
 if(top&&s==='qisle'){const h=document.querySelector('.qs-node.cur');if(h)try{h.scrollIntoView({block:'center'})}catch(e){}}
}
function view(s){return s==='qlet'?vLet():s==='qisle'?vIsle():vMap()}
window.QUEST={view,act,after,LST,SEQ,RW,isl,freed,readOk};
})();

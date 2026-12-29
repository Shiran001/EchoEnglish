/* Treasure-hunt quest: the island map that replaces the lesson path, plus the letters island games.
   Loaded lazily by index.html (loadQuest). Reaches the app only through window.EchoAPI.
   Every CSS class here starts with "qs" so it can never collide with the app's own classes. */
(()=>{
const A=window.EchoAPI;
const css=`
.qs-cap{position:relative;display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#1e293b,#123a5c 60%,#0b4f6c);color:#fff;border-radius:22px;padding:12px 14px;margin:6px 0 14px;box-shadow:0 4px 12px rgba(0,0,0,.2);border:2px dashed rgba(255,214,102,.55)}
.qs-capf{position:relative;flex:none;width:72px;height:72px;border-radius:18px;overflow:hidden;background:radial-gradient(circle at 50% 35%,#38bdf8,#0c4a6e);box-shadow:inset 0 0 0 2px rgba(255,214,102,.6)}
.qs-capf img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;animation:qssway 3.2s ease-in-out infinite;transform-origin:50% 100%}
.qs-capf svg{position:absolute;inset:0;width:100%;height:100%}
.qs-capf img.qs-hands{z-index:1}
.qs-capf.free img{animation:qshop 1.4s ease-in-out infinite}
.qs-capimg{transform-box:fill-box;transform-origin:50% 100%;animation:qssway 3.2s ease-in-out infinite}
.qs-capimg.free{animation:qshop 1.2s ease-in-out infinite}
@keyframes qssway{0%,100%{transform:rotate(-2deg)}50%{transform:rotate(2deg)}}
@keyframes qshop{0%,100%{transform:translateY(0)}40%{transform:translateY(-10%)}60%{transform:translateY(-10%) rotate(3deg)}}
.qs-cap svg{flex:none}
button.qs-cap{width:100%;font:inherit;text-align:inherit;cursor:pointer}
.qs-capmore{position:absolute;top:10px;left:14px;font-size:12px;font-weight:800;color:#ffd43b;opacity:.9}.qs-cap>div{flex:1;min-width:0}.qs-cap b{display:block;font-size:17px}.qs-cap small{opacity:.85;font-size:13px}
.qs-bar{height:13px;border-radius:9px;background:rgba(255,255,255,.16);overflow:hidden;margin-top:8px;box-shadow:inset 0 2px 3px rgba(0,0,0,.3)}.qs-bar i{display:block;height:100%;border-radius:9px;background:linear-gradient(90deg,#ffd43b,#ff922b);transition:width .8s;box-shadow:inset 0 -3px 0 rgba(0,0,0,.15)}
.qs-sea{position:relative;border-radius:28px;padding:84px 10px 26px;background:linear-gradient(180deg,#4cc9f0 0%,#1e9bd7 35%,#0b6fa8 75%,#075985 100%);overflow:hidden;box-shadow:inset 0 0 0 6px rgba(255,255,255,.12),0 6px 0 rgba(0,0,0,.12)}
.qs-sea::before{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 15%,rgba(255,255,255,.22) 0 2px,transparent 3px) 0 0/46px 38px,radial-gradient(circle at 70% 60%,rgba(255,255,255,.14) 0 2px,transparent 3px) 0 0/58px 52px;pointer-events:none}
.qs-wave{position:absolute;left:-40px;right:-40px;height:14px;opacity:.35;pointer-events:none;animation:qswave 6s ease-in-out infinite}
@keyframes qswave{50%{transform:translateX(28px)}}
.qs-compass{position:absolute;top:14px;left:14px;width:58px;height:58px;opacity:.9}
.qs-mtitle{position:absolute;top:22px;right:18px;color:#fff;font-weight:800;font-size:15px;text-shadow:0 2px 3px rgba(0,0,0,.3);letter-spacing:.3px}
.qs-row{position:relative;display:flex;justify-content:flex-start;padding:0 5%}.qs-row.r{justify-content:flex-end}.qs-row.c{justify-content:center}
.qs-link{position:relative;height:38px}.qs-link svg{position:absolute;inset:0;width:100%;height:100%}
.qs-isl{position:relative;width:60%;max-width:236px;text-align:center;color:#fff}
.qs-isl>button{display:block;width:100%;background:none;border:0;padding:0;position:relative}
.qs-isl svg.qs-land{width:100%;height:auto;display:block;filter:drop-shadow(0 7px 0 rgba(0,40,80,.25))}
.qs-isl.lock svg.qs-land{filter:grayscale(.9) brightness(.8) drop-shadow(0 7px 0 rgba(0,40,80,.25))}
.qs-isl b{display:block;font-size:16px;margin-top:2px;text-shadow:0 2px 3px rgba(0,0,0,.4)}
.qs-isl small{display:inline-block;margin-top:4px;font-size:12px;font-weight:800;background:rgba(0,30,60,.38);border-radius:20px;padding:2px 10px}
.qs-isl.done small{background:#f5b301;color:#5c3d00}
.qs-pin{position:absolute;top:-32px;left:50%;width:36px;height:46px;margin-left:-18px;z-index:2;pointer-events:none;filter:drop-shadow(0 3px 2px rgba(0,0,0,.3))}
.qs-isl.cur .qs-pin{animation:qsbob 1.1s ease-in-out infinite}
@keyframes qsbob{0%,100%{transform:translateY(0)}50%{transform:translateY(-8px)}}
.qs-here{position:absolute;top:-62px;left:50%;transform:translateX(-50%);white-space:nowrap;background:#fff;color:#c92a2a;font-weight:800;font-size:12px;border-radius:10px;padding:3px 9px;z-index:3;box-shadow:0 2px 12px rgba(0,0,0,.15)}
.qs-ship{position:absolute;bottom:14px;width:66px;z-index:2;pointer-events:none;animation:qsrock 2.4s ease-in-out infinite}
.qs-row:not(.r) .qs-ship{left:-44px;transform:scaleX(-1)}.qs-row.r .qs-ship{right:-44px}
@keyframes qsrock{0%,100%{rotate:-4deg;translate:0 0}50%{rotate:4deg;translate:0 -4px}}
.qs-echo{position:absolute;top:34px;left:14%;z-index:3;pointer-events:none;animation:qsbob 1.6s ease-in-out infinite}
.qs-echo.n{top:10px;left:auto;inset-inline-start:-50px}
.qs-fog{position:absolute;inset:18% 4% 22%;pointer-events:none;opacity:.85}
.qs-capisl{width:70%;max-width:260px}.qs-capisl b{font-size:17px}
.qs-story{position:relative;background:linear-gradient(180deg,#0b1d3a,#0c4a6e);color:#fff;border-radius:28px;padding:0 18px 22px;text-align:center;margin-top:8px;overflow:hidden}
.qs-story .qs-logo{display:block;width:220px;height:auto;margin:14px auto 8px}
.qs-story .qs-vid{display:block;width:calc(100% + 36px);margin:0 -18px 6px;aspect-ratio:9/16;max-height:70vh;object-fit:cover;background:#000}
.qs-story svg.qs-scene{display:block;width:calc(100% + 36px);margin:0 -18px 4px;height:auto}
.qs-story .qs-masc{margin-top:-58px;position:relative}
.qs-story h1{font-size:28px;margin:6px 0 8px}.qs-story p{line-height:1.65;margin:8px 0;opacity:.95}.qs-story .qs-kept{background:rgba(255,255,255,.12);border-radius:14px;padding:10px 12px;margin-top:14px;font-weight:700}
.qs-ib{position:relative;border-radius:26px;overflow:hidden;margin:8px 0 14px;background:linear-gradient(180deg,#7dd3fc 0%,#bae6fd 55%,#38bdf8 56%,#0ea5e9 100%);box-shadow:0 4px 12px rgba(0,0,0,.1)}
.qs-ib .qs-ibart{width:62%;max-width:250px;margin:14px auto -6px;display:block}
.qs-ib .qs-ibtx{background:var(--card);padding:12px 16px 14px;text-align:center}
.qs-ib h2{margin:0;font-size:24px}.qs-ib p{margin:4px 0 0;color:var(--mute);font-size:14px}
.qs-ib details{margin-top:8px;text-align:right}.qs-ib summary{font-weight:700;font-size:14px;cursor:pointer;color:var(--ink);text-align:center}
.qs-ib .qs-prog{display:inline-block;margin-top:8px;font-weight:800;font-size:13px;color:#8a5a00;background:#fff3bf;border-radius:20px;padding:3px 12px}
.qs-path{position:relative;padding:22px 0 18px;border-radius:26px;background:radial-gradient(circle at 15% 20%,rgba(160,110,30,.12) 0 2px,transparent 3px) 0 0/34px 30px,radial-gradient(circle at 60% 70%,rgba(160,110,30,.1) 0 2px,transparent 3px) 0 0/42px 38px,linear-gradient(180deg,#fff1c7,#f8dc96);box-shadow:inset 0 -6px 0 rgba(160,110,30,.18)}
.qs-path .qs-deco{position:absolute;font-size:26px;opacity:.85;pointer-events:none}
.qs-conn{height:30px;display:flex;justify-content:center}.qs-conn svg{width:320px;height:30px;overflow:visible}
.qs-node{position:relative;display:flex;flex-direction:column;align-items:center;margin:0 auto;width:160px;transform:translateX(var(--x))}
.qs-node>button.qs-st{width:82px;height:82px;border-radius:50%;border:4px solid rgba(255,255,255,.9);display:grid;place-items:center;font-weight:800;font-size:19px;color:#fff;background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.5),transparent 42%),var(--c);box-shadow:0 0 0 4px rgba(0,0,0,.12),0 8px 0 rgba(0,0,0,.22);direction:ltr;text-shadow:0 2px 2px rgba(0,0,0,.25)}
.qs-node>button.qs-st svg{width:34px;height:34px}
.qs-node.done>button.qs-st{background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.65),transparent 40%),linear-gradient(160deg,#ffe066,#f5a400);color:#6b4500;text-shadow:none;box-shadow:0 0 0 4px #d98e04,0 8px 0 rgba(0,0,0,.2)}
.qs-node.lock>button.qs-st{background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.5),transparent 42%),linear-gradient(160deg,#e9ecef,#adb5bd);color:#6c757d;box-shadow:0 0 0 4px rgba(0,0,0,.08),0 8px 0 rgba(0,0,0,.1);text-shadow:none}
.qs-node.cur>button.qs-st{animation:qspulse 1.6s infinite}
@keyframes qspulse{0%,100%{box-shadow:0 0 0 4px rgba(0,0,0,.12),0 8px 0 rgba(0,0,0,.22),0 0 0 4px rgba(229,72,77,.5)}50%{box-shadow:0 0 0 4px rgba(0,0,0,.12),0 8px 0 rgba(0,0,0,.22),0 0 0 18px rgba(229,72,77,0)}}
.qs-node .qs-lab{margin-top:10px;font-weight:800;font-size:14px;text-align:center;color:#5c3d1e;background:rgba(255,255,255,.65);border-radius:12px;padding:2px 10px}
.qs-node.lock .qs-lab{color:#8a7350}
.qs-node .qs-tag{position:absolute;top:-28px;background:#e5484d;color:#fff;font-size:12px;font-weight:800;border-radius:10px;padding:3px 10px;white-space:nowrap;box-shadow:0 2px 12px rgba(0,0,0,.15);z-index:2}
.qs-node .qs-x{position:absolute;top:4px;inset-inline-end:2px;font-size:26px;font-weight:900;color:#e03131;transform:rotate(-10deg);text-shadow:0 2px 0 rgba(255,255,255,.7)}
.qs-node .vchip{margin-top:6px;background:#fff;color:#5c3d1e;border-color:#c99a52}
.qs-node.chest>button.qs-st{width:104px;height:96px;border:0;border-radius:0;background:none;box-shadow:none}
.qs-node.chest>button.qs-st svg{width:104px;height:96px}
.qs-node.chest.ready>button.qs-st{animation:qswig 1.2s infinite}
.qs-node.chest.lock>button.qs-st{filter:grayscale(.85) opacity(.7)}
@keyframes qswig{0%,100%{transform:rotate(0)}20%{transform:rotate(-7deg)}40%{transform:rotate(7deg)}60%{transform:rotate(-4deg)}}
.qs-card{text-align:center;background:var(--card);border:2px solid var(--line);border-radius:24px;padding:18px 14px;margin-top:8px}
.qs-parch{position:relative;background:radial-gradient(ellipse at 50% 45%,#fffaf0 0%,#fdf0d2 60%,#efd9a8 100%);border:0;color:#5c3d1e;box-shadow:0 0 0 3px #e2c792,0 8px 0 rgba(120,80,20,.18),inset 0 0 30px rgba(160,110,30,.25)}
.qs-parch .qs-hint,.qs-parch .qs-he{color:#8a6a40}
.qs-big{display:flex;justify-content:center;align-items:center;gap:16px}
.qs-big .qs-L{font-size:96px;font-weight:900;line-height:1;direction:ltr;color:#7a4b14;text-shadow:0 3px 0 #f1c97a,0 6px 10px rgba(120,80,20,.25);font-family:Georgia,'Times New Roman',serif}
.qs-spk{width:58px;height:58px;border-radius:50%;border:0;background:linear-gradient(160deg,#ffe066,#fab005);color:#5c3d00;display:grid;place-items:center;box-shadow:0 2px 12px #c78500}
.qs-spk.sm{width:44px;height:44px}
.qs-ex{margin-top:16px;padding-top:14px;border-top:2px dashed #e2c792}
.qs-em{font-size:66px;line-height:1.1;filter:drop-shadow(0 4px 2px rgba(0,0,0,.15))}
.qs-word{display:flex;justify-content:center;align-items:center;gap:6px;direction:ltr;margin:10px 0 4px;flex-wrap:wrap}
.qs-word button.qs-ch{min-width:48px;height:58px;border-radius:12px;border:0;background:linear-gradient(180deg,#fffdf7,#f6e7c4);color:#5c3d1e;font-size:30px;font-weight:800;padding:0 6px;box-shadow:0 0 0 2px #d9b77a,0 5px 0 #c99a52}
.qs-word button.qs-ch.hit{background:linear-gradient(180deg,#fff3bf,#ffd43b);color:#6b4500;box-shadow:0 0 0 2px #f59f00,0 5px 0 #d98e04}
.qs-word button.qs-ch:active{transform:translateY(3px);box-shadow:0 0 0 2px #d9b77a,0 2px 0 #c99a52}
.qs-word .qs-gap{width:12px}
.qs-he{color:var(--mute);font-weight:700}
.qs-hint{color:var(--mute);font-size:14px;margin:10px 0 0}
.qs-ask{display:flex;align-items:center;justify-content:center;gap:10px;margin:8px auto 14px;font-size:18px;font-weight:800;text-align:center;color:#fff8e6;background:linear-gradient(180deg,#9c6630,#7a4b20);border-radius:16px;padding:10px 14px;box-shadow:0 3px 12px #5c3a1a,inset 0 0 0 2px rgba(255,255,255,.15);position:relative;width:fit-content;max-width:100%}
.qs-ask::before,.qs-ask::after{content:"";position:absolute;top:8px;width:6px;height:6px;border-radius:50%;background:#e2c792}.qs-ask::before{left:8px}.qs-ask::after{right:8px}
.qs-ask .en{font-size:30px;color:#ffd43b;font-family:Georgia,'Times New Roman',serif}
.qs-ask.plain{background:none;box-shadow:none;color:var(--ink)}.qs-ask.plain::before,.qs-ask.plain::after{display:none}
.qs-beach{position:relative;background:radial-gradient(circle at 20% 30%,rgba(255,255,255,.35) 0 2px,transparent 3px) 0 0/30px 26px,linear-gradient(180deg,#ffe9a8,#f3cf7a);border-radius:26px;padding:16px 14px 12px;box-shadow:inset 0 -8px 0 rgba(160,110,30,.22),0 6px 0 rgba(0,0,0,.08);overflow:hidden}
.qs-beach .qs-surf{position:absolute;top:0;left:0;right:0;height:14px;background:radial-gradient(circle at 10px 0,#7dd3fc 9px,transparent 10px) 0 0/20px 14px;opacity:.8}
.qs-beach .qs-deco{position:absolute;font-size:22px;opacity:.9;pointer-events:none}
.qs-grid{position:relative;display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin-top:10px}
.qs-grid button{aspect-ratio:1;border-radius:46% 46% 38% 38%;border:0;background:radial-gradient(circle at 50% 32%,#fff1c4 0,#f6d68a 55%,#dfb15b 100%);box-shadow:0 3px 12px rgba(150,100,30,.35);font-size:34px;font-weight:900;color:#7a5a1e;direction:ltr;position:relative;font-family:Georgia,'Times New Roman',serif;text-shadow:0 1px 0 rgba(255,255,255,.7),0 -1px 0 rgba(120,80,20,.35)}
.qs-grid button:active{transform:translateY(3px);box-shadow:0 2px 12px rgba(150,100,30,.35)}
.qs-grid button.dug{background:radial-gradient(circle at 50% 55%,#5c3d17 0 34%,#8a6a2e 46%,#c99a52 60%,#f3cf7a 72%);color:transparent;box-shadow:none;text-shadow:none}
.qs-grid button.dug::after{content:"";position:absolute;inset:18%;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff9db,#ffd43b 45%,#f08c00);box-shadow:0 0 0 3px #e8a200,0 0 16px rgba(255,212,59,.8);animation:qscoin .55s cubic-bezier(.3,1.6,.5,1)}
@keyframes qscoin{from{transform:scale(0) translateY(14px)}}
.qs-grid button.bad{animation:qsshk .4s}
@keyframes qsshk{20%,60%{transform:translateX(-6px)}40%,80%{transform:translateX(6px)}}
.qs-coins{display:flex;justify-content:center;gap:8px;margin:12px 0 2px}.qs-coins span{width:24px;height:24px;border-radius:50%;background:rgba(120,80,20,.18);box-shadow:inset 0 2px 2px rgba(0,0,0,.15)}.qs-coins span.on{background:radial-gradient(circle at 35% 30%,#fff9db,#ffd43b 45%,#f08c00);box-shadow:0 0 0 2px #e8a200}
.qs-win{text-align:center;padding-top:16px}
.qs-win .qs-chest{width:200px;height:184px;margin:6px auto;border:0;background:none;display:block;padding:0}
.qs-win .qs-chest svg{width:200px;height:184px}
.qs-win .qs-chest.shut{animation:qswig 1.2s infinite}
.qs-win h1{margin:8px 0}.qs-win p{color:var(--mute)}
.qs-pts{display:inline-block;font-weight:800;font-size:18px;background:#fff3bf;color:#8a5a00;border-radius:16px;padding:6px 14px;margin:4px 0}
.qs-mnode .qs-lab small{color:#8a6a40;font-weight:700}
.qs-quad{position:relative;width:112px;height:112px;border-radius:50%;overflow:hidden;box-shadow:0 0 0 4px rgba(255,255,255,.9),0 8px 0 4px rgba(0,0,0,.14);display:grid;grid-template-columns:1fr 1fr;grid-template-rows:1fr 1fr}
.qs-quad>button{border:0;padding:0;display:grid;place-items:center;font-size:24px;color:#fff;cursor:pointer;line-height:1}
.qs-quad .q0{background:#e8590c}.qs-quad .q1{background:#1c7ed6}.qs-quad .q2{background:#0ca678}.qs-quad .q3{background:#7048e8}
.qs-quad .q0 span{transform:translate(6px,6px)}.qs-quad .q1 span{transform:translate(-6px,6px)}.qs-quad .q2 span{transform:translate(6px,-6px)}.qs-quad .q3 span{transform:translate(-6px,-6px)}
.qs-quad>button+button{box-shadow:none}
.qs-quad::after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,transparent calc(50% - 1.5px),rgba(255,255,255,.85) calc(50% - 1.5px),rgba(255,255,255,.85) calc(50% + 1.5px),transparent calc(50% + 1.5px)),linear-gradient(0deg,transparent calc(50% - 1.5px),rgba(255,255,255,.85) calc(50% - 1.5px),rgba(255,255,255,.85) calc(50% + 1.5px),transparent calc(50% + 1.5px));pointer-events:none}
.qs-quad>button.gd{background:linear-gradient(160deg,#ffe066,#f5a400);color:#6b4500;font-weight:900}
.qs-quad>button.gd span{position:relative;display:grid;place-items:center}
.qs-qic{font-style:normal;opacity:.38;filter:saturate(.6)}
.qs-qck{position:absolute;font-size:22px;color:#7a4b00;text-shadow:0 1px 0 rgba(255,255,255,.6)}
.qs-quad>button:disabled{background:#ced4da;color:#868e96}
.qs-quad>button:not(:disabled):active{filter:brightness(.9)}
.qs-quadc{position:absolute;inset:34%;z-index:1;border-radius:50%;background:#fff8e6;display:grid;place-items:center;font-style:normal;font-weight:900;font-size:15px;color:#7a4b14;box-shadow:0 0 0 3px rgba(255,255,255,.9);pointer-events:none;font-family:Georgia,serif}
.qs-quadc svg{width:18px;height:18px}
.qs-mnode.cur .qs-quad{animation:qspulse 1.6s infinite}
.qs-mnode.done .qs-quad{box-shadow:0 0 0 4px #d98e04,0 8px 0 rgba(0,0,0,.2)}
.qs-gic{font-size:22px}
.qs-lockbox{display:flex;justify-content:center;margin:4px 0 10px}
.qs-lchest{position:relative;width:180px;height:166px}.qs-lchest svg{width:180px;height:166px}
.qs-plate{position:absolute;left:50%;top:47%;transform:translate(-50%,-50%);background:#fff8e6;border:3px solid #b8860b;border-radius:10px;padding:0 10px;font:900 30px Georgia,serif;color:#7a4b14;box-shadow:0 2px 12px rgba(0,0,0,.2)}
.qs-keys{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;padding:0 4px}
.qs-key{border:0;background:none;padding:4px;height:120px;transition:transform .5s}.qs-key svg{width:100%;height:100%;filter:drop-shadow(0 4px 0 rgba(0,0,0,.15))}
.qs-key.ok{transform:translateY(-150px) scale(.7) rotate(-90deg);opacity:.2}
.qs-key.bad,.qs-boat.bad,.qs-bottle.bad{animation:qsshk .4s}
.qs-ropes{position:relative;display:flex;justify-content:space-between;gap:50px;padding:10px 6px;border-radius:24px;background:linear-gradient(180deg,#4cc9f0,#1e9bd7);min-height:360px}
.qs-ropesvg{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1}
.qs-col{display:flex;flex-direction:column;gap:10px;flex:1;z-index:2}
.qs-boat{display:flex;align-items:center;gap:6px;justify-content:center;height:58px;border:0;border-radius:18px;background:#fff8e6;box-shadow:0 3px 12px #c99a52;font:900 30px Georgia,serif;color:#5c3d1e;direction:ltr}
.qs-boat.big{background:#fff;box-shadow:0 3px 12px #1e3a8a;color:#1e3a8a}
.qs-boat .qs-sail{font-size:22px}
.qs-boat.sel{outline:4px solid #ffd43b;transform:translateY(-2px)}
.qs-boat.ok{background:#d3f9d8;box-shadow:0 3px 12px #2f9e44;color:#2b8a3e}
.qs-ropes.sail .qs-boat{animation:qssail 1.4s ease-in forwards}
@keyframes qssail{to{transform:translateX(-120vw) rotate(-6deg)}}
.qs-flag{font-size:24px}
.qs-bsea{position:relative;height:380px;border-radius:24px;overflow:hidden;background:linear-gradient(180deg,#7dd3fc 0%,#38bdf8 30%,#0ea5e9 70%,#0369a1 100%)}
.qs-bottle{position:absolute;left:0;border:0;background:none;display:flex;flex-direction:column;align-items:center;animation:qsdrift var(--dur) linear infinite;z-index:2}
.qs-bottle span{font-size:40px;transform:rotate(-30deg);filter:drop-shadow(0 4px 2px rgba(0,0,0,.25))}
.qs-bottle b{margin-top:-6px;background:#fff8e6;border:3px solid #8b5a2b;border-radius:12px;padding:0 10px;font:900 26px Georgia,serif;color:#5c3d1e}
.qs-bottle.smash{animation-play-state:paused}.qs-bottle.smash span,.qs-bottle.smash b{animation:qssmash .45s ease-out forwards}
@keyframes qssmash{30%{transform:scale(1.25) rotate(-30deg)}100%{transform:scale(.2) rotate(40deg);opacity:0}}
.qs-shard{position:absolute;width:9px;height:6px;border-radius:2px;z-index:3;pointer-events:none;animation:qsshard .65s ease-out forwards}
@keyframes qsshard{to{transform:translate(var(--dx),var(--dy)) rotate(var(--r));opacity:0}}
.qs-bottle.caught{animation-play-state:paused;z-index:4}.qs-bottle.caught{transform-origin:50% 60%}.qs-bottle.caught span{animation:qsgrowS .5s cubic-bezier(.3,1.6,.5,1) forwards}.qs-bottle.caught b{animation:qsgrow .5s cubic-bezier(.3,1.6,.5,1) forwards}
@keyframes qsgrow{to{transform:scale(1.7)}}@keyframes qsgrowS{to{transform:rotate(-30deg) scale(1.7)}}.qs-bottle.caught b{background:#d3f9d8;border-color:#2f9e44}
@keyframes qsdrift{0%{transform:translateX(-90px) translateY(0)}25%{transform:translateX(22vw) translateY(-6px)}50%{transform:translateX(46vw) translateY(4px)}75%{transform:translateX(70vw) translateY(-5px)}100%{transform:translateX(105vw) translateY(0)}}
.qs-bwave{position:absolute;left:0;right:0;bottom:0;height:40px;background:radial-gradient(circle at 20px 0,transparent 18px,rgba(255,255,255,.25) 19px,transparent 21px) 0 0/40px 40px}
.qs-mem{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.qs-mcard{position:relative;height:92px;border:0;border-radius:16px;background:linear-gradient(160deg,#8b5a2b,#5c3a1a);box-shadow:0 3px 12px #3d2610;color:#fff;font:900 40px Georgia,serif}
.qs-mcard .f{display:none}.qs-mcard .b{font-size:34px}
.qs-mcard.op{background:#fff8e6;box-shadow:0 3px 12px #c99a52;color:#5c3d1e}.qs-mcard.op .f{display:block}.qs-mcard.op .b{display:none}
.qs-mcard.dn{background:#d3f9d8;box-shadow:0 3px 12px #2f9e44;color:#2b8a3e}
.qs-lives{font-size:16px;letter-spacing:1px;white-space:nowrap}
.qs-rw button.qs-ch{min-width:62px;height:76px;font-size:46px;font-family:Georgia,'Times New Roman',serif}
.qs-micw{display:flex;flex-direction:column;align-items:center;gap:8px;margin:22px 0 6px}
.qs-mic{width:96px;height:96px;border-radius:50%;border:4px solid #fff;background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.45),transparent 42%),#3b5bfd;color:#fff;display:grid;place-items:center;box-shadow:0 0 0 4px rgba(59,91,253,.25),0 7px 0 #2a40b8}.qs-mic svg{width:40px;height:40px}
.qs-mic.on{background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.45),transparent 42%),#e5484d;box-shadow:0 0 0 4px rgba(229,72,77,.25),0 7px 0 #b02a2f;animation:qspulse 1.2s infinite}
.qs-badmsg{text-align:center;color:var(--bad);font-weight:700;margin:8px 0}
.qs-two{display:grid;grid-template-columns:1fr 1fr;gap:10px}.qs-two .btn{margin:0}
.qs-av{position:relative;display:grid;place-items:center;width:100%;height:100%;border-radius:50%;overflow:hidden;background:radial-gradient(circle at 50% 30%,#fff8e6,#f3d9a4)}
.qs-av i{font-style:normal;font-size:34px}
.qs-av img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 12%}
.qs-av.sm{width:40px;height:40px;flex:none;box-shadow:0 0 0 2px #c99a52}.qs-av.sm i{font-size:22px}
.qs-av.big{width:84px;height:84px;flex:none;box-shadow:0 0 0 3px #c99a52,0 6px 0 rgba(0,0,0,.15)}.qs-av.big i{font-size:46px}
.qs-dnode>button.qs-st{padding:0;overflow:hidden;position:relative;background:#fff8e6}
.qs-dnode.lock>button.qs-st .qs-av{filter:grayscale(1) opacity(.6)}
.qs-dck{position:absolute;inset:auto 0 0 0;height:30px;display:grid;place-items:center;background:rgba(245,164,0,.92);color:#6b4500}.qs-dck svg{width:20px;height:20px}.qs-dck.lk{background:rgba(108,117,125,.85);color:#fff}
.qs-scope{display:grid;grid-template-columns:1fr 1fr;gap:16px;max-width:340px;margin:8px auto}
.qs-lens{aspect-ratio:1;border-radius:50%;border:10px solid #5c3d1e;background:radial-gradient(circle at 35% 30%,#fff,#d0ebff 60%,#a5d8ff);box-shadow:0 0 0 4px #c99a52,0 8px 0 rgba(0,0,0,.2),inset 0 0 18px rgba(0,0,0,.18);display:grid;place-items:center;cursor:pointer;transition:transform .15s}
.qs-lens span{font-size:58px;filter:drop-shadow(0 3px 2px rgba(0,0,0,.2))}
.qs-lens:active{transform:scale(.94)}.qs-lens.ok{border-color:#2f9e44;background:radial-gradient(circle at 35% 30%,#fff,#d3f9d8 60%,#8ce99a);animation:qspop .4s}.qs-lens.bad{animation:qsshk .4s}
.qs-wem{font-size:26px}
.qs-csea{height:330px}
.qs-ship2 span{transform:none;font-size:46px}
.qs-ship2 b{font:800 20px system-ui,sans-serif;padding:2px 10px;white-space:nowrap}
.qs-ship2.caught span{animation:qsmoor 1s ease-in-out infinite}
@keyframes qsmoor{50%{transform:rotate(-4deg) translateY(2px)}}
.qs-anc{position:absolute;left:50%;top:100%;z-index:3;font-style:normal;font-size:26px;transform:translateX(-50%);animation:qsdrop .55s cubic-bezier(.4,1.6,.6,1) forwards;filter:drop-shadow(0 2px 1px rgba(0,0,0,.3))}
@keyframes qsdrop{from{transform:translate(-50%,-40px);opacity:0}to{transform:translate(-50%,2px);opacity:1}}
.qs-ship2.sink{animation-play-state:paused}
.qs-ship2.sink span,.qs-ship2.sink b{animation:qssink .85s ease-in forwards}
@keyframes qssink{30%{transform:rotate(-18deg)}100%{transform:translateY(70px) rotate(28deg);opacity:0}}
.qs-torn{text-align:center;padding:16px 14px 18px;margin:0 auto 16px;max-width:380px;border-radius:18px;clip-path:polygon(0 3%,8% 0,20% 4%,33% 0,47% 3%,60% 0,74% 4%,88% 0,100% 3%,98% 50%,100% 97%,86% 100%,72% 96%,58% 100%,44% 97%,30% 100%,16% 96%,0 100%,2% 50%)}
.qs-tem{font-size:64px;line-height:1.1}
.qs-the{display:flex;align-items:center;justify-content:center;gap:8px;font-weight:800;font-size:19px;color:#5c3d1e;margin:4px 0 12px}
.qs-slots{display:flex;justify-content:center;gap:6px;flex-wrap:wrap}
.qs-slot{width:36px;height:46px;border-bottom:4px solid #8b5a2b;display:grid;place-items:center;font:900 30px Georgia,serif;color:#5c3d1e;background:rgba(139,90,43,.08);border-radius:8px 8px 0 0}
.qs-slot.on{background:#d3f9d8;border-color:#2f9e44;animation:qspop .3s}
.qs-tiles{display:flex;flex-wrap:wrap;justify-content:center;gap:10px;max-width:380px;margin:0 auto}
.qs-tile{width:54px;height:58px;border:0;border-radius:12px;background:linear-gradient(160deg,#fff8e6,#f3d9a4);box-shadow:0 3px 12px #c99a52;font:900 30px Georgia,serif;color:#5c3d1e;cursor:pointer}
.qs-tile.used{visibility:hidden}.qs-tile.bad{animation:qsshk .4s;background:#ffe3e3}
.qs-wmem .qs-mcard{height:96px}
.qs-mw{display:block;font:800 19px system-ui,sans-serif;line-height:1.15;padding:0 4px;word-break:break-word}
.qs-me{display:block;font-size:34px;line-height:1.1}
.qs-mhe{display:block;font:800 14px system-ui,sans-serif;line-height:1.15;margin-top:2px;padding:0 3px}
.qs-dlgw{padding-bottom:30px}
.qs-dhead{display:flex;align-items:center;gap:14px;background:linear-gradient(135deg,#fff8e6,#f3d9a4);border-radius:22px;padding:12px 14px;margin:4px 0 14px;box-shadow:0 3px 12px #c99a52;color:#5c3d1e}
.qs-dhead b{display:block;font-size:20px}.qs-dhead small{font-weight:700;opacity:.8}
.qs-chat{display:flex;flex-direction:column;gap:12px}
.qs-msg{display:flex;align-items:flex-end;gap:8px}
.qs-msg.fresh,.qs-dfoot>.fresh{animation:qsin .45s cubic-bezier(.2,.8,.3,1) both}
.qs-msg.filled .qs-fill{animation:qspop .45s}
.qs-fill.pend{color:#e8590c;background:light-dark(#fff4e6,#4a2a10)}
.qs-bub{transition:box-shadow .25s}
.qs-msg.me{flex-direction:row-reverse}
@keyframes qsin{from{opacity:0;transform:translateY(14px) scale(.97)}}
.qs-mav{flex:none;width:52px;display:grid;place-items:center}
.qs-bub{max-width:78%;background:var(--card);border:2px solid var(--line);border-radius:18px 18px 18px 4px;padding:9px 12px;box-shadow:0 2px 12px var(--line)}
.qs-msg.me .qs-bub{background:light-dark(#e7f5ff,#16325a);border-color:light-dark(#a5d8ff,#2b5d9a);border-radius:18px 18px 4px 18px}
.qs-msg.talk .qs-bub{box-shadow:0 0 0 3px #ffd43b}
.qs-en{display:flex;align-items:center;gap:6px;justify-content:space-between;font-size:19px;font-weight:700;line-height:1.35;text-align:left}
.qs-en .qs-spk.sm{flex:none}
.qs-dhe{font-size:13px;color:var(--mute);margin-top:3px}
.qs-blank{display:inline-block;min-width:54px;border-bottom:3px dashed #e8590c;color:transparent;line-height:1}
.qs-fill{color:#2b8a3e;background:light-dark(#d3f9d8,#1f4d2c);border-radius:6px;padding:0 4px}
.qs-dopts{position:sticky;bottom:0;margin-top:16px;background:var(--bg);padding:10px 0 6px;text-align:center}
.qs-dopts small{display:block;font-weight:800;color:var(--mute);margin-bottom:8px}
.qs-dopts>div{display:flex;flex-wrap:wrap;justify-content:center;gap:10px}
.qs-dopt{min-width:96px;padding:12px 16px;border:2px solid var(--line);border-bottom-width:2px;border-radius:16px;background:var(--card);color:var(--ink);font:800 20px system-ui,sans-serif;cursor:pointer}
.qs-dopt.bad{animation:qsshk .4s}.qs-dopt.no{opacity:.35;text-decoration:line-through}
.qs-dend{display:grid;gap:10px;margin-top:18px}
@keyframes qspop{50%{transform:scale(1.12)}}
.qs-link.sh{height:120px}
.qs-gship.gray .qs-ship{filter:grayscale(1) brightness(1.05) drop-shadow(0 4px 3px rgba(0,0,0,.3));opacity:.8}
.qs-jbtn{animation:qsjpulse 1.8s ease-in-out infinite;padding:0;width:44px;height:44px}.qs-jbtn img{display:block;width:38px;height:38px;margin:auto;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}@keyframes qsjpulse{0%,100%{transform:scale(1)}50%{transform:scale(1.16)}}
.qs-gship{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);display:flex;flex-direction:column;align-items:center;gap:0;border:0;background:none;cursor:pointer;z-index:3}
.qs-ship .shipimg{width:100%}.qs-gship .qs-ship{position:static;width:86px;animation:qsbob 3s ease-in-out infinite;filter:drop-shadow(0 4px 3px rgba(0,0,0,.3))}
.qs-gship small{margin-top:-4px;background:#fff8e6;color:#5c3d1e;border:2px solid #c99a52;border-radius:10px;padding:1px 8px;font-weight:800;font-size:12px;white-space:nowrap}
.qs-m2{min-height:100vh;background:#2a190c url(img/home/desk.webp?v=1) center top/100% auto repeat-y;padding:0 0 200px}
.qs-m2top{position:sticky;top:0;z-index:8;display:flex;align-items:center;gap:8px;max-width:560px;margin:0 auto;padding:8px 12px;background:linear-gradient(#6b4a22,#4a3113);box-shadow:inset 0 -2px 0 #c99a52,0 4px 10px rgba(0,0,0,.35)}
.qs-m2x{width:40px;height:40px;flex:none;border:0;border-radius:50%;background:url(img/btn/r-x.webp?v=1) center/contain no-repeat;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4))}
.qs-m2j{width:40px;height:40px;flex:none;border:0;background:none;padding:0}.qs-m2j img{width:40px;height:40px;object-fit:contain}
.qs-m2cap{flex:1;min-width:0;display:flex;align-items:center;gap:6px;border:0;background:none;color:#fff3d6;font:800 13px Rubik,system-ui,sans-serif;text-align:start;padding:0;cursor:pointer}
.qs-m2cap img{width:34px;height:34px;object-fit:contain;flex:none}
.qs-m2cap i{display:block;height:6px;margin-top:3px;border-radius:4px;background:rgba(0,0,0,.35);overflow:hidden}.qs-m2cap i i{margin:0;height:100%;background:linear-gradient(90deg,#f5d36b,#e0a526)}
.qs-m2st{display:inline-flex;align-items:center;gap:3px;padding:2px 8px 2px 4px;border-radius:10px;background:rgba(255,236,200,.14);color:#fff3d6;font:800 15px Rubik,system-ui,sans-serif;white-space:nowrap}.qs-m2st img{width:24px;height:24px;object-fit:contain}
.qs-m2map{max-width:540px;margin:12px auto 0;width:calc(100% - 24px);padding:12px;border-radius:8px;background:#ead6a6 radial-gradient(ellipse at 50% 50%,transparent 55%,rgba(120,70,20,.35));box-shadow:inset 0 0 0 2px #b8925a,inset 0 0 30px rgba(110,60,15,.45),0 10px 24px rgba(0,0,0,.5)}
.qs-m2 .qs-sea{border-radius:4px;padding:26px 6px 30px;background:radial-gradient(ellipse at 30% 20%,rgba(255,255,255,.25),transparent 45%),radial-gradient(ellipse at 75% 70%,rgba(255,255,255,.18),transparent 40%),linear-gradient(#a9dcd6,#7cc4c6 40%,#62afbc);box-shadow:inset 0 0 0 1.5px rgba(110,70,30,.55),inset 0 0 24px rgba(40,90,100,.35)}
.qs-m2 .qs-sea::before{opacity:.5}
.qs-m2 .qs-compass{top:auto;bottom:14px;left:12px;opacity:.55}
.qs-m2 .qs-link svg{transform:scaleY(-1)}
.qs-m2 .qs-link svg path{stroke:#b3261e}
.qs-m2 .qs-isl b{display:inline-block;margin-top:2px;padding:1px 10px;border-radius:6px;background:rgba(246,231,193,.92);color:#3b2a12;text-shadow:none;font-size:15px;box-shadow:0 2px 4px rgba(60,30,0,.3)}
.qs-m2 .qs-isl small{display:block;width:max-content;margin:4px auto 0;background:rgba(59,42,18,.7);color:#fff3d6}
.qs-m2 .qs-isl.done small{background:#e0a526;color:#3b2a12}
.qs-m2 .qs-isl.cur>button{filter:drop-shadow(0 0 14px rgba(255,214,90,.95)) drop-shadow(0 0 4px rgba(255,236,160,.9))}
.qs-m2 .qs-isl.lock{opacity:.85}
.qs-m2seal{position:absolute;top:2px;right:8%;width:40px;height:40px;border-radius:50%;display:grid;place-items:center;font:900 20px system-ui;color:#fff7e0;background:radial-gradient(circle at 35% 30%,#f5d36b,#c98a14 70%);box-shadow:inset 0 0 0 3px rgba(120,70,0,.45),0 2px 4px rgba(0,0,0,.35);z-index:3}
.qs-m2lock{position:absolute;top:30%;left:50%;transform:translate(-50%,-50%);font-size:26px;z-index:3;filter:drop-shadow(0 2px 2px rgba(0,0,0,.35))}
.qs-m2boat{position:absolute;bottom:18px;width:70px;z-index:2;pointer-events:none;animation:qsrock 2.4s ease-in-out infinite}.qs-m2boat .shipimg{width:100%}
.qs-row:not(.r) .qs-m2boat{left:-40px}.qs-row.r .qs-m2boat{right:-40px;transform:scaleX(-1)}
.qs-m2card{position:fixed;bottom:0;left:0;right:0;z-index:9;max-width:540px;margin:0 auto;padding:16px 18px calc(16px + env(safe-area-inset-bottom));background:#f3e2b5 radial-gradient(ellipse at 50% 120%,rgba(120,80,30,.2),transparent 60%);border-radius:14px 14px 0 0;box-shadow:0 -8px 20px rgba(0,0,0,.4);color:#3b2a12;text-align:center}
.qs-m2card::before{content:"";position:absolute;left:0;right:0;top:-8px;height:12px;border-radius:8px;background:linear-gradient(#e9cf91,#c9a35a 60%,#a7803c)}
.qs-m2card h3{margin:0 0 6px;font-size:19px}
.qs-m2dots{display:flex;justify-content:center;align-items:center;gap:8px;margin:0 0 12px;font-size:13px;font-weight:700;color:#7a6340}
.qs-m2dots i{width:14px;height:14px;border-radius:50%;background:#d9c59a;box-shadow:inset 0 1px 2px rgba(0,0,0,.25)}.qs-m2dots i.on{background:radial-gradient(circle at 35% 30%,#fff3b0,#e0a526 60%,#a8700f)}
.qs-m2card .btn{width:100%}
.qs-m2 .qs-sea{background:url(img/isl/sea.webp?v=2) center top/100% auto repeat-y;box-shadow:inset 0 0 0 1.5px rgba(110,70,30,.55),inset 0 0 18px rgba(110,60,15,.35)}
.qs-m2 .qs-sea::before{display:none}
.qs-m2img{display:block;width:100%;height:auto;filter:drop-shadow(0 5px 4px rgba(40,60,60,.35))}
.qs-m2 .qs-isl.lock .qs-m2img{filter:grayscale(.75) brightness(.92) drop-shadow(0 5px 4px rgba(40,60,60,.3))}
.qs-m2 .qs-isl{width:56%;max-width:220px}.qs-m2 .qs-capisl{width:64%;max-width:250px}
.qs-m2capw{position:relative;display:block}.qs-m2capt{position:absolute;left:33%;top:28%;width:15%;z-index:1}.qs-m2capt img{display:block;width:100%;height:auto}
.qs-m2 .qs-isl.lock .qs-fog{opacity:.55}
.qs-m2deco{position:absolute;top:50%;width:64px;height:auto;transform:translateY(-50%);opacity:.95;pointer-events:none;filter:drop-shadow(0 3px 3px rgba(40,60,60,.3))}.qs-m2deco.l{left:4%}.qs-m2deco.r{right:4%}
.qs-m2 .qs-link{z-index:0}
.qs-i2{min-height:100vh;background:#2a190c url(img/home/desk.webp?v=1) center top/100% auto repeat-y;padding-bottom:40px}
.qs-i2t{flex:1;min-width:0;margin:0;color:#fff3d6;font-size:19px;text-align:center;text-shadow:0 2px 3px rgba(0,0,0,.5);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.qs-ib2{display:flex;align-items:center;gap:12px;margin:12px 0 14px;padding:12px 14px;border-radius:10px;background:#f3e2b5;color:#3b2a12;box-shadow:inset 0 0 22px rgba(138,90,43,.4),0 6px 14px rgba(0,0,0,.4)}
.qs-ib2>img{width:118px;flex:none;height:auto;filter:drop-shadow(0 4px 3px rgba(0,0,0,.3))}
.qs-ib2 h2{margin:0;font-size:21px}.qs-ib2 p{margin:3px 0 0;color:#7a6340;font-size:14px}
.qs-ib2 .qs-prog{display:inline-block;margin-top:6px;font-weight:800;font-size:13px;color:#3b2a12;background:#e0b553;border-radius:20px;padding:2px 12px}
.qs-ib2 details{margin-top:6px}.qs-ib2 summary{font-weight:700;font-size:14px;cursor:pointer}
.qs-i2 .qs-path{display:flex;flex-direction:column-reverse;padding:26px 0 22px;border-radius:8px;background:#c9b58e url(img/isl/land.webp?v=2) center top/100% auto repeat-y;box-shadow:inset 0 0 0 2px #b8925a,inset 0 0 26px rgba(110,60,15,.4),0 10px 24px rgba(0,0,0,.5)}
.qs-i2 .qs-path .qs-deco{display:none}
.qs-i2 .qs-conn svg{transform:scaleY(-1)}.qs-i2 .qs-conn path{stroke:#b3261e;stroke-dasharray:6 7;opacity:.85}
.qs-i2 .qs-node>button.qs-st{width:90px;height:90px;border:0;border-radius:50%;background:url(img/isl/f-rope.webp?v=1) center/100% 100% no-repeat;box-shadow:none;color:#5c3d1e;text-shadow:none;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35));animation:none}
.qs-i2 .qs-node>button.qs-st svg{width:32px;height:32px}
.qs-i2 .qs-node.done>button.qs-st{background:url(img/isl/f-rope.webp?v=1) center/100% 100% no-repeat;color:#2f7a4a;box-shadow:none}
.qs-i2 .qs-node.done>button.qs-st::after{content:"✓";position:absolute;top:-4px;inset-inline-end:-4px;width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font:900 16px system-ui;color:#fff7e0;background:radial-gradient(circle at 35% 30%,#f5d36b,#c98a14 70%);box-shadow:inset 0 0 0 2px rgba(120,70,0,.45),0 2px 3px rgba(0,0,0,.35)}
.qs-i2 .qs-node.lock>button.qs-st{background:url(img/isl/f-rope.webp?v=1) center/100% 100% no-repeat;box-shadow:none;color:#8a7350;filter:grayscale(.85) opacity(.7)}
.qs-i2 .qs-node.cur>button.qs-st{width:104px;height:104px;background-image:url(img/isl/f-cmp.webp?v=1);color:#6b3d00;animation:qs2glow 1.8s ease-in-out infinite}
@keyframes qs2glow{0%,100%{filter:drop-shadow(0 0 6px rgba(255,214,90,.9)) drop-shadow(0 5px 4px rgba(0,0,0,.35))}50%{filter:drop-shadow(0 0 16px rgba(255,214,90,1)) drop-shadow(0 5px 4px rgba(0,0,0,.35))}}
.qs-i2 .qs-dnode>button.qs-st,.qs-i2 .qs-dnode.done>button.qs-st,.qs-i2 .qs-dnode.lock>button.qs-st{background:url(img/isl/f-coin.webp?v=1) center/100% 100% no-repeat;padding:14%;overflow:visible}
.qs-i2 .qs-dnode.cur>button.qs-st{background:url(img/isl/f-coin.webp?v=1) center/100% 100% no-repeat}
.qs-i2 .qs-dnode.done>button.qs-st::after{z-index:2}
.qs-i2 .qs-dnode .qs-av{box-shadow:none}
.qs-i2 .qs-dck{display:none}
.qs-i2 .qs-node .qs-x{display:none}
.qs-i2 .qs-node .qs-lab{background:rgba(246,236,210,.96);color:#3b2a12;border-radius:6px;box-shadow:0 2px 4px rgba(60,30,0,.3)}
.qs-i2 .qs-node.lock .qs-lab{color:#8a7350}
.qs-i2 .qs-node .qs-tag{background:#6d4520;color:#fff3d6;box-shadow:inset 0 0 0 1.5px #c99a52,0 2px 6px rgba(0,0,0,.3);top:-30px}
.qs-i2 .qs-mnode::before{content:"";position:absolute;top:-17px;left:50%;width:146px;height:146px;margin-left:-73px;background:url(img/isl/f-rope.webp?v=1) center/100% 100% no-repeat;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35));pointer-events:none}
.qs-i2 .qs-mnode.cur::before{background-image:url(img/isl/f-cmp.webp?v=1);top:-21px;width:154px;height:154px;margin-left:-77px;animation:qs2glow 1.8s ease-in-out infinite}
.qs-i2 .qs-mnode.lock::before{filter:grayscale(.85) opacity(.7)}
.qs-i2 .qs-mnode .qs-lab{margin-top:22px}
.qs-i2 .qs-quad{z-index:1;box-shadow:none}
.qs-i2 .qs-quad .q0{background:#c97b3a}.qs-i2 .qs-quad .q1{background:#3f7f8c}.qs-i2 .qs-quad .q2{background:#6f8f3e}.qs-i2 .qs-quad .q3{background:#9a6a4a}
.qs-i2 .qs-quad>button.gd{background:linear-gradient(160deg,#f5d36b,#d99a1e)}
.qs-i2 .qs-quad>button:disabled{background:#cbbd9c;color:#8a7350}
.qs-i2 .qs-node.chest>button.qs-st,.qs-i2 .qs-node.chest.lock>button.qs-st{width:110px;height:100px;background:none;filter:drop-shadow(0 5px 4px rgba(0,0,0,.35))}.qs-i2 .qs-node.chest.lock>button.qs-st{filter:grayscale(.85) opacity(.7)}.qs-i2 .qs-node.chest>button.qs-st::after{display:none}
.qs-i2 .qs-node .vchip{background:#f6e7c1;border-color:#b8925a;color:#3b2a12}
.qs-i2 .qs-fp{height:46px}.qs-i2 .qs-fp svg{height:46px}
.qs-i2 .qs-dnode .qs-av:has(img) i{display:none}
.qs-i2 .qs-dnode>button.qs-st,.qs-i2 .qs-dnode.done>button.qs-st,.qs-i2 .qs-dnode.lock>button.qs-st{padding:11px}.qs-i2 .qs-dnode.cur>button.qs-st{padding:13px}
.qs-i2 .qs-dnode .qs-av{background:#f3e2b5}
.qs-i2 .qs-dnode .qs-av img{object-fit:cover;object-position:50% 50%}
/* dialogue coins: the character sits inside the coin; the coin (with its centre cut out, f-coin-o) is laid over it */
.qs-i2 .qs-dnode>button.qs-st,.qs-i2 .qs-dnode.done>button.qs-st,.qs-i2 .qs-dnode.lock>button.qs-st,.qs-i2 .qs-dnode.cur>button.qs-st{background:none;padding:0;position:relative}
.qs-i2 .qs-dnode>button.qs-st::before{content:"";position:absolute;inset:0;background:url(img/isl/f-coin-o.webp?v=1) center/100% 100% no-repeat;pointer-events:none;z-index:1}
.qs-i2 .qs-dnode .qs-av{position:absolute;inset:15%;width:auto;height:auto}
.qs-m2hw{position:relative;display:block;width:34px;height:34px;flex:none}.qs-m2hw img{width:34px;height:34px;object-fit:contain}
.qs-bars{position:absolute;inset:-2px -1px;pointer-events:none;border-radius:3px;background:repeating-linear-gradient(90deg,transparent 0 5px,#3b3b3b 5px 7.5px,#8d8d8d 7.5px 8.5px,transparent 8.5px 11px);box-shadow:inset 0 3px 0 #444,inset 0 -3px 0 #444}
.qs-m2cap .qs-bars{display:block;height:auto;margin:0;overflow:visible;background:repeating-linear-gradient(90deg,transparent 0 5px,#3b3b3b 5px 7.5px,#8d8d8d 7.5px 8.5px,transparent 8.5px 11px);box-shadow:inset 0 3px 0 #444,inset 0 -3px 0 #444}
.qs-m2capt .qs-bars{inset:-4% -6% -10%;background:repeating-linear-gradient(90deg,transparent 0 16%,#333 16% 20%,#888 20% 21.5%,transparent 21.5% 25%);box-shadow:inset 0 4px 0 #3a3a3a,inset 0 -4px 0 #3a3a3a}
.qs-i2 .qs-node.chest>button.qs-st svg{width:110px;height:100px}
.qs-wr{position:absolute;top:20px;width:48px;height:48px;border-radius:50%;border:3px solid #b8862f;background:radial-gradient(circle at 35% 30%,#fffaf0,#f1dfb4 70%);box-shadow:0 3px 5px rgba(0,0,0,.3);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:0;cursor:pointer;z-index:2}
.qs-wr span{font-size:20px;line-height:1}.qs-wr small{font:800 9px system-ui;color:#6b4500;margin-top:1px}
.qs-wr.done{border-color:#2f9e44}.qs-wr.done::after{content:"✓";position:absolute;top:-6px;inset-inline-end:-6px;width:20px;height:20px;border-radius:50%;background:#2f9e44;color:#fff;font:900 12px/20px system-ui;text-align:center}
.qs-wr:disabled{filter:grayscale(.9) opacity(.55);cursor:default}
.qs-acb{font:800 24px system-ui;direction:ltr}.qs-aic{font-size:36px;line-height:1}
.qs-i2 .wrap{display:flex;flex-direction:column}.qs-i2 .qs-path{order:1}.qs-i2 .qs-ib2{order:2;margin:14px 0 0}
`;
const st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

/* letters island: stages in a phonics order (letters that build words early), confusable letters apart */
const LST=[['s','a','t','p'],['i','n','m','d'],['g','o','c','k'],['e','u','r','h'],['b','f','l'],['j','v','w','y'],['x','q','z'],['b','d','p','q']];
const BOSS=7;
/* the island's stage order: a short-word reading stage after every ~8 letters learned */
/* k:'a' = letter lesson station (flip cards, listen/choose, upper/lower, first letter; lesson id 'qa-N' built by index.html buildAbc) right before letter stage N;
   k:'c' = letter-combos lesson (sh ch th ee oo ph, id 'qa-c') at the end of the island */
const SEQ=[{k:'a',s:0},{k:'l',s:0},{k:'a',s:1},{k:'l',s:1},{k:'r',r:0},{k:'m',m:0},{k:'a',s:2},{k:'l',s:2},{k:'a',s:3},{k:'l',s:3},{k:'r',r:1},{k:'m',m:1},{k:'a',s:4},{k:'l',s:4},{k:'a',s:5},{k:'l',s:5},{k:'r',r:2},{k:'m',m:2},{k:'a',s:6},{k:'l',s:6},{k:'r',r:3},{k:'m',m:3},{k:'a',s:7},{k:'l',s:7},{k:'c'}];
/* upper/lower-case matching stages: 4 games each, played in any order; letters = the ~8 taught just before */
const MSET=[['s','a','t','p','i','n','m','d'],['g','o','c','k','e','u','r','h'],['b','f','l','j','v','w','y'],['x','q','z','a','b','d','e','g','h','r']];
const MG=[{id:'lock',ic:'🔒',n:'מפתח למנעול'},{id:'rope',ic:'🪢',n:'חבלים בין ספינות'},{id:'bottle',ic:'🍾',n:'בקבוקים בים'},{id:'mem',ic:'🃏',n:'זיכרון אוצרות'}];
const mkey=(m,id)=>'qm-'+m+'-'+id;
const skey=x=>x.k==='l'?'ql-'+x.s:x.k==='a'?'qa-'+x.s:x.k==='c'?'qa-c':x.k==='r'?'qr-'+x.r:'qm-'+x.m;
/* the letter lessons joined the island in Dec 2026: a letter stage already passed (or the old ABC-module lessons for the same letters)
   counts its lesson station as done; a learner who had already finished the island gets the new combos station as done too (once, p.qmig2) */
const ABCG=['abcde','fghij','klmno','pqrst','uvwxyz'];
function qaFix(p){
 let ch=0;const set=k=>{if(!p.done[k]){p.done[k]=1;ch=1}};
 LST.forEach((ls,n)=>{if(p.done['ql-'+n]||ls.every(c=>ABCG.some((g,i)=>g.includes(c)&&p.done['a-'+i])))set('qa-'+n)});
 if(p.done['a-5'])set('qa-c');
 if(!p.qmig2){p.qmig2=1;ch=1;if(SEQ.every(x=>x.k==='a'||x.k==='c'||p.done[skey(x)]))set('qa-c')}
 if(ch)A.save();
}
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
/* unit islands: words → 4 word games → dialogue, twice, then sentences */
const WG=[{id:'scope',ic:'🔭',n:'משקפת'},{id:'cannon',ic:'⚓',n:'עוגן'},{id:'torn',ic:'🧩',n:'מפה קרועה'},{id:'wmem',ic:'🃏',n:'זיכרון'}];
const wkey=(ui,li,id)=>'qw-'+ui+'-'+li+(id?'-'+id:''),dkey=(ui,li)=>'qd-'+ui+'-'+li;
/* islands that have dialogues get the words-for-the-dialogue lesson and the dialogue; the others just words and games */
const hasDlg=ui=>!!((A.DLG||[])[ui]&&(A.DWORDS||[])[ui]);
const USEQ=ui=>(hasDlg(ui)?[['w',0],['g',0],['v',0],['d',0],['w',1],['g',1],['v',1],['d',1],['w',2]]:[['w',0],['g',0],['w',1],['g',1],['w',2]]).map(([k,li])=>({k,li,ui}));
const ukey=x=>x.k==='w'?x.ui+'-'+x.li:x.k==='v'?'dw-'+x.ui+'-'+x.li:x.k==='g'?wkey(x.ui,x.li):dkey(x.ui,x.li);
const halfW=(ui,li)=>{const u=U()[ui],h=Math.ceil(u.words.length/2);return li===0?u.words.slice(0,h):u.words.slice(h)};
const chOf=(ui,li)=>(A.CHARS||[])[ui*2+li]||{n:'Friend',he:'חבר',d:'',e:'🙂'};
const CHV='2'; /* bump when character pictures change */
const chImg=(ui,li,cls)=>{const C=chOf(ui,li);return `<span class="qs-av ${cls||''}"><i>${C.e}</i><img src="${A.root}img/ch/${ui*2+li}-h.webp?v=${CHV}" alt="" onerror="this.remove()"></span>`};
const chImgC=(ui,li)=>`<span class="qs-av"><img src="${A.root}img/ch/${ui*2+li}-c.webp?v=${CHV}" alt=""></span>`; /* centred head crop for the coin frame (new look) */
const cnt=(p,i)=>{const I=isl()[i];if(I.k==='abc')return[SEQ.filter(x=>p.done[skey(x)]).length,SEQ.length];const S=USEQ(I.ui);return[S.filter(x=>p.done[ukey(x)]).length,S.length]};
const core=(p,i)=>{const I=isl()[i];return I.k==='abc'?full(p,i):[0,1,2].every(li=>p.done[I.ui+'-'+li])};
const full=(p,i)=>{const[a,b]=cnt(p,i);return a===b};
const open=(p,i)=>i<=1||core(p,i-1)||cnt(p,i)[0]>0;
const curIsl=p=>{const L=isl();let c=L.findIndex((_,i)=>open(p,i)&&!full(p,i)&&!(i===0&&hasUnits(p)));if(c<0&&!full(p,0))c=0;return c};
const freed=p=>isl().filter((_,i)=>full(p,i)).length;

/* sounds: recorded letter clips (name + sound), with the app voice as a fallback */
const AV='6'; /* bump when a letter recording is replaced, so phones skip the cached copy */
let au=null;
function playL(l){try{speechSynthesis.cancel()}catch(e){}try{if(au)au.pause();au=new Audio(A.root+'audio/letters/'+l+'.mp3?v='+AV);const pr=au.play();if(pr&&pr.catch)pr.catch(()=>A.say(l.toUpperCase()))}catch(e){A.say(l.toUpperCase())}}
function preload(ls){ls.forEach(l=>{try{const a=new Audio();a.preload='auto';a.src=A.root+'audio/letters/'+l+'.mp3?v='+AV}catch(e){}})}
function gain(p,n){p.xp+=n;if(p.todayDate!==A.day()){p.todayDate=A.day();p.todayXp=0}p.todayXp+=n}

const Q={i:null,g:null,fx:null};

/* drawings */
const pin=(c,ok)=>`<svg class="qs-pin" viewBox="0 0 34 44" aria-hidden="true"><ellipse cx="17" cy="42" rx="7" ry="2" fill="rgba(0,0,0,.25)"/><path d="M17 1C8.7 1 2 7.5 2 15.6 2 26 17 41 17 41s15-15 15-25.4C32 7.5 25.3 1 17 1z" fill="${c}" stroke="#fff" stroke-width="2"/><path d="M9 9a10 10 0 0 1 8-4" stroke="rgba(255,255,255,.55)" stroke-width="2.5" fill="none" stroke-linecap="round"/><circle cx="17" cy="15.5" r="${ok?8:6}" fill="#fff"/>${ok?'<path d="M13 15.5l3 3 5-6" stroke="#b07d00" stroke-width="2.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>':''}</svg>`;
const palm=(x,y,sc=1,fl=0)=>`<g transform="translate(${x} ${y}) scale(${fl?-sc:sc} ${sc})"><path d="M0 0 C2 -16 -1 -30 -6 -44" stroke="#8d5a2b" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M-1 -6l5 1M0 -14l5 1M-1 -22l5 1M-3 -30l5 1" stroke="#6b4226" stroke-width="1.4"/><path d="M-6 -44 C-20 -52 -34 -48 -40 -38 C-28 -44 -16 -42 -6 -44Z M-6 -44 C4 -58 20 -58 30 -50 C18 -50 6 -48 -6 -44Z M-6 -44 C-12 -60 -26 -66 -34 -62 C-22 -58 -12 -52 -6 -44Z M-6 -44 C8 -48 18 -40 22 -28 C12 -36 2 -40 -6 -44Z" fill="#2f9e44"/><path d="M-6 -44 C-20 -52 -34 -48 -40 -38 M-6 -44 C4 -58 20 -58 30 -50" stroke="#237032" stroke-width="1.2" fill="none"/><circle cx="-5" cy="-42" r="3" fill="#6b4226"/><circle cx="-1" cy="-41" r="2.6" fill="#7a4b2a"/></g>`;
const hut=(x,y,c)=>`<g transform="translate(${x} ${y})"><rect x="-11" y="-12" width="22" height="14" fill="#c8915a"/><path d="M-11 -6h22M-11 -1h22" stroke="#a0703d" stroke-width="1"/><path d="M-16 -11 L0 -26 L16 -11Z" fill="${c}"/><path d="M-16 -11 L0 -26 L16 -11" stroke="rgba(0,0,0,.2)" stroke-width="1.5" fill="none"/><rect x="-3" y="-7" width="6" height="9" fill="#6b4226"/></g>`;
const flag=(x,y,c)=>`<g transform="translate(${x} ${y})"><path d="M0 0V-30" stroke="#5c3d1e" stroke-width="2.4" stroke-linecap="round"/><path d="M1 -30 Q10 -26 18 -29 Q14 -24 18 -19 Q10 -16 1 -20Z" fill="${c}"/></g>`;
function land(c,i,st){const s=i%3,f=st==='done';return `<svg class="qs-land" viewBox="0 0 200 128" aria-hidden="true"><ellipse cx="100" cy="100" rx="96" ry="22" fill="#bfefff" opacity=".45"/><ellipse cx="100" cy="98" rx="86" ry="18" fill="none" stroke="#fff" stroke-width="2" stroke-dasharray="10 8" opacity=".7"/><ellipse cx="100" cy="92" rx="80" ry="20" fill="#e9be62"/><ellipse cx="100" cy="88" rx="76" ry="18" fill="#f7d98b"/><path d="M38 88 C52 ${54+s*4} 148 ${48-s*3} 164 88 Z" fill="#40a35a"/><path d="M58 86 C74 ${64+s*3} 128 60 146 86Z" fill="#5cbf6f"/><path d="M70 74 q8 -6 16 0" stroke="#2f8a47" stroke-width="2" fill="none" opacity=".6"/>${s===0?hut(78,84,c):s===1?`<circle cx="80" cy="80" r="9" fill="${c}"/><path d="M72 80 q8 -10 16 0" fill="rgba(255,255,255,.35)"/>`:`<path d="M66 86 l10 -16 l10 16z" fill="#8a96a3"/><path d="M76 70 l-3 6 h6z" fill="#fff"/>`}${palm(132-s*24,84,.95,s%2)}${s===2?palm(150,88,.7,0):''}<ellipse cx="56" cy="92" rx="5" ry="2.2" fill="#fff" opacity=".7"/><path d="M118 96 l3 -3 3 3 3-3 3 3" stroke="#c99a3c" stroke-width="1.6" fill="none"/>${f?flag(108,62,'#f5b301'):''}</svg>`}
const fog=()=>`<svg class="qs-fog" viewBox="0 0 200 80" preserveAspectRatio="none" aria-hidden="true"><g fill="#e2e8f0"><ellipse cx="60" cy="48" rx="46" ry="20"/><ellipse cx="110" cy="38" rx="52" ry="26"/><ellipse cx="150" cy="50" rx="40" ry="18"/><ellipse cx="96" cy="58" rx="70" ry="16"/></g></svg>`;
const ship=()=>`<span class="qs-ship">${A.shipImg?A.shipImg():''}</span>`;
const compass=()=>`<svg class="qs-compass" viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="27" fill="rgba(255,248,230,.92)" stroke="#8b5a2b" stroke-width="2"/><circle cx="30" cy="30" r="21" fill="none" stroke="#c99a52" stroke-width="1" stroke-dasharray="2 3"/><path d="M30 7 L35 30 L30 53 L25 30Z" fill="#8b5a2b"/><path d="M30 7 L35 30 L25 30Z" fill="#e03131"/><path d="M7 30 L30 25 L53 30 L30 35Z" fill="#c99a52"/><circle cx="30" cy="30" r="3" fill="#fff" stroke="#8b5a2b"/><text x="30" y="6" font-size="7" font-weight="800" text-anchor="middle" fill="#8b5a2b" dy="-.5">N</text></svg>`;
const waves=(top,d)=>`<svg class="qs-wave" style="top:${top}px;animation-delay:${d}s" viewBox="0 0 400 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 7 q10 -6 20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0 t20 0" stroke="#fff" stroke-width="2" fill="none"/></svg>`;
const CV='3'; /* bump when the captain artwork changes */
const capSrc=f=>A.root+'img/'+f+'.webp?v='+CV;
const cageBars=(x0,x1,y0,y1,n)=>{let s='';for(let k=0;k<n;k++){const x=x0+(x1-x0)*(k+.5)/n;s+=`<rect x="${(x-1.8).toFixed(1)}" y="${y0}" width="3.6" height="${y1-y0}" rx="1.8" fill="#64748b" stroke="#334155" stroke-width=".8"/>`}return s+`<rect x="${x0-4}" y="${y0-5}" width="${x1-x0+8}" height="6" rx="3" fill="#475569" stroke="#1e293b" stroke-width=".8"/><rect x="${x0-4}" y="${y1-1}" width="${x1-x0+8}" height="6" rx="3" fill="#475569" stroke="#1e293b" stroke-width=".8"/>`};
function captain(fr,tot){const free=tot&&fr>=tot;return `<span class="qs-capf${free?' free':''}"><img src="${capSrc(free?'captain-happy-head':'captain-sad-head')}" alt="" width="72" height="72">${free?'':`<svg viewBox="0 0 72 72" aria-hidden="true">${cageBars(7.7,62.6,6,66,5)}</svg><img class="qs-hands" src="${capSrc('captain-sad-head-hands')}" alt="" width="72" height="72">`}</span>`}
function capIsland(fr,tot){const free=fr>=tot;return `<svg class="qs-land" viewBox="0 0 200 150" aria-hidden="true"><ellipse cx="100" cy="124" rx="96" ry="20" fill="#bfefff" opacity=".4"/><path d="M14 122 C24 80 60 54 100 50 C140 54 176 80 186 122Z" fill="#495057"/><path d="M30 122 C40 90 70 68 100 66 C130 68 160 90 170 122Z" fill="#6c757d"/><path d="M48 92 l8 -6 6 8 M140 88 l6 -8 8 6" stroke="#343a40" stroke-width="2" fill="none"/><ellipse cx="100" cy="122" rx="84" ry="12" fill="#e9be62"/><ellipse cx="100" cy="122" rx="30" ry="5" fill="rgba(0,0,0,.25)"/><image class="qs-capimg${free?' free':''}" href="${capSrc(free?'captain-happy':'captain-sad')}" x="${free?58:66}" y="${free?6:22}" width="${free?84:68}" height="${free?114:100}" preserveAspectRatio="xMidYMax meet"/>${free?flag(160,86,'#f5b301'):cageBars(53.35,145.05,16,124,7)+`<image class="qs-capimg" href="${capSrc('captain-sad-hands')}" x="66" y="22" width="68" height="100" preserveAspectRatio="xMidYMax meet"/>`}${free?'':'<path d="M24 30 l6 -18 l4 10 l6 -14" stroke="#ffd43b" stroke-width="3" fill="none" stroke-linejoin="round" opacity=".9"/>'}</svg>`}
function scene(){return `<svg class="qs-scene" viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" fill="#0b1d3a"/><circle cx="300" cy="36" r="16" fill="#fff3bf"/><circle cx="306" cy="31" r="14" fill="#0b1d3a"/><g fill="#fff" opacity=".8"><circle cx="40" cy="24" r="1.4"/><circle cx="90" cy="14" r="1"/><circle cx="150" cy="30" r="1.2"/><circle cx="230" cy="18" r="1"/><circle cx="340" cy="70" r="1.2"/></g><g fill="#334155"><ellipse cx="90" cy="46" rx="56" ry="18"/><ellipse cx="140" cy="38" rx="44" ry="20"/><ellipse cx="190" cy="50" rx="50" ry="16"/></g><path d="M150 54 l-10 22 h10 l-8 22 22 -30 h-11 l9 -14z" fill="#ffd43b"/><path d="M0 120 q30 -16 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V170 H0Z" fill="#0c4a6e"/><g transform="translate(232 82) rotate(12)"><path d="M28 0V40" stroke="#5c3d1e" stroke-width="3"/><path d="M29 4 Q48 14 44 34 L29 34Z" fill="#e9ecef"/><path d="M27 8 Q12 18 14 34 L27 34Z" fill="#dee2e6"/><path d="M0 38 H56 L48 52 H8Z" fill="#8b5a2b"/></g><path d="M10 132 C14 100 40 86 66 84 C92 86 116 100 120 132Z" fill="#334155"/><image href="${capSrc('captain-sad')}" x="44" y="58" width="44" height="72" preserveAspectRatio="xMidYMax meet"/>${cageBars(41.9,88.9,56,130,5)}<image href="${capSrc('captain-sad-hands')}" x="44" y="58" width="44" height="72" preserveAspectRatio="xMidYMax meet"/><path d="M0 140 q30 -14 60 0 t60 0 t60 0 t60 0 t60 0 t60 0 V170 H0Z" fill="#075985"/><path d="M20 132 q10 -6 20 0 M200 136 q12 -7 24 0 M300 128 q10 -6 20 0" stroke="#fff" stroke-width="2" fill="none" opacity=".5"/></svg>`}
const conn=(x1,x2)=>`<div class="qs-conn"><svg viewBox="-160 0 320 30" aria-hidden="true"><path d="M${x1} 0 C${x1} 16 ${x2} 14 ${x2} 30" stroke="#b07d3c" stroke-width="3.2" stroke-dasharray="1 8" stroke-linecap="round" fill="none" opacity=".75"/></svg></div>`;
/* footprints between stations (new island look): prints along the same curve, alternating left/right, pointing to the next station */
const connF=(x1,x2)=>{const H=46,P=(t)=>{const u=1-t;return[u*u*u*x1+3*u*u*t*x1+3*u*t*t*x2+t*t*t*x2,3*u*t*t*(H*.5)+3*u*u*t*(H*.5)+t*t*t*H]};let f='';
 [.14,.38,.62,.86].forEach((t,k)=>{const[a,b]=P(t),[c,d]=P(t+.02),ang=Math.atan2(d-b,c-a)*180/Math.PI-90,s=k%2?6:-6;
  f+=`<g transform="translate(${a.toFixed(1)} ${b.toFixed(1)}) rotate(${ang.toFixed(1)}) translate(${s} 0)"><ellipse cx="0" cy="0" rx="3.6" ry="5.6"/><ellipse cx="0" cy="-7.4" rx="2.6" ry="2.4"/></g>`});
 return `<div class="qs-conn qs-fp"><svg viewBox="-160 0 320 ${H}" aria-hidden="true"><g fill="#6b4422" opacity=".6">${f}</g></svg></div>`};

/* ---------- views ---------- */
function vStory(p){
 const kept=Object.keys(p.done||{}).length>0;
 return A.subHead('מפת המטמון',p.qintro?'qmap':'home')+`<div class="wrap"><div class="qs-story"><img class="qs-logo" src="${A.root}img/logo.webp?v=1" alt="Echo" width="240" height="122"><video class="qs-vid" src="${A.root}video/story.mp4?v=3" poster="${A.root}video/story-poster.jpg?v=3" playsinline controls preload="metadata"></video><h1>הקפטן נחטף!</h1><p>פיראטים חטפו את הקפטן של אקו ושטו איתו לאי רחוק. אקו צעק להם לחזור, אבל הם לא הבינו מילה בעברית.</p><p>כדי להציל את הקפטן צריך לחפש את המטמון באיים, לאסוף את חלקי המפה, ולהגיע אליו. בכל אי מחכות תיבות אוצר, ובכל תיבה יש עוד רמז.</p><p>ומה המפתח לכל תיבה? <b>אנגלית.</b></p>${kept?'<div class="qs-kept">✓ המסלול הישן הפך למפת אוצר, וכל ההתקדמות שלך נשמרה. איים שכבר השלמת מסומנים בסיכת זהב.</div>':''}</div><button class="btn sun" style="margin-top:16px" data-a="q:intro">${p.qintro?'חזרה למפה':'יוצאים למסע!'}</button></div>`;
}
/* new map (EchoAPI.nl(): the new look switch): parchment treasure map on the desk, route goes bottom → top, captain's island at the top, a parchment card with "המשך במסע" fixed at the bottom */
const IV='1'; /* bump when img/isl changes */
function vMap2(p){
 const L=isl(),fr=freed(p),cur=curIsl(p),R=A.root,blocks=[];
 const link=(i,end)=>`<div class="qs-link"><svg viewBox="0 0 100 ${end?38:34}" preserveAspectRatio="none" aria-hidden="true"><path d="${end?(L.length%2?'M65 0 C65 22 50 16 50 38':'M35 0 C35 22 50 16 50 38'):(i%2?'M65 0 C65 20 35 14 35 34':'M35 0 C35 20 65 14 65 34')}" stroke="#e03131" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round" fill="none" vector-effect="non-scaling-stroke" opacity=".85"/></svg></div>`;
 L.forEach((I,i)=>{
  const[a,b]=cnt(p,i),f=a===b,o=open(p,i),c=i===cur,side=i%2?'r':'';
  const gs=i?(A.SHIPAT||{})[i-1]:null;
  const deco=n=>`<img class="qs-m2deco ${n%2?'l':'r'}" src="${R}img/isl/${14+n%3}.webp?v=${IV}" alt="" aria-hidden="true">`;
 if(i)blocks.push(gs!=null?link(i).replace('class="qs-link"','class="qs-link sh"').replace('</svg>',`</svg><button class="qs-gship${(p.stk||{})[gs]?'':' gray'}" data-a="gship" data-v="${gs}" aria-label="ספינת דקדוק: ${A.esc(A.GRAM[gs].t)}">${ship()}</button>`):(i%2?link(i):link(i).replace('</svg>','</svg>'+deco(i/2|0))));
  blocks.push(`<div class="qs-row ${side}"><div class="qs-isl${f?' done':''}${c?' cur':''}${o?'':' lock'}">${f?'<span class="qs-m2seal" aria-hidden="true">✓</span>':''}<button data-a="q:isle" data-v="${i}" aria-label="${A.esc(I.t)}${f?', הושלם':o?'':', נעול'}"><img class="qs-m2img" src="${R}img/isl/${Math.min(i+1,12)}.webp?v=${IV}" alt="">${o?'':fog()+'<span class="qs-m2lock">🔒</span>'}</button>${c?`<span class="qs-echo">${A.mascot(50,'happy')}</span>`:''}<b>${A.esc(I.t)}</b><small>${f?'✓ הושלם':o?`${a}/${b}`:'נעול'}</small></div></div>`);
 });
 const all=fr>=L.length;
 blocks.push(link(0,1));
 blocks.push(`<div class="qs-row c"><div class="qs-isl qs-capisl${all?' done':''}"><span class="qs-m2capw"><img class="qs-m2img" src="${R}img/isl/13.webp?v=${IV}" alt=""><span class="qs-m2capt"><img src="${R}img/${all?'captain-happy-head':'captain-sad-head'}.webp?v=${CV}" alt="">${all?'':'<i class="qs-bars"></i>'}</span></span><b>אי הקפטן</b><small>${all?'🎉 הקפטן חופשי!':'הקפטן מחכה כאן'}</small></div></div>`);
 const pct=Math.round(fr/L.length*100);
 let h=`<div class="qs-m2"><div class="qs-m2top"><button class="qs-m2x" data-a="go" data-v="home" aria-label="חזרה למסך הראשי"></button><button class="qs-m2j" data-a="go" data-v="journal" aria-label="ספר המסע: יומן הקפטן"><img src="${R}img/journal.webp?v=1" alt=""></button><button class="qs-m2cap" data-a="q:story" aria-label="לצפות שוב בסיפור של הקפטן"><span class="qs-m2hw"><img src="${R}img/${all?'captain-happy-head':'captain-sad-head'}.webp?v=${CV}" alt="">${all?'':'<i class="qs-bars"></i>'}</span><span style="flex:1;min-width:0">${all?'הקפטן חופשי!':`${fr}/${L.length} איים`}<i><i style="width:${pct}%"></i></i></span></button><span class="qs-m2st"><img src="${R}img/home/buoy.webp?v=1" alt="">${p.hearts}</span><span class="qs-m2st"><img src="${R}img/home/coins.webp?v=1" alt="">${A.bal?A.bal(p):p.xp}</span></div>`;
 h+=`<div class="qs-m2map"><div class="qs-sea">${compass()}${blocks.reverse().join('')}</div></div>`;
 if(cur>=0){const I=L[cur],[a,b]=cnt(p,cur);
  const dots=I.k==='u'?[0,1,2].map(li=>`<i class="${p.done[I.ui+'-'+li]?'on':''}"></i>`).join('')+'<span>שיעורים</span>':`<span>${a}/${b} שלבים</span>`;
  h+=`<div class="qs-m2card"><h3>${A.esc(I.t)}</h3><div class="qs-m2dots">${dots}</div><button class="btn sun" data-a="q:isle" data-v="${cur}">${a?'המשך במסע':'יוצאים לאי'}</button></div>`}
 return h+`</div>`;
}
function vMap(){
 const p=P();
 if(!p.qmig)migrate(p);
 if(Q.story){Q.story=0;return vStory(p)}
 if(!p.qintro)return vStory(p);
 if(A.nl&&A.nl())return vMap2(p);
 const L=isl(),fr=freed(p),cur=curIsl(p);
 let h=A.subHead('מפת המטמון','home',`<button class="ib qs-jbtn" data-a="go" data-v="journal" aria-label="ספר המסע: יומן הקפטן"><img src="${A.root}img/journal.webp?v=1" alt="" width="38" height="38"></button><span class="stat" title="לבבות">${A.IC.heart}${p.hearts}</span>`)+`<div class="wrap">`;
 h+=`<button class="qs-cap" data-a="q:story" aria-label="לצפות שוב בסיפור של הקפטן">${captain(fr,L.length)}<div><b>${fr>=L.length?'הקפטן חופשי! 🎉':'הצילו את הקפטן'}</b><small>${fr} מתוך ${L.length} איים הושלמו</small><div class="qs-bar"><i style="width:${Math.round(fr/L.length*100)}%"></i></div></div><span class="qs-capmore">▶ הסיפור</span></button>`;
 h+=`<div class="qs-sea">${compass()}${waves(120,0)}${waves(420,-2)}${waves(760,-4)}${waves(1100,-1)}${waves(1450,-3)}`;
 L.forEach((I,i)=>{
  const[a,b]=cnt(p,i),f=a===b,o=open(p,i),c=i===cur,side=i%2?'r':'';
  const gs=i?(A.SHIPAT||{})[i-1]:null;
  if(i)h+=`<div class="qs-link${gs!=null?' sh':''}"><svg viewBox="0 0 100 34" preserveAspectRatio="none" aria-hidden="true"><path d="${i%2?'M65 0 C65 20 35 14 35 34':'M35 0 C35 20 65 14 65 34'}" stroke="#e03131" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round" fill="none" vector-effect="non-scaling-stroke" opacity=".85"/></svg>${gs!=null?`<button class="qs-gship${(p.stk||{})[gs]?'':' gray'}" data-a="gship" data-v="${gs}" aria-label="ספינת דקדוק: ${A.esc(A.GRAM[gs].t)}">${ship()}</button>`:''}</div>`;
  const pc=f?'#f5b301':c?'#e5484d':o?'#3b82f6':'#9ca3af';
  h+=`<div class="qs-row ${side}"><div class="qs-isl${f?' done':''}${c?' cur':''}${o?'':' lock'}">${c?`<span class="qs-here">${a?'ממשיכים כאן':'מתחילים כאן'}</span>`:''}<button data-a="q:isle" data-v="${i}" aria-label="${A.esc(I.t)}${f?', הושלם':o?'':', נעול'}">${pin(pc,f)}${land(I.c,i,f?'done':'')}${o?'':fog()}</button>${c?`<span class="qs-echo">${A.mascot(54,'happy')}</span>`:''}<b>${A.esc(I.t)}</b><small>${f?'✓ הושלם':o?`${a}/${b}`:'🔒 נעול'}</small></div></div>`;
 });
 const all=fr>=L.length;
 h+=`<div class="qs-link"><svg viewBox="0 0 100 38" preserveAspectRatio="none" aria-hidden="true"><path d="${L.length%2?'M65 0 C65 22 50 16 50 38':'M35 0 C35 22 50 16 50 38'}" stroke="#e03131" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round" fill="none" vector-effect="non-scaling-stroke" opacity=".85"/></svg></div>`;
 h+=`<div class="qs-row c"><div class="qs-isl qs-capisl${all?' done':''}">${capIsland(fr,L.length)}<b>אי הקפטן</b><small>${all?'🎉 הקפטן חופשי!':'הקפטן מחכה כאן'}</small></div></div>`;
 return h+`</div></div>`;
}
function vIsle(){
 const p=P();if(!p.qintro)return vMap();
 const L=isl();if(Q.i==null||Q.i<0||Q.i>=L.length)Q.i=curIsl(p);
 const i=Q.i,I=L[i];
 const nl=A.nl&&A.nl(),cn=nl?connF:conn;
 let h=nl?`<div class="qs-i2"><div class="qs-m2top"><button class="qs-m2x" data-a="go" data-v="qmap" aria-label="חזרה למפה"></button><h1 class="qs-i2t">${A.esc(I.t)}</h1><span class="qs-m2st"><img src="${A.root}img/home/buoy.webp?v=1" alt="">${p.hearts}</span></div><div class="wrap"><div class="qs-ib2"><img src="${A.root}img/isl/${Math.min(i+1,12)}.webp?v=${IV}" alt=""><div><h2>${A.esc(I.t)}</h2><p>${A.esc(I.d)}</p><span class="qs-prog">${cnt(p,i)[0]}/${cnt(p,i)[1]} שלבים</span>${I.tip?`<details><summary>${A.IC.bulb} טיפ לדוברי עברית</summary><p>${A.bidi(I.tip)}</p></details>`:''}</div></div><div class="qs-path">`:A.subHead(A.esc(I.t),'qmap',`<span class="stat" title="לבבות">${A.IC.heart}${p.hearts}</span>`)+`<div class="wrap"><div class="qs-ib" style="--c:${I.c}"><div class="qs-ibart">${land(I.c,i,full(p,i)?'done':'')}</div><div class="qs-ibtx"><h2>${A.esc(I.t)}</h2><p>${A.esc(I.d)}</p><span class="qs-prog">${cnt(p,i)[0]}/${cnt(p,i)[1]} שלבים</span>${I.tip?`<details><summary>${A.IC.bulb} טיפ לדוברי עברית</summary><p>${A.bidi(I.tip)}</p></details>`:''}</div></div><div class="qs-path"><span class="qs-deco" style="top:14px;right:14px">🐚</span><span class="qs-deco" style="top:46%;left:12px">⭐</span><span class="qs-deco" style="bottom:60px;right:18px">🦀</span>`;
 const X=nl?[0,-26,0,26]:[0,-56,0,56];
 if(I.k==='abc'){
  const nx=SEQ.findIndex(x=>!p.done[skey(x)]);
  SEQ.forEach((S,j)=>{const d=!!p.done[skey(S)],c=j===nx,o=d||j<=nx||nx<0,x=X[j%4],rd=S.k==='r',ls=rd?null:LST[S.s];
   if(j)h+=cn(X[(j-1)%4],x);
   if(S.k==='a'||S.k==='c'){const cb=S.k==='c',UL=cb?'':LST[S.s].map(l=>l.toUpperCase()).join(' ');
    h+=`<div class="qs-node qs-anode${d?' done':c?' cur':o?'':' lock'}" style="--x:${x}px;--c:#e8590c">${c?`<span class="qs-tag">${j?'ממשיכים כאן':'מתחילים כאן'}</span><span class="qs-echo n">${A.mascot(58,'happy')}</span>`:''}${!d&&o?'<span class="qs-x">✕</span>':''}<button class="qs-st" data-a="start" data-v="${skey(S)}" ${o?'':'disabled'} aria-label="${cb?'שיעור צירופי אותיות':'שיעור האותיות '+UL}${d?', הושלם':o?'':', נעול'}">${d?A.IC.check:!o?A.IC.lock:cb?'<bdi class="qs-acb">sh</bdi>':'<span class="qs-aic">🃏</span>'}</button><span class="qs-lab">${cb?'צירופי אותיות':`שיעור: <bdi class="en">${UL}</bdi>`}</span></div>`;return}
   const wg=S.k==='l'?A.wrGlyphs(LST[S.s]):[],wd=wg.length&&wg.every(g=>p.wr&&p.wr.done&&p.wr.done[g]),
    wb=wg.length?`<button class="qs-wr${wd?' done':''}" style="${x<0?'left':'right'}:calc(50% + 50px)" data-a="q:wr" data-v="${S.s}" ${o?'':'disabled'} aria-label="בונוס: כתיבת האותיות ${LST[S.s].join(' ')}${wd?', הושלם':''}"><span>✍️</span><small>בונוס</small></button>`:'';
   if(S.k==='m'){h+=`<div class="qs-node qs-mnode${d?' done':c?' cur':o?'':' lock'}" style="--x:${x}px">${c?`<span class="qs-tag">ממשיכים כאן</span><span class="qs-echo n">${A.mascot(58,'happy')}</span>`:''}<div class="qs-quad" role="group" aria-label="אות גדולה ואות קטנה: 4 משחקים">${MG.map((G,gi)=>{const gd=!!p.done[mkey(S.m,G.id)];return `<button class="q${gi}${gd?' gd':''}" data-a="q:mg" data-v="${S.m}:${G.id}" ${o?'':'disabled'} aria-label="${G.n}${gd?', הושלם':''}"><span>${gd?`<em class="qs-qic">${G.ic}</em><b class="qs-qck">✓</b>`:G.ic}</span></button>`}).join('')}<i class="qs-quadc">${o?`<bdi>Aa</bdi>`:A.IC.lock}</i></div><span class="qs-lab">אות גדולה וקטנה <small>${MG.filter(G=>p.done[mkey(S.m,G.id)]).length}/4</small></span></div>`;return}
   h+=`<div class="qs-node${d?' done':c?' cur':o?'':' lock'}${rd?' rd':''}" style="--x:${x}px;--c:${rd?'#7048e8':I.c}">${c?`<span class="qs-tag">${j?'ממשיכים כאן':'מתחילים כאן'}</span><span class="qs-echo n">${A.mascot(58,'happy')}</span>`:''}${!d&&o?'<span class="qs-x">✕</span>':''}<button class="qs-st" data-a="${rd?'q:read':'q:let'}" data-v="${rd?S.r:S.s}" ${o?'':'disabled'} aria-label="${rd?'קריאת מילים':'האותיות '+ls.join(' ')}">${d?A.IC.check:!o?A.IC.lock:rd?'📖':(S.s===BOSS?'⚔️':ls.join(''))}</button><span class="qs-lab">${rd?'קריאת מילים קצרות':S.s===BOSS?'שלב בוס: b d p q':'האותיות '+`<bdi class="en">${ls.join(' ')}</bdi>`}</span>${wb}</div>`});
  const all=nx<0,op=!!(p.qchest&&p.qchest[0]);
  h+=cn(X[(SEQ.length-1)%4],0)+`<div class="qs-node chest${all&&!op?' ready':''}${all?'':' lock'}" style="--x:0px"><button class="qs-st" data-a="q:big" data-v="0" ${all&&!op?'':'disabled'} aria-label="תיבת האי">${A.chestSvg(op)}</button><span class="qs-lab">${op?'נפתחה':all?'פתחו את תיבת האי!':'תיבת האי'}</span></div>`;
 }else{
  const ui=I.ui,S=USEQ(ui),nx=S.findIndex(x=>!p.done[ukey(x)]),io=open(p,i);
  S.forEach((x,j)=>{const key=ukey(x),d=!!p.done[key],c=io&&j===nx,o0=d||(io&&(nx<0||j<=nx||(j>0&&!!p.done[ukey(S[j-1])]))),o=o0,xx=X[j%4];
   if(j)h+=cn(X[(j-1)%4],xx);
   const tag=c?`<span class="qs-tag">${Object.keys(p.done).length?'ממשיכים כאן':'מתחילים כאן'}</span><span class="qs-echo n">${A.mascot(58,'happy')}</span>`:'';
   if(x.k==='g'){const n=WG.filter(G=>p.done[wkey(ui,x.li,G.id)]).length;
    h+=`<div class="qs-node qs-mnode${d?' done':c?' cur':o?'':' lock'}" style="--x:${xx}px">${tag}<div class="qs-quad" role="group" aria-label="משחקי מילים: 4 משחקים">${WG.map((G,gi)=>{const gd=!!p.done[wkey(ui,x.li,G.id)];return `<button class="q${gi}${gd?' gd':''}" data-a="q:wg" data-v="${ui}:${x.li}:${G.id}" ${o?'':'disabled'} aria-label="${G.n}${gd?', הושלם':''}"><span>${gd?`<em class="qs-qic">${G.ic}</em><b class="qs-qck">✓</b>`:G.ic}</span></button>`}).join('')}<i class="qs-quadc">${o?'🗝️':A.IC.lock}</i></div><span class="qs-lab">משחקי מילים <small>${n}/4</small></span></div>`;return}
   if(x.k==='d'){const C=chOf(ui,x.li),o=o0||!!A.DEV;
    h+=`<div class="qs-node qs-dnode${d?' done':c?' cur':o?'':' lock'}" style="--x:${xx}px;--c:${I.c}">${tag}<button class="qs-st" data-a="q:dlg" data-v="${ui}:${x.li}" ${o?'':'disabled'} aria-label="שיחה עם ${C.he}${d?', הושלם':''}">${nl?chImgC(ui,x.li):chImg(ui,x.li)}${d?`<b class="qs-dck">${A.IC.check}</b>`:o?'':`<b class="qs-dck lk">${A.IC.lock}</b>`}</button><span class="qs-lab">💬 שיחה עם ${A.esc(C.he)}</span></div>`;return}
   const id=key,lab=x.k==='v'?'מילים לשיחה':A.LABS[x.li];
   h+=`<div class="qs-node${d?' done':c?' cur':o?'':' lock'}" style="--x:${xx}px;--c:${x.k==='v'?'#7048e8':I.c}">${tag}${!d&&o?'<span class="qs-x">✕</span>':''}<button class="qs-st" data-a="start" data-v="${id}" ${o?'':'disabled'} aria-label="${lab}${d?', הושלם':o?'':', נעול'}">${d?A.IC.check:o?A.IC.star:A.IC.lock}</button><span class="qs-lab">${lab}</span><button class="vchip" data-a="vocab" data-v="${id}">${A.IC.list.replace('width="24" height="24"','width="16" height="16"')}אוצר מילים</button></div>`});
  const ud=nx<0,op=!!(p.chest&&p.chest[ui]),cx=nl?0:X[S.length%4];
  h+=cn(X[(S.length-1)%4],cx)+`<div class="qs-node chest${ud&&!op?' ready':''}${ud||op?'':' lock'}" style="--x:${cx}px"><button class="qs-st" data-a="chest" data-v="${ui}" ${ud&&!op?'':'disabled'} aria-label="תיבת אוצר${op?', נפתחה':ud?', מוכנה לפתיחה':', נעולה'}">${A.chestSvg(op)}</button><span class="qs-lab">${op?'נפתחה':ud?'פתחו אותי!':'תיבת האוצר'}</span></div>`;
 }
 return h+`</div></div>`+(nl?'</div>':'');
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
 if(g.type==='m'&&g.step!=='chest')return vMatch(g);
 if(g.type==='w'&&g.step!=='chest')return vWord(g);
 if(g.type==='d'&&g.step!=='chest')return vDlg(g);
 const pct=g.type!=='l'?100:Math.round(stepNo(g)/steps(g)*100);
 let h=(A.nl&&A.nl()?A.seaHead('q:quit',g.type!=='l'?1:stepNo(g),g.type!=='l'?1:steps(g)):`<div class="ltop"><button class="x" data-a="q:quit" aria-label="יציאה">${A.IC.close}</button><div class="bar"><i style="width:${pct}%"></i></div></div>`)+`<div class="wrap">`;
 if(g.step==='learn'){
  const l=g.ls[g.k],[w,e,he]=EX[l];
  h+=`<div class="qs-card qs-parch"><div class="qs-big"><span class="qs-L">${l.toUpperCase()} ${l}</span><button class="qs-spk" data-a="q:pl" data-v="${l}" aria-label="להשמיע את האות">${A.IC.spk}</button></div><div class="qs-ex"><div class="qs-em">${e}</div><div class="qs-word">${[...w].map(ch=>ch===' '?'<span class="qs-gap"></span>':`<button class="qs-ch${ch===l?' hit':''}" data-a="q:pl" data-v="${ch}">${ch}</button>`).join('')}<button class="qs-spk sm" data-a="q:sw" data-v="${w}" aria-label="להשמיע את המילה">${A.IC.spk}</button></div><div class="qs-he">${he}</div><p class="qs-hint">לחצו על כל אות כדי לשמוע אותה, ועל הרמקול כדי לשמוע את כל המילה</p></div></div><button class="btn sun" style="margin-top:16px" data-a="q:next">${g.k<g.ls.length-1?'לאות הבאה':'לחפש את האותיות בחוף!'}</button>`;
 }else if(g.step==='dig'){
  const R=g.rounds[g.r];if(!g.tiles)mkTiles(g);
  h+=R.show?`<div class="qs-ask"><span>חפרו את כל ה-<bdi class="en">${R.t}</bdi></span><button class="qs-spk sm" data-a="q:pl" data-v="${R.t}" aria-label="להשמיע שוב">${A.IC.spk}</button></div>`:`<div class="qs-ask">🎧 איזו אות שמעתם? חפרו אותה<button class="qs-spk" data-a="q:pl" data-v="${R.t}" aria-label="להשמיע שוב">${A.IC.spk}</button></div>`;
  h+=`<div class="qs-beach"><div class="qs-surf"></div><span class="qs-deco" style="top:16px;left:10px">🐚</span><span class="qs-deco" style="bottom:8px;right:10px">⭐</span><div class="qs-grid">${g.tiles.map((t,j)=>`<button class="${t.d?'dug':''}${Q.fx===j?' bad':''}" data-a="q:dig" data-v="${j}" ${t.d?'disabled':''} aria-label="${t.d?'נחפר':t.l}">${t.l}</button>`).join('')}</div><div class="qs-coins">${Array.from({length:R.n},(_,j)=>`<span class="${j<g.found?'on':''}"></span>`).join('')}</div></div><p class="qs-hint" style="text-align:center">סבב ${g.r+1} מתוך ${g.rounds.length}</p>`;
 }else{
  const pts=10+(g.miss?0:5);
  h+=`<div class="qs-win">${g.opened?A.mascot(90,'happy'):''}<h1>${g.opened?'עוד חלק מהמפה!':'מצאתם תיבת אוצר!'}</h1><button class="qs-chest${g.opened?'':' shut'}" data-a="q:open" ${g.opened?'disabled':''} aria-label="לפתוח את התיבה">${A.chestSvg(g.opened)}</button>${g.opened?`<span class="qs-pts">+${pts} נקודות${g.miss?'':' · בונוס בלי טעויות'}</span><p>הקפטן קרוב יותר</p><p class="qs-hint">חוזרים לאי…</p>`:'<p>לחצו על התיבה כדי לפתוח</p>'}</div>`;
 }
 return h+'</div>';
}


/* ---------- upper/lower-case matching games ---------- */
const UP=l=>l.toUpperCase();
const keySvg=l=>`<svg viewBox="0 0 60 110" aria-hidden="true"><circle cx="30" cy="28" r="24" fill="#ffd43b" stroke="#b8860b" stroke-width="3"/><circle cx="30" cy="28" r="15" fill="#fff8e6" stroke="#e0a800" stroke-width="2"/><rect x="25" y="50" width="10" height="54" rx="4" fill="#ffd43b" stroke="#b8860b" stroke-width="3"/><path d="M35 78h12v8H35M35 92h9v8h-9" fill="#ffd43b" stroke="#b8860b" stroke-width="3"/><text x="30" y="37" text-anchor="middle" font-size="26" font-weight="900" fill="#7a4b14" font-family="Georgia,serif">${l}</text></svg>`;
function pick(arr,n){return shuffle(arr).slice(0,n)}
function newMatch(m,id){
 const L=MSET[m],g={type:'m',m,id,key:mkey(m,id),step:'play',miss:0,opened:false,r:0};
 if(id==='lock'){g.rounds=pick(L,5).map(t=>({t,opts:shuffle([t].concat(pick(L.filter(x=>x!==t),3)))}));g.n=5}
 if(id==='rope'){const ls=pick(L,5);g.up=shuffle(ls);g.lo=shuffle(ls);g.pairs={};g.sel=null}
 if(id==='bottle'){g.n=10;g.rounds=Array.from({length:10},()=>{const t=L[Math.floor(Math.random()*L.length)];return {t,opts:shuffle([t].concat(pick(L.filter(x=>x!==t),3)))}})}
 if(id==='mem'){const ls=pick(L,6);g.cards=shuffle(ls.flatMap(l=>[{l,u:1},{l,u:0}])).map(c=>({...c,o:0,d:0}));g.open=[];g.flips=0}
 preload(L);return g;
}
function vMatch(g){
 const G=MG.find(x=>x.id===g.id);let pct=0,h='';
 if(g.id==='lock'||g.id==='bottle')pct=Math.round(g.r/g.n*100);
 if(g.id==='rope')pct=Math.round(Object.keys(g.pairs).length/5*100);
 if(g.id==='mem')pct=Math.round(g.cards.filter(c=>c.d).length/12*100);
 h=(A.nl&&A.nl()?A.seaHead('q:quit',Math.round(pct/10),10,`<span class="qs-gic" aria-hidden="true">${G.ic}</span>`):`<div class="ltop"><button class="x" data-a="q:quit" aria-label="יציאה">${A.IC.close}</button><div class="bar"><i style="width:${pct}%"></i></div><span class="qs-gic" aria-hidden="true">${G.ic}</span></div>`)+`<div class="wrap">`;
 if(g.id==='lock'){const R=g.rounds[g.r];
  h+=`<div class="qs-ask">איזה מפתח פותח את <bdi class="en">${UP(R.t)}</bdi>?</div><div class="qs-lockbox"><div class="qs-lchest">${A.chestSvg(false)}<span class="qs-plate"><bdi>${UP(R.t)}</bdi></span></div></div><div class="qs-keys">${R.opts.map((o,j)=>`<button class="qs-key" data-a="q:mkey" data-v="${j}" aria-label="מפתח ${o}">${keySvg(o)}</button>`).join('')}</div><p class="qs-hint" style="text-align:center">תיבה ${g.r+1} מתוך ${g.n}</p>`;
 }else if(g.id==='rope'){
  const done=Object.keys(g.pairs).length===5;
  h+=`<div class="qs-ask">${done?'כל הצי מחובר! ⛵':'חברו כל ספינה לסירה עם אותה אות'}</div><div class="qs-ropes${done?' sail':''}"><svg class="qs-ropesvg" aria-hidden="true"></svg><div class="qs-col">${g.up.map(l=>`<button class="qs-boat big${g.pairs[l]?' ok':''}${g.sel&&g.sel.u&&g.sel.l===l?' sel':''}" data-a="q:rope" data-v="u:${l}" data-l="u${l}" ${g.pairs[l]?'disabled':''}><span class="qs-sail">⛵</span><b><bdi>${UP(l)}</bdi></b></button>`).join('')}</div><div class="qs-col">${g.lo.map(l=>`<button class="qs-boat${g.pairs[l]?' ok':''}${g.sel&&!g.sel.u&&g.sel.l===l?' sel':''}" data-a="q:rope" data-v="l:${l}" data-l="l${l}" ${g.pairs[l]?'disabled':''}><span class="qs-sail">🛶</span><b><bdi>${l}</bdi></b></button>`).join('')}</div></div><p class="qs-hint" style="text-align:center">לחצו על ספינה ואז על הסירה שמתאימה לה</p>`;
 }else if(g.id==='bottle'){const R=g.rounds[g.r],dur=Math.max(4,7.5-g.r*.4);
  h+=`<div class="qs-ask">תפסו את הבקבוק של <bdi class="en">${UP(R.t)}</bdi> <span class="qs-flag">🏴‍☠️</span></div><div class="qs-bsea" style="--dur:${dur}s">${R.opts.map((o,j)=>`<button class="qs-bottle" data-a="q:bot" data-v="${j}" style="top:calc(${j} * (100% - 130px) / 3 + 8px);animation-delay:${(-j*dur/4-Math.random()*.8).toFixed(2)}s;${j%2?'animation-direction:reverse;':''}" aria-label="בקבוק ${o}"><span>🍾</span><b><bdi>${o}</bdi></b></button>`).join('')}<div class="qs-bwave"></div></div><p class="qs-hint" style="text-align:center">סבב ${g.r+1} מתוך ${g.n}</p>`;
 }else{
  h+=`<div class="qs-ask">מצאו זוגות: אות גדולה ואותה אות קטנה</div><div class="qs-mem">${g.cards.map((c,j)=>`<button class="qs-mcard${c.o||c.d?' op':''}${c.d?' dn':''}" data-a="q:mem" data-v="${j}" ${c.d?'disabled':''} aria-label="${c.o||c.d?(c.u?UP(c.l):c.l):'קלף הפוך'}"><span class="b">🧭</span><span class="f"><bdi>${c.u?UP(c.l):c.l}</bdi></span></button>`).join('')}</div>`;
 }
 return h+'</div>';
}
function mWin(g){g.step='chest';A.render(true)}
function drawRopes(){
 const g=Q.g;if(!g||g.id!=='rope')return;const box=document.querySelector('.qs-ropes'),svg=document.querySelector('.qs-ropesvg');if(!box||!svg)return;
 const B=box.getBoundingClientRect();svg.setAttribute('viewBox',`0 0 ${B.width} ${B.height}`);
 svg.innerHTML=Object.keys(g.pairs).map(l=>{const a=box.querySelector(`[data-l="u${l}"]`),b=box.querySelector(`[data-l="l${l}"]`);if(!a||!b)return'';const r1=a.getBoundingClientRect(),r2=b.getBoundingClientRect();const x1=r1.left-B.left,y1=r1.top-B.top+r1.height/2,x2=r2.right-B.left,y2=r2.top-B.top+r2.height/2;return `<path d="M${x1} ${y1} C${(x1+x2)/2} ${y1+18} ${(x1+x2)/2} ${y2+18} ${x2} ${y2}" stroke="#8b5a2b" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 7"/><path d="M${x1} ${y1} C${(x1+x2)/2} ${y1+18} ${(x1+x2)/2} ${y2+18} ${x2} ${y2}" stroke="#c99a52" stroke-width="2" fill="none"/>`}).join('');
}
/* a wrong bottle shatters and floats back in with a different letter */
function smashBottle(g,b,j){
 if(b.classList.contains('smash'))return;b.classList.add('smash');b.disabled=true;
 const sea=b.parentNode,br=b.getBoundingClientRect(),sr=sea.getBoundingClientRect(),cx=br.left-sr.left+br.width/2,cy=br.top-sr.top+br.height/3;
 for(let k=0;k<9;k++){const s=document.createElement('i');s.className='qs-shard';const a=Math.random()*Math.PI*2,d=30+Math.random()*40;s.style.cssText=`left:${cx}px;top:${cy}px;--dx:${Math.cos(a)*d}px;--dy:${Math.sin(a)*d}px;--r:${Math.random()*360}deg;background:${k%3?'#69db7c':'#c3fae8'}`;sea.appendChild(s);setTimeout(()=>s.remove(),700)}
 setTimeout(()=>{if(Q.g!==g)return;const R=g.rounds[g.r],L=MSET[g.m],used=R.opts;
  const pool=L.filter(x=>x!==R.t&&!used.includes(x)),nl=pool.length?pool[Math.floor(Math.random()*pool.length)]:L.find(x=>x!==R.t)||R.opts[j];
  R.opts[j]=nl;const lb=b.querySelector('b bdi');if(lb)lb.textContent=nl;b.setAttribute('aria-label','בקבוק '+nl);
  b.classList.remove('smash');b.disabled=false;b.style.animationDelay='0s';b.style.animation='none';void b.offsetWidth;b.style.animation='';},650);
}
function shakeEl(b){try{b.classList.remove('bad');void b.offsetWidth;b.classList.add('bad')}catch(e){}}
function actMatch(a,v,b,g,p){
 if(a==='mkey'){const R=g.rounds[g.r],o=R.opts[+v];
  if(o===R.t){g.okn=(g.okn||0)+1;playL(o);A.beep(true);b.classList.add('ok');const ch=document.querySelector('.qs-lchest');if(ch){ch.innerHTML=A.chestSvg(true);try{const[x,y]=A.mid(ch);A.burst(x,y,24,.8)}catch(e){}}
   setTimeout(()=>{if(Q.g!==g)return;g.r++;if(g.r>=g.n)mWin(g);else A.render(false)},850)}
  else{g.miss++;A.beep(false);A.buzz(60);shakeEl(b);setTimeout(()=>playL(o),200)}
  return true}
 if(a==='rope'){const[side,l]=v.split(':'),u=side==='u';
  if(!g.sel||g.sel.u===u){g.sel={u,l};A.render(false);playL(l);return true}
  if(g.sel.l===l){g.okn=(g.okn||0)+1;g.pairs[l]=1;g.sel=null;playL(l);A.beep(true);A.render(false);if(Object.keys(g.pairs).length===5)setTimeout(()=>{if(Q.g===g)mWin(g)},1600)}
  else{g.miss++;g.sel=null;A.beep(false);A.buzz(60);shakeEl(b);setTimeout(()=>{if(Q.g===g)A.render(false)},420)}
  return true}
 if(a==='bot'){const R=g.rounds[g.r],o=R.opts[+v];if(b.classList.contains('caught'))return true;
  if(o===R.t){g.okn=(g.okn||0)+1;let xy=null;try{xy=A.mid(b)}catch(e){}b.classList.add('caught');playL(o);A.beep(true);A.buzz(30);if(xy){A.burst(xy[0],xy[1],46,1.15);setTimeout(()=>A.burst(xy[0],xy[1],24,.8),180)}
   setTimeout(()=>{if(Q.g!==g)return;g.r++;if(g.r>=g.n)mWin(g);else A.render(false)},900)}
  else{g.miss++;A.beep(false);A.buzz(60);smashBottle(g,b,+v)}
  return true}
 if(a==='mem'){const c=g.cards[+v];if(!c||c.o||c.d||g.open.length>=2)return true;
  c.o=1;g.open.push(+v);g.flips++;playL(c.l);A.render(false);
  if(g.open.length===2){const[i1,i2]=g.open,c1=g.cards[i1],c2=g.cards[i2];
   if(c1.l===c2.l&&c1.u!==c2.u){g.okn=(g.okn||0)+1;c1.d=c2.d=1;c1.o=c2.o=0;g.open=[];A.beep(true);setTimeout(()=>{if(Q.g!==g)return;A.render(false);if(g.cards.every(x=>x.d)){g.miss=Math.max(0,g.flips/2-6-4);setTimeout(()=>{if(Q.g===g)mWin(g)},700)}},350)}
   else setTimeout(()=>{if(Q.g!==g)return;c1.o=c2.o=0;g.open=[];A.render(false)},900)}
  return true}
 return false;
}

/* ---------- word games (unit islands) ---------- */
const wsay=t=>{try{if(au)au.pause()}catch(e){}A.say(t)};
const others=(ui,w,n)=>pick(U()[ui].words.filter(x=>x.en!==w.en&&x.e!==w.e),n);
function newWG(ui,li,id){
 const W=halfW(ui,li),g={type:'w',ui,li,id,key:wkey(ui,li,id),isl:1+ui,step:'play',miss:0,okn:0,opened:false,r:0};
 if(id==='scope')g.rounds=shuffle(W).map(w=>({w,opts:shuffle([w].concat(others(ui,w,3)))}));
 if(id==='cannon')g.rounds=shuffle(W).map(w=>({w,opts:shuffle([w].concat(others(ui,w,2)))}));
 if(id==='torn'){g.rounds=pick(W,Math.min(4,W.length)).map(w=>({w,pos:0,tiles:shuffle([...w.en.replace(/\s/g,'')].map(l=>({l,d:0})))}))}
 if(id==='wmem'){const ws=pick(W,Math.min(6,W.length));g.cards=shuffle(ws.flatMap(w=>[{w,t:1},{w,t:0}])).map(c=>({...c,o:0,d:0}));g.open=[];g.flips=0}
 g.n=g.rounds?g.rounds.length:0;return g;
}
function wWin(g){setTimeout(()=>{if(Q.g===g){g.step='chest';A.render(true)}},g.id==='wmem'?700:450)}
function vWord(g){
 const G=WG.find(x=>x.id===g.id);
 const pct=g.id==='wmem'?Math.round(g.cards.filter(c=>c.d).length/g.cards.length*100):Math.round(g.r/g.n*100);
 let h=(A.nl&&A.nl()?A.seaHead('q:quit',Math.round(pct/10),10,`<span class="qs-gic" aria-hidden="true">${G.ic}</span>`):`<div class="ltop"><button class="x" data-a="q:quit" aria-label="יציאה">${A.IC.close}</button><div class="bar"><i style="width:${pct}%"></i></div><span class="qs-gic" aria-hidden="true">${G.ic}</span></div>`)+`<div class="wrap">`;
 const R=g.rounds&&g.rounds[g.r];
 if(g.id==='scope'){
  h+=`<div class="qs-ask">🔭 מה שמעתם? מצאו את זה במשקפת<button class="qs-spk" data-a="q:wsay" data-v="${A.esc(R.w.en)}" aria-label="להשמיע שוב">${A.IC.spk}</button></div><div class="qs-scope">${R.opts.map((o,j)=>`<button class="qs-lens" data-a="q:scope" data-v="${j}" aria-label="${A.esc(o.he)}"><span>${o.e}</span></button>`).join('')}</div><p class="qs-hint" style="text-align:center">סבב ${g.r+1} מתוך ${g.n}</p>`;
 }else if(g.id==='cannon'){const dur=Math.max(5,8.5-g.r*.5);
  h+=`<div class="qs-ask">⚓ עצרו את הספינה של: <b>${A.esc(R.w.he)}</b> <span class="qs-wem">${R.w.e}</span></div><div class="qs-bsea qs-csea" style="--dur:${dur}s">${R.opts.map((o,j)=>`<button class="qs-bottle qs-ship2" data-a="q:fire" data-v="${j}" style="top:calc(${j} * (100% - 120px) / 2 + 10px);animation-delay:${(-j*dur/3-Math.random()*.8).toFixed(2)}s;${j%2?'animation-direction:reverse;':''}" aria-label="ספינה ${A.esc(o.en)}"><span>⛵</span><b><bdi>${A.esc(o.en)}</bdi></b></button>`).join('')}<div class="qs-bwave"></div></div><p class="qs-hint" style="text-align:center">סבב ${g.r+1} מתוך ${g.n}</p>`;
 }else if(g.id==='torn'){
  const letters=[...R.w.en];let k=0;
  h+=`<div class="qs-ask">🧩 הרכיבו את המילה ותקנו את המפה</div><div class="qs-torn qs-parch"><div class="qs-tem">${R.w.e}</div><div class="qs-the">${A.esc(R.w.he)} <button class="qs-spk sm" data-a="q:wsay" data-v="${A.esc(R.w.en)}" aria-label="להשמיע">${A.IC.spk}</button></div><div class="qs-slots" dir="ltr">${letters.map(ch=>{if(ch===' ')return '<span class="qs-gap"></span>';const on=k<R.pos;k++;return `<span class="qs-slot${on?' on':''}">${on?A.esc(ch):''}</span>`}).join('')}</div></div><div class="qs-tiles" dir="ltr">${R.tiles.map((t,j)=>`<button class="qs-tile${t.d?' used':''}${Q.fx===j?' bad':''}" data-a="q:tile" data-v="${j}" ${t.d?'disabled':''}>${A.esc(t.l)}</button>`).join('')}</div><p class="qs-hint" style="text-align:center">מילה ${g.r+1} מתוך ${g.n}</p>`;
 }else{
  h+=`<div class="qs-ask">🃏 מצאו זוגות: מילה באנגלית והתרגום שלה</div><div class="qs-mem qs-wmem">${g.cards.map((c,j)=>`<button class="qs-mcard${c.o||c.d?' op':''}${c.d?' dn':''}" data-a="q:wmem" data-v="${j}" ${c.d?'disabled':''} aria-label="${c.o||c.d?A.esc(c.t?c.w.en:c.w.he):'קלף הפוך'}"><span class="b">🧭</span><span class="f">${c.t?`<bdi class="qs-mw">${A.esc(c.w.en)}</bdi>`:`<span class="qs-me">${c.w.e}</span><small class="qs-mhe">${A.esc(c.w.he)}</small>`}</span></button>`).join('')}</div>`;
 }
 return h+'</div>';
}
function wGood(g,b,big){g.okn++;A.beep(true);try{const[x,y]=A.mid(b);A.burst(x,y,big?46:24,big?1.15:.8)}catch(e){}}
function wBad(g,b){g.miss++;A.beep(false);A.buzz(60);shakeEl(b)}
function wNext(g,ms){setTimeout(()=>{if(Q.g!==g)return;g.r++;if(g.r>=g.n)wWin(g);else{A.render(false);if(g.id==='scope'||g.id==='torn')setTimeout(()=>wsay(g.rounds[g.r].w.en),250)}},ms)}
/* a wrong ship sinks, and a new ship with another word sails in */
function sinkShip(g,b,j){
 if(b.classList.contains('sink'))return;b.classList.add('sink');b.disabled=true;
 setTimeout(()=>{if(Q.g!==g)return;const R=g.rounds[g.r],used=R.opts.map(o=>o.en);
  const pool=U()[g.ui].words.filter(w=>w.en!==R.w.en&&!used.includes(w.en)),nw=pool.length?pool[Math.floor(Math.random()*pool.length)]:R.opts[j];
  R.opts[j]=nw;const lb=b.querySelector('b bdi');if(lb)lb.textContent=nw.en;b.setAttribute('aria-label','ספינה '+nw.en);
  b.classList.remove('sink');b.disabled=false;b.style.animationDelay='0s';b.style.animation='none';void b.offsetWidth;b.style.animation=''},900);
}
function actWord(a,v,b,g){
 if(a==='wsay'){wsay(v);return true}
 const R=g.rounds&&g.rounds[g.r];
 if(a==='scope'){const o=R.opts[+v];if(b.classList.contains('ok'))return true;
  if(o.en===R.w.en){b.classList.add('ok');wGood(g,b);wsay(o.en);wNext(g,900)}else wBad(g,b);return true}
 if(a==='fire'){const o=R.opts[+v];if(b.classList.contains('caught'))return true;
  if(o.en===R.w.en){b.classList.add('caught','anch');const an=document.createElement('i');an.className='qs-anc';an.textContent='⚓';b.appendChild(an);wGood(g,b,1);A.buzz(30);wsay(o.en);wNext(g,1300)}
  else{g.miss++;A.beep(false);A.buzz(60);sinkShip(g,b,+v)}return true}
 if(a==='tile'){const t=R.tiles[+v],need=R.w.en.replace(/\s/g,'')[R.pos];if(!t||t.d)return true;
  if(t.l.toLowerCase()===need.toLowerCase()){t.d=1;R.pos++;g.okn++;A.beep(true);Q.fx=null;A.render(false);
   if(R.pos>=R.tiles.length){try{const el=document.querySelector('.qs-slots');const[x,y]=A.mid(el);A.burst(x,y,36,1)}catch(e){}wsay(R.w.en);wNext(g,1300)}}
  else{g.miss++;A.beep(false);A.buzz(60);Q.fx=+v;A.render(false);Q.fx=null}return true}
 if(a==='wmem'){const c=g.cards[+v];if(!c||c.o||c.d||g.open.length>=2)return true;
  c.o=1;g.open.push(+v);g.flips++;if(c.t)wsay(c.w.en);A.render(false);
  if(g.open.length===2){const[i1,i2]=g.open,c1=g.cards[i1],c2=g.cards[i2];
   if(c1.w.en===c2.w.en&&c1.t!==c2.t){g.okn++;c1.d=c2.d=1;c1.o=c2.o=0;g.open=[];A.beep(true);setTimeout(()=>{if(Q.g!==g)return;A.render(false);if(g.cards.every(x=>x.d)){const pr=g.cards.length/2;g.miss=Math.max(0,g.flips/2-pr-pr/1.5|0);wWin(g)}},350)}
   else setTimeout(()=>{if(Q.g!==g)return;c1.o=c2.o=0;g.open=[];A.render(false)},1000)}
  return true}
 return false;
}

/* ---------- dialogues: Echo talks with an island character ---------- */
const DV='1'; /* bump when dialogue recordings change */
const plain=t=>t.replace(/\*/g,'');
const blankOf=t=>{const m=/\*([^*]+)\*/.exec(t);return m?m[1]:null};
let dau=null,dtok=0;
function playLine(g,j){
 const tok=++dtok,l=g.lines[j],txt=plain(l[1]);g.say=j;
 return new Promise(res=>{
  const done=()=>{if(tok===dtok){g.say=null;res()}else res()};
  const est=()=>{wsay(txt);setTimeout(done,700+txt.split(/\s+/).length*420)};
  try{speechSynthesis.cancel()}catch(e){}try{if(dau)dau.pause()}catch(e){}
  try{dau=new Audio(A.root+`audio/dlg/${g.ui}-${g.li}-${j}.mp3?v=${DV}`);let ok=false;dau.onended=done;dau.onerror=()=>{if(!ok){ok=true;est()}};const pr=dau.play();if(pr&&pr.catch)pr.catch(()=>{if(!ok){ok=true;est()}})}catch(e){est()}
 });
}
function newDlg(ui,li){
 const lines=((A.DLG||[])[ui]||[])[li]||[];
 return {type:'d',ui,li,key:dkey(ui,li),isl:1+ui,lines,k:0,ans:{},bad:{},opts:{},miss:0,okn:0,step:'talk',opened:false,end:false,say:null,all:false};
}
const needsAns=(g,j)=>{const l=g.lines[j];return l&&l[0]==='e'&&blankOf(l[1])&&!g.ans[j]};
function dOpts(g,j){if(g.opts[j])return g.opts[j];const l=g.lines[j],c=blankOf(l[1]),cap=l[1][0]==='*';const fix=w=>cap?w[0].toUpperCase()+w.slice(1):w;return g.opts[j]=shuffle([c].concat((l[3]||[]).map(fix)))}
/* show the next line, play it, and keep going until Echo has to answer */
function dStep(g){
 if(Q.g!==g)return;
 if(g.k>=g.lines.length){g.end=true;dPatch(g);return}
 const j=g.k;g.k++;
 if(needsAns(g,j)){dPatch(g);return}
 const p=playLine(g,j);dPatch(g);
 p.then(()=>{if(Q.g===g&&!g.all){dPatch(g);setTimeout(()=>dStep(g),550)}});
}
const hl=(t,ans,cls)=>A.esc(t).replace(/\*([^*]+)\*/,(m,x)=>ans?`<b class="qs-fill${cls||''}">${x}</b>`:'<span class="qs-blank">_____</span>');
function msgHtml(g,j,fresh){const l=g.lines[j],me=l[0]==='e',ans=!blankOf(l[1])||!!g.ans[j],talking=g.say===j;
 return `<div class="qs-msg ${me?'me':'them'}${talking?' talk':''}${fresh?' fresh':''}" data-j="${j}" data-ans="${ans?1:0}">${me?`<span class="qs-mav">${A.mascot(50,l[4]||null)}</span>`:chImg(g.ui,g.li,'sm')}<div class="qs-bub"><div class="qs-en" dir="ltr"><span>${hl(l[1],ans)}</span>${ans?`<button class="qs-spk sm" data-a="q:dpl" data-v="${j}" aria-label="להשמיע שוב">${A.IC.spk}</button>`:''}</div><div class="qs-dhe">${hl(l[2],true,ans?'':' pend')}</div></div></div>`}
function footHtml(g){const j=g.k-1;
 if(g.end)return `<div class="qs-dend"><button class="btn ghost" data-a="q:dall">🔊 להאזין לכל השיחה</button><button class="btn sun" data-a="q:dfin">לתיבת האוצר!</button></div>`;
 if(needsAns(g,j))return `<div class="qs-dopts"><small>מה אקו עונה?</small><div>${dOpts(g,j).map((o,x)=>`<button class="qs-dopt${g.bad[j+':'+x]?' no':''}" data-a="q:dans" data-v="${x}" ${g.bad[j+':'+x]?'disabled':''} dir="ltr">${A.esc(o)}</button>`).join('')}</div></div>`;
 return '';}
function vDlg(g){
 const C=chOf(g.ui,g.li),n=g.lines.length;g.drawn=g.k;
 let h=(A.nl&&A.nl()?A.seaHead('q:quit',g.k,n,'<span class="qs-gic" aria-hidden="true">💬</span>'):`<div class="ltop"><button class="x" data-a="q:quit" aria-label="יציאה">${A.IC.close}</button><div class="bar"><i style="width:${Math.round(g.k/n*100)}%"></i></div><span class="qs-gic" aria-hidden="true">💬</span></div>`)+`<div class="wrap qs-dlgw">`;
 h+=`<div class="qs-dhead">${chImg(g.ui,g.li,'big')}<div><b>${A.esc(C.he)} <bdi class="en">${A.esc(C.n)}</bdi></b><small>${A.esc(C.d)}</small></div></div><div class="qs-chat">`;
 for(let j=0;j<g.k;j++)h+=msgHtml(g,j,false);
 return h+`</div><div class="qs-dfoot">${footHtml(g)}</div></div>`;
}
/* update the conversation in place: add new lines, refresh changed ones, swap the answer buttons. No full redraw, so nothing flickers */
function dPatch(g){
 if(Q.g!==g)return;const chat=document.querySelector('.qs-chat'),foot=document.querySelector('.qs-dfoot');
 if(!chat||!foot||A.V.screen!=='qlet'){A.render(false);return}
 const bar=document.querySelector('.ltop .bar i');if(bar)bar.style.width=Math.round(g.k/g.lines.length*100)+'%';
 let added=null;
 chat.querySelectorAll('.qs-msg').forEach(el=>{const j=+el.dataset.j,l=g.lines[j],ans=!blankOf(l[1])||!!g.ans[j];
  if(String(ans?1:0)!==el.dataset.ans){const t=document.createElement('div');t.innerHTML=msgHtml(g,j,false);const nw=t.firstChild;nw.classList.add('filled');el.replaceWith(nw)}
  else el.classList.toggle('talk',g.say===j)});
 for(let j=chat.children.length;j<g.k;j++){chat.insertAdjacentHTML('beforeend',msgHtml(g,j,true));added=chat.lastElementChild}
 const fh=footHtml(g),fch=foot.dataset.h!==fh;if(fch){foot.dataset.h=fh;foot.innerHTML=fh;if(fh)foot.firstElementChild.classList.add('fresh')}
 /* follow the conversation: while everything is replayed, keep the line being read in view; otherwise show what just appeared */
 if(g.all&&g.say!=null){const el=chat.querySelector(`.qs-msg[data-j="${g.say}"]`);if(el)try{el.scrollIntoView({block:'center',behavior:'smooth'})}catch(e){}}
 else if(added||(fch&&fh))try{(fh?foot:added).scrollIntoView({block:'end',behavior:'smooth'})}catch(e){}
}
function actDlg(a,v,b,g){
 if(a==='dpl'){g.all=false;playLine(g,+v).then(()=>dPatch(g));dPatch(g);return true}
 if(a==='dans'){const j=g.k-1,o=dOpts(g,j)[+v],c=blankOf(g.lines[j][1]);if(!needsAns(g,j))return true;
  if(o===c){g.ans[j]=1;g.okn++;A.beep(true);try{const[x,y]=A.mid(b);A.burst(x,y,30,.9)}catch(e){}
   const p=playLine(g,j);dPatch(g);p.then(()=>{if(Q.g===g){dPatch(g);setTimeout(()=>dStep(g),450)}})}
  else{g.miss++;g.bad[j+':'+v]=1;A.beep(false);A.buzz(60);shakeEl(b);setTimeout(()=>{if(Q.g===g&&b.isConnected){b.classList.add('no');b.disabled=true}},420)}
  return true}
 if(a==='dall'){g.all=true;let j=0;const go=()=>{if(Q.g!==g||!g.all)return;if(j>=g.lines.length){g.all=false;dPatch(g);return}const p=playLine(g,j++);dPatch(g);p.then(()=>{dPatch(g);setTimeout(go,300)})};go();return true}
 if(a==='dfin'){g.all=false;dtok++;try{if(dau)dau.pause()}catch(e){}g.step='chest';A.render(true);return true}
 return false;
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
 let h=(A.nl&&A.nl()?A.seaHead('q:quit',Math.round(pct/10),10,`<span class="qs-lives" aria-label="ניסיונות שנשארו">${Array.from({length:TRIES},(_,j)=>j<TRIES-g.fails?'❤️':'🤍').join('')}</span>`):`<div class="ltop"><button class="x" data-a="q:quit" aria-label="יציאה">${A.IC.close}</button><div class="bar"><i style="width:${pct}%"></i></div><span class="qs-lives" aria-label="ניסיונות שנשארו">${Array.from({length:TRIES},(_,j)=>j<TRIES-g.fails?'❤️':'🤍').join('')}</span></div>`)+`<div class="wrap">`;
 h+=`<div class="qs-card qs-parch"><p class="qs-hint" style="margin:0 0 8px">${g.ok?'נכון מאוד!':'קראו את המילה בקול'}</p>${g.ok?`<div class="qs-em">${e}</div>`:''}<div class="qs-word qs-rw">${[...w].map(ch=>`<button class="qs-ch" data-a="q:pl" data-v="${ch}">${ch}</button>`).join('')}</div>${g.ok?`<div class="qs-he">${he}</div>`:'<p class="qs-hint">נתקעתם? לחצו על אות כדי לשמוע את הצליל שלה</p>'}</div>`;
 if(g.ok)h+=`<button class="btn ok" style="margin-top:16px" data-a="q:rnext">${g.i<RN-1?'למילה הבאה':'לתיבת האוצר!'}</button>`;
 else if(g.self){
  h+=g.heardSelf?`<p class="qs-ask plain">קראתם נכון?</p><div class="qs-two"><button class="btn ok" data-a="q:selfok">כן ✓</button><button class="btn bad" data-a="q:selfno">לא ✗</button></div>`:`<p class="qs-hint" style="text-align:center">קראו את המילה בקול, ואז בדקו את עצמכם</p><button class="btn sun" style="margin-top:10px" data-a="q:selfhear">${A.IC.spk} קראתי. תשמיעו לי</button>`;
  if(SRC)h+=`<button class="lnk" data-a="q:mic1">לחזור לבדיקה עם המיקרופון</button>`;
 }else{
  h+=`<div class="qs-micw"><button class="qs-mic${g.rec?' on':''}" data-a="q:mic" aria-label="להקריא">${A.IC.mic}</button><b>${g.rec?'מקשיבים…':'לחצו ודברו'}</b></div>`;
  if(g.bad)h+=`<p class="qs-badmsg">${g.heard?`שמענו: <bdi class="en">${A.esc(g.heard)}</bdi>. `:''}נסו שוב</p>`;
  if(g.err)h+=`<p class="qs-badmsg">${g.err}</p>`;
  h+=`<button class="lnk" data-a="q:selfmode">אין אפשרות לדבר עכשיו? בדיקה עצמית</button>`;
 }
 return h+'</div>';
}
function readFail(g){g.fails++;g.miss++;g.bad=true;A.beep(false);A.buzz(60);if(g.fails>=TRIES){g.step='fail';try{A.stat(A.P(),g.key,g.okn||0,g.miss||0,0);A.save()}catch(e){}A.render(true)}else A.render(false)}
function readGood(g){g.okn=(g.okn||0)+1;g.ok=true;g.bad=false;g.err='';A.beep(true);A.render(false);setTimeout(()=>A.say(g.words[g.i][0]),200);try{const el=document.querySelector('.qs-rw');if(el){const[x,y]=A.mid(el);A.burst(x,y,30,.9)}}catch(e){}}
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
 const p=P();qaFix(p);
 if(a==='wr'){Q.i=0;A.wrLet(LST[+v]||[]);return}
 if(a==='intro'){const first=!p.qintro;p.qintro=1;Q.story=0;A.save();
  /* first visit: after the story go straight into the island the learner has reached (letters island for a new learner; a later island after the placement test) */
  if(first){const nx=A.LESSONS.find(id=>!p.done[id]);const c=hasUnits(p)&&nx?1+(+nx.split('-')[0]):curIsl(p);if(c>=0){Q.i=c;A.V.screen='qisle'}}
  A.render(true);return}
 if(a==='story'){Q.story=1;A.render(true);return}
 if(a==='isle'){const L=isl(),i=v==='auto'||v==='cur'?null:+v;
  /* 'cur' (home map button): the island the learner is on, letters island first for a new learner */
  if(v==='cur'){const nx=A.LESSONS.find(id=>!p.done[id]),c=hasUnits(p)&&nx?1+(+nx.split('-')[0]):curIsl(p);Q.i=c<0?0:c;A.V.screen='qisle';A.render(true);return}
  if(i!=null&&!open(p,i)&&!A.DEV){A.toast('האי הזה ייפתח אחרי שתשלימו את האי הקודם');return}
  if(i==null){const nx=A.LESSONS.find(id=>!p.done[id]);Q.i=nx?1+(+nx.split('-')[0]):curIsl(p)}else Q.i=i;
  A.V.screen='qisle';A.render(true);return}
 if(a==='let'){Q.g=newGame(+v);Q.i=0;A.V.screen='qlet';A.render(true);setTimeout(()=>{if(Q.g&&Q.g.step==='learn')playL(Q.g.ls[0])},350);return}
 if(a==='mg'){const[m,id]=String(v).split(':');Q.g=newMatch(+m,id);Q.i=0;A.V.screen='qlet';A.render(true);return}
 if(a==='wg'){const[ui,li,id]=String(v).split(':');Q.g=newWG(+ui,+li,id);A.V.screen='qlet';A.render(true);const g=Q.g;if(id==='scope'||id==='torn')setTimeout(()=>{if(Q.g===g)wsay(g.rounds[0].w.en)},400);return}
 if(a==='dlg'){const[ui,li]=String(v).split(':');Q.g=newDlg(+ui,+li);A.V.screen='qlet';A.render(true);const g=Q.g;setTimeout(()=>dStep(g),500);return}
 if(a==='read'){try{if(REC)REC.abort()}catch(e){}Q.g=newRead(+v);Q.i=0;A.V.screen='qlet';A.render(true);return}
 if(a==='pl'){if(/^[a-z]$/.test(v))playL(v);return}
 if(a==='sw'){A.say(v);return}
 if(a==='quit'||a==='back'){try{if(REC)REC.abort()}catch(e){}dtok++;try{if(dau)dau.pause()}catch(e){}const gi=Q.g&&Q.g.isl;Q.g=null;Q.i=gi||0;A.V.screen='qisle';A.render(true);return}
 if(a==='big'){if(!p.qchest)p.qchest={};if(p.qchest[v])return;p.qchest[v]=1;gain(p,20);A.save();try{const[x,y]=A.mid(b);A.burst(x,y,80,1.4);A.floatTxt(x,y-40,'+20')}catch(e){}A.beep(true);A.buzz([20,40,20]);A.render(false);setTimeout(()=>A.toast('אי האותיות הושלם! עוד חלק מהמפה בדרך לקפטן 🏴‍☠️'),500);return}
 const g=Q.g;if(!g)return;
 if(g.type==='m'&&g.step==='play'&&actMatch(a,v,b,g,p))return;
 if(g.type==='w'&&g.step==='play'&&actWord(a,v,b,g))return;
 if(g.type==='d'&&g.step==='talk'&&actDlg(a,v,b,g))return;
 if(a==='mic'){if(!g.rec)listen(g);return}
 if(a==='selfmode'){try{if(REC)REC.abort()}catch(e){}g.rec=false;g.self=true;g.heardSelf=false;A.render(false);return}
 if(a==='mic1'){g.self=false;A.render(false);return}
 if(a==='selfhear'){g.heardSelf=true;A.say(g.words[g.i][0]);A.render(false);return}
 if(a==='selfok'){g.heardSelf=false;readGood(g);return}
 if(a==='selfno'){g.heardSelf=false;readFail(g);return}
 if(a==='rnext'){if(g.i<RN-1){g.i++;g.ok=false;g.bad=false;g.heard='';A.render(false)}else{g.step='chest';A.render(true)}return}
 if(a==='next'){if(g.k<g.ls.length-1){g.k++;A.render(true);playL(g.ls[g.k])}else{g.step='dig';g.r=0;g.tiles=null;A.render(true);setTimeout(()=>playL(g.rounds[0].t),300)}return}
 if(a==='dig'){const j=+v,t=g.tiles[j],R=g.rounds[g.r];if(!t||t.d)return;
  if(t.l===R.t){g.okn=(g.okn||0)+1;t.d=1;g.found++;playL(t.l);A.beep(true);try{const[x,y]=A.mid(b);A.burst(x,y,14,.6)}catch(e){}
   Q.fx=null;A.render(false);
   if(g.found>=R.n)setTimeout(()=>{if(Q.g!==g)return;if(g.r<g.rounds.length-1){g.r++;g.tiles=null;A.render(false);playL(g.rounds[g.r].t)}else{g.step='chest';A.render(true)}},700);
  }else{g.miss++;A.beep(false);A.buzz(60);Q.fx=j;A.render(false);Q.fx=null;setTimeout(()=>playL(t.l),250)}
  return}
 if(a==='open'){if(g.opened)return;g.opened=true;try{A.stat(p,g.key,g.okn||0,g.miss||0,1)}catch(e){}const first=!p.done[g.key];p.done[g.key]=1;if(g.type==='m'&&MG.every(G=>p.done[mkey(g.m,G.id)]))p.done['qm-'+g.m]=1;if(g.type==='w'&&WG.every(G=>p.done[wkey(g.ui,g.li,G.id)]))p.done[wkey(g.ui,g.li)]=1;const pts=10+(g.miss?0:5);gain(p,pts);try{A.bumpStreak(p)}catch(e){}A.save();
  try{const[x,y]=A.mid(b);A.burst(x,y,60,1.2);A.floatTxt(x,y-40,'+'+pts)}catch(e){}A.beep(true);A.buzz([20,40,20]);A.render(false);
  setTimeout(()=>{if(Q.g!==g)return;Q.g=null;Q.i=g.isl||0;A.V.screen='qisle';A.render(true)},2400);
  if(first&&!g.isl&&SEQ.every(x=>p.done[skey(x)]))setTimeout(()=>A.toast('אי האותיות הושלם! הקפטן קרוב יותר 🏴‍☠️'),600);return}
}
function after(s,top){
 if(s==='qlet'&&top&&Q.g&&Q.g.type==='d'){const o=document.querySelector('.qs-dopts,.qs-dend')||[...document.querySelectorAll('.qs-msg')].pop();if(o)try{o.scrollIntoView({block:'end',behavior:top?'auto':'smooth'})}catch(e){}}
 if(s==='qlet')drawRopes();
 if(top&&(s==='qmap'||s==='qisle'))centerCur(s);
}
/* put the current island / station in the middle of the visible area (between the sticky top bar and the fixed bottom card),
   and again once the pictures above it have loaded and pushed it down */
function centerCur(s){
 const sel=s==='qmap'?'.qs-isl.cur':'.qs-node.cur';
 const go=()=>{const el=document.querySelector(sel);if(!el||A.V.screen!==s)return;
  const tb=document.querySelector('.qs-m2top'),cd=document.querySelector('.qs-m2card');
  const t=tb?tb.getBoundingClientRect().bottom:0,b=cd?cd.getBoundingClientRect().top:innerHeight;
  const r=el.getBoundingClientRect(),mid=t+(b-t)/2;
  window.scrollTo(0,Math.max(0,window.scrollY+r.top+r.height/2-mid))};
 go();requestAnimationFrame(go);
 const imgs=[...document.querySelectorAll('.qs-m2 img,.qs-i2 img')].filter(i=>!i.complete);
 let left=imgs.length,done=false;const fin=()=>{if(!done&&--left<=0){done=true;go()}};
 imgs.forEach(i=>{i.addEventListener('load',fin,{once:true});i.addEventListener('error',fin,{once:true})});
 setTimeout(()=>{if(!done){done=true;go()}},1500);
}
function view(s){qaFix(P());return s==='qlet'?vLet():s==='qisle'?vIsle():vMap()}
/* admin dashboard: every island with its stages, done flags and stats (done = list of keys) */
function report(done,st){const D=new Set(done||[]),S=st||{},it=(k,t)=>({k,t,d:D.has(k),s:S[k]||null});
 const abc=SEQ.map(x=>x.k==='a'?{...it('qa-'+x.s,'שיעור אותיות'),en:LST[x.s].join(' ')}:x.k==='c'?it('qa-c','צירופי אותיות'):x.k==='l'?{...it('ql-'+x.s,'אותיות'),en:LST[x.s].join(' ')}:x.k==='r'?it('qr-'+x.r,'קריאת מילים '+(x.r+1)):{...it('qm-'+x.m,'גדולות וקטנות '+(x.m+1)),sub:MG.map(G=>it(mkey(x.m,G.id),G.ic+' '+G.n))});
 return isl().map((I,i)=>{const items=i===0?abc:USEQ(I.ui).map(x=>x.k==='w'?it(ukey(x),A.LABS[x.li]):x.k==='v'?it(ukey(x),'מילים לשיחה עם '+chOf(I.ui,x.li).he):x.k==='g'?{...it(ukey(x),'משחקי מילים '+(x.li+1)),sub:WG.map(G=>it(wkey(I.ui,x.li,G.id),G.ic+' '+G.n))}:it(ukey(x),'שיחה עם '+chOf(I.ui,x.li).he));return{t:I.t,c:I.c,items,n:items.filter(x=>x.d).length}})}
window.QUEST={view,act,after,LST,SEQ,RW,isl,freed,readOk,report};
})();

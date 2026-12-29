<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>o|9 OS</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;700&display=swap">
<meta name="claude:search" content="A browser desktop OS with a PlayStation-style cross menu in an airy mid-2000s design studio look. Vertical menu, browser, terminal, files, notes, sketch, calculator, synth, Snake and deep appearance settings.">
<style>
:root{color-scheme:light;--bg:#fefefc;--ink:#26261f;--mute:#85857a;--line:#b4b886;--accent:#7d8440;--panel:#fffffff2;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
@media(prefers-color-scheme:dark){:root:not([data-theme=light]){color-scheme:dark;--bg:#181912;--ink:#ecedde;--mute:#98998a;--line:#63673f;--panel:#22231af2}}
:root[data-theme=dark]{color-scheme:dark;--bg:#181912;--ink:#ecedde;--mute:#98998a;--line:#63673f;--panel:#22231af2}
*{box-sizing:border-box;margin:0}html,body{height:100%}
body{background:var(--bg);color:var(--ink);font:14px "Gill Sans","Gill Sans MT",Lato,sans-serif;overflow:hidden}
button,input,textarea,select{font:inherit;color:inherit}
button{background:none;border:1px solid var(--line);border-radius:10px;padding:8px 14px;cursor:pointer}
:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
#home{position:relative;height:100%;overflow:hidden;touch-action:none}
#deco{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;fill:none;stroke:var(--line)}
#brand{position:absolute;left:20px;top:16px;font-size:26px;letter-spacing:.12em;color:var(--mute)}
#brand b{color:var(--ink)}#brand small{display:block;font-size:13px;letter-spacing:0;color:var(--ink)}
#clock{position:absolute;right:20px;top:20px;border:1px solid var(--line);border-radius:12px;padding:6px 12px;color:var(--mute)}
#ticks{position:absolute;left:0;right:0;top:calc(36% + 62px);height:20px;opacity:.6;background:repeating-linear-gradient(90deg,var(--ink) 0 1px,transparent 1px 13px,var(--ink) 13px 16px,transparent 16px 41px,var(--line) 41px 42px,transparent 42px 67px)}
#ticks{top:calc(50% - 10px)}#brand{top:calc(50% - 52px)}#brand small{margin-top:34px}
#xmb{position:absolute;inset:0}
.item{position:absolute;right:24px;top:calc(50% - 56px);border:0;padding:0;white-space:nowrap;font:19px Georgia,serif;color:var(--mute);transition:transform .65s cubic-bezier(.2,1.25,.35,1),opacity .45s,font-size .45s,color .45s}
#xmb.drag .item{transition:font-size .3s,color .3s}
.item.on{color:var(--ink);font-size:28px;font-weight:bold}
#dock{position:absolute;left:16px;bottom:46px;display:grid;gap:8px}#dock button{width:92px;background:var(--bg)}
.left .item{right:auto;left:24px}.left #dock{left:auto;right:16px}.left #brand{left:auto;right:20px;text-align:right}
.norings #deco,.noticks #ticks{display:none}
input,select,.field{border:1px solid var(--line);border-radius:8px;padding:8px;background:var(--bg);max-width:100%}
pre{white-space:pre-wrap;font:13px monospace}iframe{flex:1;border:1px solid var(--line);background:#fff}
label{display:flex;justify-content:space-between;align-items:center;gap:8px}a{color:var(--accent)}
#hint{position:absolute;bottom:14px;left:20px;right:20px;color:var(--mute);font-size:13px}
#win{position:absolute;inset:5% 4%;max-width:720px;margin:auto;background:var(--panel);border:1px solid var(--line);border-radius:22px;display:flex;flex-direction:column;overflow:hidden;z-index:2}
#win[hidden]{display:none}
header{display:flex;justify-content:space-between;align-items:center;padding:10px 14px;border-bottom:1px solid var(--line);font-size:19px}
#body{flex:1;overflow:auto;padding:14px;display:flex;flex-direction:column;gap:10px;min-height:0}
textarea{flex:1;width:100%;background:none;border:0;resize:none;font-size:17px;line-height:1.5}
canvas{touch-action:none;border:1px solid var(--line);border-radius:10px;max-width:100%;background:#fff}
.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}.grid button{font-size:20px;padding:14px 0}
.row{display:flex;gap:8px;flex-wrap:wrap}
output{font-size:36px;text-align:right;overflow-wrap:anywhere}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
#wave{position:absolute;inset:0;width:100%;height:100%;border:0;border-radius:0;background:none;max-width:none}
#deco ellipse{transform-origin:200px 300px;animation:spin 40s linear infinite}#deco ellipse+ellipse{animation:sway 9s ease-in-out infinite alternate}
#ticks{animation:run 12s linear infinite}
.item.on{animation:pulse 2s ease-in-out infinite}
#win{animation:pop .35s cubic-bezier(.2,.9,.3,1.2)}
@keyframes spin{to{rotate:360deg}}@keyframes sway{to{rotate:14deg}}@keyframes run{to{background-position:670px 0}}
@keyframes pulse{50%{text-shadow:0 0 14px var(--accent)}}@keyframes pop{from{opacity:0;scale:.85;translate:0 30px}}
@media(prefers-reduced-motion:reduce){*{animation:none!important}}
#brand{display:none}
*{font-family:"Franklin Gothic Medium","Franklin Gothic","Libre Franklin",Arial,sans-serif!important}
#deco text{transform-box:fill-box;transform-origin:50% 90%;animation:swing 5s ease-in-out infinite alternate}
@keyframes swing{from{rotate:-9deg;translate:-14px 0}to{rotate:9deg;translate:14px 0}}
.web{display:flex;flex-direction:column;gap:10px}
.web button{border-radius:99px;background:color-mix(in srgb,var(--accent) 10%,var(--bg));box-shadow:0 2px 6px #0002}
.web button:active{scale:.95}
.web input{border-radius:99px;padding:12px 16px;border:2px solid var(--accent);min-width:0}
.web>div:last-child>div{border:1px solid var(--line);border-radius:16px;padding:12px;box-shadow:0 3px 10px #0001}
.web>div:last-child>div>button{text-align:left;border-radius:10px}
.web h2,.web h3{color:var(--accent)}
@media(prefers-reduced-motion:reduce){#deco text{animation:none}}
#home{user-select:none}
#home .item{top:calc(50% - 18px);font-size:28px;line-height:36px;transform-origin:100% 50%;transition:none}
#home.left .item,.left .item{transform-origin:0 50%}
.item.on{animation:pulse 2s ease-in-out infinite}
@keyframes pulse{50%{text-shadow:0 0 14px var(--accent)}}
#deco ellipse{transform-origin:200px 300px;animation:spin 40s linear infinite}
#deco ellipse+ellipse{animation:sway 9s ease-in-out infinite alternate}
@keyframes spin{to{rotate:360deg}}@keyframes sway{to{rotate:14deg}}
#win:not([hidden]){animation:pop .42s cubic-bezier(.2,.9,.3,1.12);transform-origin:90% 45%}
@keyframes pop{from{opacity:0;scale:.82;translate:30px 20px}}
@media(prefers-reduced-motion:reduce){#home *{animation:none!important}}
#home,#home *{-webkit-tap-highlight-color:transparent;-webkit-user-select:none}#win,#win *{-webkit-user-select:text}
</style></head><body>
<main id="home">
<canvas id="wave" aria-hidden="true"></canvas><svg id="deco" viewBox="0 0 400 600" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
<ellipse cx="200" cy="300" rx="230" ry="270"/><ellipse cx="150" cy="380" rx="190" ry="70" transform="rotate(18 150 380)"/>
<text x="200" y="440" text-anchor="middle" style="font:390px Georgia,serif;fill:var(--line);stroke:none;opacity:.13">O</text></svg>
<div id="brand"><b>o|9</b> system<small>think out loud.</small></div>
<div id="clock"></div>
<div id="ticks"></div>
<nav id="xmb" aria-label="Main menu"></nav>
<p id="hint">Swipe up and down to scroll. Tap the bold name to open, swipe sideways to go back.</p>
<section id="win" hidden role="dialog" aria-labelledby="wt"><header><span id="wt"></span><button id="x">Close</button></header><div id="body"></div></section>
</main>
<script>
const $=s=>document.querySelector(s),mem={};
const load=(k,d)=>{try{return localStorage.getItem(k)??mem[k]??d}catch(e){return mem[k]??d}};
const save=(k,v)=>{mem[k]=v;try{localStorage.setItem(k,v)}catch(e){}};
let c=0,r=0,stop=null,ac,sound=load('snd','1')==='1';
function beep(f,d=.05,v=.04){if(!sound)return;try{ac??=new AudioContext();ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.setValueAtTime(v,ac.currentTime);g.gain.exponentialRampToValueAtTime(.001,ac.currentTime+d);o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+d)}catch(e){}}
const el=(t,p,props={})=>{const e=Object.assign(document.createElement(t),props);p.append(e);return e};

let fs;try{fs=JSON.parse(load('fs'))}catch(e){}
fs??={'notes.txt':load('note',''),'welcome.html':'<h1>Hello</h1><p>Edit me in Files, then open me in Browser.</p>'};
const keep=()=>save('fs',JSON.stringify(fs)),has=n=>Object.hasOwn(fs,n);
function edit(b,n){b.replaceChildren();el('b',b,{textContent:n});const t=el('textarea',b,{value:has(n)?fs[n]:'',placeholder:'Write something. It saves as you type.',ariaLabel:n});t.oninput=()=>{fs[n]=t.value;keep()}}
const apps={
Notes(b){edit(b,'notes.txt')},
Files(b){const list=()=>{b.replaceChildren();const top=el('div',b,{className:'row'}),name=el('input',top,{placeholder:'new-file.txt',ariaLabel:'File name'});
 el('button',top,{textContent:'Create',onclick:()=>{const n=name.value.trim();if(!n)return;if(!has(n)){fs[n]='';keep()}edit(b,n)}});
 el('input',b,{type:'file',accept:'.txt,.html,.md,.csv,.json,.js,.css',ariaLabel:'Import a file',onchange:async e=>{const f=e.target.files[0];if(f){fs[f.name]=await f.text();keep();list()}}});
 Object.keys(fs).forEach(n=>{const row=el('div',b,{className:'row'});el('button',row,{textContent:n,onclick:()=>edit(b,n)});let sure=false;const d=el('button',row,{textContent:'Delete',onclick:()=>{if(!sure){sure=true;d.textContent='Tap again to delete';return}delete fs[n];keep();list()}})})};list()},
Browser(b){const get=(k,d)=>{try{return JSON.parse(load(k))??d}catch(e){return d}};
 let marks=get('marks',['wikipedia.org','youtube.com','google.com']),past=get('past',[]);
 const href=q=>has(q)?'':/^https?:\/\//i.test(q)?q:/^\S+\.[a-z]{2,}(\/\S*)?$/i.test(q)?'https://'+q:'https://duckduckgo.com/?q='+encodeURIComponent(q);
 const bar=el('div',b,{className:'row'}),u=el('input',bar,{placeholder:'Search or type address',ariaLabel:'Address'});u.style.flex=1;
 const go2=el('a',bar,{className:'field',target:'_blank',rel:'noopener',textContent:'Go'}),view=el('div',b);
 const remember=q=>{past=[q,...past.filter(x=>x!==q)].slice(0,8);save('past',JSON.stringify(past))};
 u.oninput=()=>{const q=u.value.trim();q&&!has(q)?go2.href=href(q):go2.removeAttribute('href')};
 go2.onclick=()=>{const q=u.value.trim();if(!q)return;if(has(q))page(q);else{remember(q);setTimeout(draw3)}};
 u.onkeydown=e=>{if(e.key==='Enter')go2.click()};
 el('button',bar,{textContent:'★ Save',onclick:()=>{const q=u.value.trim();if(q&&!marks.includes(q)){marks.push(q);save('marks',JSON.stringify(marks));draw3()}}});
 function page(n){view.replaceChildren();el('button',view,{textContent:'‹ Back',onclick:draw3});const f=el('iframe',view,{title:n});f.style.cssText='width:100%;height:50vh';f.setAttribute('sandbox','allow-scripts');f.srcdoc=fs[n]}
 function link(q){const row=el('div',view,{className:'row'});
  if(has(q))el('button',row,{textContent:q,onclick:()=>page(q)});
  else el('a',row,{className:'field',href:href(q),target:'_blank',rel:'noopener',textContent:q,onclick:()=>{remember(q);setTimeout(draw3)}});return row}
 function draw3(){view.replaceChildren();view.style.cssText='display:grid;gap:8px';el('p',view,{textContent:'Websites open in your phone’s browser.'});
  el('b',view,{textContent:'Bookmarks'});[...marks,'welcome.html'].filter(q=>q!=='welcome.html'||has(q)).forEach(q=>{const row=link(q);if(marks.includes(q))el('button',row,{textContent:'Remove',onclick:()=>{marks=marks.filter(x=>x!==q);save('marks',JSON.stringify(marks));draw3()}})});
  if(past.length){el('b',view,{textContent:'History'});past.forEach(link);el('button',view,{textContent:'Clear history',onclick:()=>{past=[];save('past','[]');draw3()}})}}
 draw3()},
Terminal(b){const out=el('pre',b,{textContent:'o|9 shell (a Linux-style simulation). Type help.\n'}),i=el('input',b,{placeholder:'$ command',ariaLabel:'Command',autocapitalize:'off'});
 const run=line=>{const [c0,...a]=line.trim().split(/\s+/),arg=a.join(' ');
  if(c0==='help')return'ls, cat, touch, rm, echo text > file, pwd, whoami, date, uname, neofetch, open App, clear';
  if(c0==='ls')return Object.keys(fs).join('  ');if(c0==='pwd')return'/home/guest';if(c0==='whoami')return'guest';if(c0==='date')return String(new Date());if(c0==='uname')return'o9 web';
  if(c0==='neofetch')return`OS: o|9 system\nShell: o9sh\nScreen: ${innerWidth}x${innerHeight}\nFiles: ${Object.keys(fs).length}`;
  if(c0==='cat')return has(arg)?fs[arg]:'cat: no such file';
  if(c0==='touch'&&arg){if(!has(arg))fs[arg]='';keep();return''}
  if(c0==='rm'){if(!has(arg))return'rm: no such file';delete fs[arg];keep();return''}
  if(c0==='echo'){const m=arg.match(/^(.*?)\s*>\s*(\S+)$/);if(!m)return arg;fs[m[2]]=m[1];keep();return''}
  if(c0==='open'){if(!Object.hasOwn(apps,arg))return'open: no such app';close();open(arg);return''}
  return c0?c0+': command not found':''};
 i.onkeydown=e=>{if(e.key!=='Enter')return;const v=i.value;i.value='';if(v.trim()==='clear'){out.textContent='';return}out.textContent+='$ '+v+'\n'+run(v)+'\n';b.scrollTop=b.scrollHeight}},
Sketch(b){const cv=el('canvas',b,{width:600,height:600}),x=cv.getContext('2d'),row=el('div',b,{className:'row'});let col='#26261f',p=null;
 const old=load('art');if(old){const i=new Image;i.onload=()=>x.drawImage(i,0,0);i.src=old}
 cv.style.cssText='width:min(100%,55vh);align-self:center';
 const at=e=>{const q=cv.getBoundingClientRect();return[(e.clientX-q.left)*600/q.width,(e.clientY-q.top)*600/q.height]};
 cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);p=at(e)};
 cv.onpointermove=e=>{if(!p)return;const n=at(e);x.strokeStyle=col;x.lineWidth=col==='#ffffff'?30:5;x.lineCap='round';x.beginPath();x.moveTo(...p);x.lineTo(...n);x.stroke();p=n};
 cv.onpointerup=cv.onpointercancel=()=>{p=null;save('art',cv.toDataURL())};
 [['Ink','#26261f'],['Olive','#7d8440'],['Red','#a33'],['Eraser','#ffffff']].forEach(([n,v])=>el('button',row,{textContent:n,onclick:()=>col=v}));
 el('button',row,{textContent:'Clear',onclick:()=>{x.clearRect(0,0,600,600);save('art','')}})},
Calculator(b){const o=el('output',b,{textContent:'0'}),g=el('div',b,{className:'grid'});let s='';
 const calc=q=>{const t=q.match(/\d*\.?\d+|[-+×÷]/g)||[];let i=0;const num=()=>t[i]==='-'?(i++,-num()):Number(t[i++]);const term=()=>{let v=num();while(t[i]==='×'||t[i]==='÷')v=t[i++]==='×'?v*num():v/num();return v};let v=term();while(i<t.length)v=t[i++]==='+'?v+term():v-term();return v};
 ['C','⌫','÷','×','7','8','9','-','4','5','6','+','1','2','3','=','0','.'].forEach(k=>el('button',g,{textContent:k,onclick:()=>{beep(600);if(k==='C')s='';else if(k==='⌫')s=s.slice(0,-1);else if(k==='='){const v=calc(s);s=Number.isFinite(v)?String(+v.toPrecision(12)):'';if(!s){o.textContent='Can’t calculate that';return}}else s+=k;o.textContent=s||'0'}}))},
Keys(b){el('p',b,{textContent:'Tap to play.'});const g=el('div',b,{className:'grid'});['C','D','E','F','G','A','B','C²'].forEach((n,i)=>el('button',g,{textContent:n,onpointerdown:()=>beep([262,294,330,349,392,440,494,523][i],.7,.15)}))},
Snake(b){const info=el('p',b),cv=el('canvas',b,{width:320,height:320}),x=cv.getContext('2d'),row=el('div',b,{className:'row'});cv.style.cssText='width:min(100%,45vh);align-self:center';
 let s,d,f,dead;const food=()=>{do f=[Math.random()*16|0,Math.random()*16|0];while(s.some(q=>q+''==f+''))};
 const reset=()=>{s=[[8,8],[7,8]];d=[1,0];dead=false;food()};reset();
 const turn=(a,b)=>{const h=s[0],n=s[1];if(h[0]+a!==n[0]||h[1]+b!==n[1])d=[a,b]};
 [['Left',-1,0],['Up',0,-1],['Down',0,1],['Right',1,0]].forEach(([n,a,b])=>el('button',row,{textContent:n,onclick:()=>turn(a,b)}));
 el('button',row,{textContent:'Restart',onclick:reset});
 const key=e=>{const m={ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0]}[e.key];if(m){e.preventDefault();turn(...m)}};addEventListener('keydown',key);
 const t=setInterval(()=>{if(!dead){const h=[s[0][0]+d[0],s[0][1]+d[1]];if(h.some(v=>v<0||v>15)||s.some(q=>q+''==h+''))dead=true;else{s.unshift(h);if(h+''==f+''){beep(880);food()}else s.pop()}}
  x.clearRect(0,0,320,320);x.fillStyle='#7d8440';s.forEach(q=>x.fillRect(q[0]*20,q[1]*20,19,19));x.fillStyle='#a33';x.fillRect(f[0]*20+3,f[1]*20+3,13,13);info.textContent='Score '+(s.length-2)+(dead?'. Game over, press Restart.':'')},160);
 stop=()=>{clearInterval(t);removeEventListener('keydown',key)}},
Settings(b){const field=(label,type,key,extra={})=>{const l=el('label',b,{textContent:label}),i=el(type==='select'?'select':'input',l);
  if(type==='select')extra.opts.forEach(([v,t])=>el('option',i,{value:v,textContent:t}));else i.type=type;
  if(extra.min!=null){i.min=extra.min;i.max=extra.max}
  if(type==='checkbox'){i.checked=cfg[key];i.onchange=()=>set(key,i.checked)}else{i.value=cfg[key]||extra.def||'';i.oninput=()=>set(key,i.value)}};
 field('Theme','select','theme',{opts:[['','Match device'],['light','Light'],['dark','Dark']]});
 field('Accent colour','color','accent',{def:'#7d8440'});field('Line colour','color','line',{def:'#b4b886'});field('Background','color','bg',{def:'#fefefc'});
 
 field('Text size','range','size',{min:12,max:20,def:14});field('Menu spacing','range','gap',{min:36,max:80,def:52});
 field('Background letter','text','big',{def:'O'});field('System name','text','name');field('Motto','text','motto');
 field('Menu on the left','checkbox','left');field('Show rings','checkbox','rings');field('Show tick line','checkbox','ticks');field('Sounds','checkbox','snd');field('Moving wave','checkbox','wave');field('Wave speed','range','speed',{min:1,max:10,def:4});
 const l=el('label',b,{textContent:'Wallpaper'});el('input',l,{type:'file',accept:'image/*',onchange:e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>set('wall',rd.result);rd.readAsDataURL(f)}});
 el('button',b,{textContent:'Reset appearance',onclick:()=>{cfg={...base};save('cfg',JSON.stringify(cfg));apply();b.replaceChildren();apps.Settings(b)}})},
Tasks(b){let list=[];try{list=JSON.parse(load('todo','[]'))}catch(e){}
 const draw2=()=>{b.replaceChildren();const i=el('input',b,{placeholder:'New task, then press Enter',ariaLabel:'New task'});i.onkeydown=e=>{if(e.key==='Enter'&&i.value.trim()){list.push(i.value.trim());save('todo',JSON.stringify(list));draw2()}};
  list.forEach((t,n)=>el('button',b,{textContent:'○ '+t,onclick:()=>{list.splice(n,1);save('todo',JSON.stringify(list));beep(880);draw2()}}))};draw2()},
Calendar(b){const d=new Date(),y=d.getFullYear(),m=d.getMonth(),cells=Array(new Date(y,m,1).getDay()).fill('  ');for(let i=1;i<=new Date(y,m+1,0).getDate();i++)cells.push(String(i).padStart(2));
 let t='Su Mo Tu We Th Fr Sa\n';cells.forEach((c,i)=>t+=c+(i%7===6?'\n':' '));el('h2',b,{textContent:d.toLocaleDateString([],{month:'long',year:'numeric'})});el('pre',b,{textContent:t}).style.fontSize='18px';el('p',b,{textContent:'Today is '+d.toDateString()+'.'})},
Stopwatch(b){const o=el('output',b,{textContent:'0.0'}),row=el('div',b,{className:'row'});let t0=0,sum=0,id=null;const show=()=>o.textContent=((sum+(id?Date.now()-t0:0))/1000).toFixed(1);
 el('button',row,{textContent:'Start / pause',onclick:()=>{if(id){sum+=Date.now()-t0;clearInterval(id);id=null}else{t0=Date.now();id=setInterval(show,100)}show()}});
 el('button',row,{textContent:'Reset',onclick:()=>{sum=0;t0=Date.now();show()}});stop=()=>clearInterval(id)},
Themes(b){[['Studio olive','light','#7d8440','#b4b886','#fefefc'],['Handheld blue','dark','#3b82d6','#4a7ab5','#08152e'],['Midnight','dark','#8a6fd1','#4b4270','#0d0b18'],['Ember','dark','#d0662f','#7a4630','#1d100b'],['Rose','light','#b04a6f','#d9a3b7','#fff5f8']].forEach(([n,theme,accent,line,bg])=>el('button',b,{textContent:n,onclick:()=>{Object.assign(cfg,{theme,accent,line,wall:''});set('bg',bg)}}))},
'System info'(b){el('pre',b,{textContent:[['System','o|9 system 2.0'],['Screen',screen.width+' × '+screen.height],['Window',innerWidth+' × '+innerHeight],['Language',navigator.language],['Network',navigator.onLine?'Online':'Offline'],['Processor threads',navigator.hardwareConcurrency||'Unknown'],['Files',Object.keys(fs).length],['Browser',navigator.userAgent]].map(a=>a.join(': ')).join('\n')})}
};
Object.assign(apps,{
Gallery(b){el('p',b,{textContent:'Pick photos or videos from your phone. They stay until you close this.'});const f=el('input',b,{type:'file',accept:'image/*,video/*',multiple:true}),g=el('div',b),urls=[];g.style.cssText='display:grid;gap:10px';
 f.onchange=()=>[...f.files].forEach(x=>{const u=URL.createObjectURL(x);urls.push(u);const m=el(x.type.startsWith('video')?'video':'img',g,{src:u,controls:true,playsInline:true,alt:x.name});m.style.cssText='width:100%;border-radius:12px'});stop=()=>urls.forEach(URL.revokeObjectURL)},
'Tic Tac Toe'(b){const msg=el('p',b),g=el('div',b,{className:'grid'});g.style.gridTemplateColumns='repeat(3,1fr)';let c,done;
 const win=p=>[[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]].some(l=>l.every(n=>c[n]===p));
 const move=(n,p)=>{c[n]=p;g.children[n].textContent=p;if(win(p)){done=1;msg.textContent=p==='X'?'You win!':'I win.'}else if(c.every(v=>v)){done=1;msg.textContent='Draw.'}};
 const reset=()=>{c=Array(9).fill('');done=0;msg.textContent='You are X.';g.replaceChildren();c.forEach((_,n)=>{const t=el('button',g,{onclick:()=>{if(done||c[n])return;move(n,'X');if(done)return;const free=c.map((v,j)=>v?-1:j).filter(j=>j>=0);move(free[Math.random()*free.length|0],'O')}});t.style.height='80px'})};
 el('button',b,{textContent:'Restart',onclick:reset});reset()},
Memory(b){const msg=el('p',b),g=el('div',b,{className:'grid'});let a,lock,moves,t;
 const reset=()=>{clearTimeout(t);a=null;lock=0;moves=0;msg.textContent='Find the pairs.';g.replaceChildren();[...'★★♥♥♣♣♦♦♠♠♪♪☀☀☾☾'].map(v=>[Math.random(),v]).sort((x,y)=>x[0]-y[0]).forEach(([,v])=>{const c=el('button',g,{textContent:'?',onclick:()=>{if(lock||c.textContent!=='?')return;c.textContent=v;if(!a){a=c;return}msg.textContent='Moves: '+ ++moves;if(a.textContent===v){a=null;return}lock=1;const p=a;a=null;t=setTimeout(()=>{p.textContent=c.textContent='?';lock=0},700)}})})};
 el('button',b,{textContent:'Restart',onclick:reset});reset();stop=()=>clearTimeout(t)},
Dice(b){const o=el('output',b,{textContent:'–'}),r=el('div',b,{className:'row'});[['Coin',()=>Math.random()<.5?'Heads':'Tails'],['D6',()=>1+Math.random()*6|0],['D20',()=>1+Math.random()*20|0]].forEach(([n,f])=>el('button',r,{textContent:n,onclick:()=>{o.textContent=f();beep(660)}}))},
Converter(b){const v=el('input',b,{type:'number',value:1,ariaLabel:'Value'}),k=el('select',b,{ariaLabel:'Conversion'}),o=el('output',b);
 const u=[['km → miles',x=>x*.621371],['miles → km',x=>x*1.609344],['kg → lb',x=>x*2.204623],['lb → kg',x=>x*.453592],['°C → °F',x=>x*9/5+32],['°F → °C',x=>(x-32)*5/9],['cm → inches',x=>x/2.54],['inches → cm',x=>x*2.54]];
 u.forEach(([n],j)=>el('option',k,{textContent:n,value:j}));const run=()=>o.textContent=+u[k.value][1](+v.value).toFixed(3);v.oninput=k.onchange=run;run()}});
Object.assign(apps,{
'Focus timer'(b){const o=el('output',b),r=el('div',b,{className:'row'});let id;const show=n=>o.textContent=Math.floor(n/60)+':'+String(n%60).padStart(2,'0');[5,15,25].forEach(m=>el('button',r,{textContent:m+' min',onclick:()=>{clearInterval(id);const end=Date.now()+m*60000;show(m*60);id=setInterval(()=>{const n=Math.max(0,Math.round((end-Date.now())/1000));show(n);if(!n){clearInterval(id);beep(880,1)}},500)}}));show(1500);stop=()=>clearInterval(id)},
'Magic 8 ball'(b){const o=el('output',b,{textContent:'?'}),a=['Yes.','No.','Maybe.','Ask again later.','Absolutely.','Not likely.'];el('button',b,{textContent:'Shake',onclick:()=>{o.textContent=a[Math.random()*a.length|0];beep(520)}})},
'Password maker'(b){const o=el('output',b);o.style.fontSize='22px';o.style.userSelect='all';const make=()=>o.textContent=[...crypto.getRandomValues(new Uint32Array(16))].map(n=>'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789!@#$%'[n%62]).join('');el('button',b,{textContent:'New password',onclick:make});make()}});
const base={theme:'',accent:'',line:'',bg:'',font:'',size:14,gap:52,name:'o|9 system',motto:'think out loud.',left:false,rings:true,ticks:true,snd:true,wall:'',wave:true,speed:4,big:'O'};
let cfg={...base};try{Object.assign(cfg,JSON.parse(load('cfg','{}')))}catch(e){}
function set(k,v){cfg[k]=v;save('cfg',JSON.stringify(cfg));apply()}
function apply(){const d=document.documentElement,y=d.style,v=(n,x)=>x?y.setProperty(n,x):y.removeProperty(n);
 cfg.theme?d.dataset.theme=cfg.theme:delete d.dataset.theme;v('--accent',cfg.accent);v('--line',cfg.line);v('--bg',cfg.bg);
 const h=cfg.bg,lum=h&&(parseInt(h.slice(1,3),16)*3+parseInt(h.slice(3,5),16)*6+parseInt(h.slice(5),16))/10;
 v('--ink',h&&(lum>140?'#111':'#fff'));v('--mute',h&&(lum>140?'#444':'#ddd'));v('--panel',h);
 document.body.style.fontFamily=cfg.font;document.body.style.fontSize=cfg.size+'px';sound=cfg.snd;
 const c2=document.body.classList;c2.toggle('left',cfg.left);c2.toggle('norings',!cfg.rings);c2.toggle('noticks',!cfg.ticks);
 $('#home').style.background=cfg.wall?`url(${cfg.wall}) center/cover`:'';
 $('#deco text').textContent=[...cfg.big].slice(0,3).join('');$('#brand b').textContent=cfg.name;$('#brand small').textContent=cfg.motto;if(items)draw()}
const tree=[['Internet',['Browser']],['Office',['Notes','Tasks','Calendar','Calculator']],['Files and terminal',['Files','Terminal']],['Media',['Gallery','Sketch','Keys']],['Games',['Snake','Tic Tac Toe','Memory']],['Tools',['Stopwatch','Dice','Converter']],['Settings',['Themes','Settings']],['System',['System info','About']],['Focus',['Focus timer']],['Fun',['Magic 8 ball']],['Security',['Password maker']],'','• • •',''];
const nav=$('#xmb'),path=[];let items=null,list=tree;
const label=x=>x==='Settings'&&path.length?'Customise':Array.isArray(x)?x[0]:x;
let layers=[],pos=0,vel=0,tar=0,slide=0,slideV=0,drag=null,dragged=false,prev=0;
const ease=t=>1-(1-Math.min(1,Math.max(0,t)))**4,lim=i=>path.length?Math.max(0,Math.min(list.length-1,i)):i,wrap=(d,n)=>((d+n/2)%n+n)%n-n/2,at=i=>(i%list.length+list.length)%list.length;
function build(start,dir){layers.forEach(l=>{if(l.out)return;Object.assign(l,{out:true,age:0,dir,pos});l.nodes.forEach(n=>{n.tabIndex=-1;n.style.pointerEvents='none'})});
 pos=tar=r=start;vel=0;items=list.map((x,i)=>el('button',nav,{className:'item',textContent:x===null?'‹ Back':label(x)+(Array.isArray(x)?' ›':''),onclick:()=>{const d=path.length?i-r:wrap(i-r,list.length);d?go(r+d):enter()}}));
 layers.push({nodes:items,age:still.matches?9:0,dir,out:false,pos,root:!path.length,mark:true?null:el('div',nav,{textContent:'• • •',ariaHidden:'true'})});const m=layers.at(-1).mark;if(m)m.style.cssText='position:absolute;right:52px;top:calc(50% - 18px);line-height:36px;color:var(--accent);pointer-events:none;letter-spacing:4px';
 if(m&&cfg.left){m.style.right='auto';m.style.left='52px'}}
function enter(){const x=list[at(r)];if(gapRow(x))return;if(x===null)return back();if(Array.isArray(x)){beep(880);path.push(at(r));list=[null,...x[1]];build(1,1)}else open(x)}
function back(){if(!path.length)return;beep(440);list=tree;build(path.pop(),-1)}
function go(i){i=skip(lim(i),Math.sign(i-r));if(i!==r)beep(740);r=tar=i;if(still.matches)pos=i}
function draw(){}
function gapRow(x){return x===''||x==='• • •'}
function skip(i,d){while(gapRow(list[at(i)]))i+=d||1;return i}
const seam=(x,n)=>Math.floor(x/n)+Math.max(0,Math.min(1,(x%n+n)%n-(n-1))),gapped=(k,at_,n)=>k;
function paint(l){const side=cfg.left?1:-1,P=l.out?l.pos:pos,N=l.nodes.length;if(l.mark){const k=gapped(wrap(N-.5-P,N),P,N),a=Math.abs(k),s=l.mark.style;s.transform=`translate(${side*46*Math.cos(Math.min(a,4)*.39)}px,${k*cfg.gap+Math.tanh(k*1.4)*20}px)`;s.opacity=l.out?0:Math.max(0,1-a*.17)}l.nodes.forEach((n,i)=>{let k=i-(l.out?l.pos:pos);if(l.root)k=gapped(wrap(k,N),P,N);const a=Math.abs(k);if(a>6){n.style.visibility='hidden';return}
 const near=Math.exp(-k*k*1.6),lag=Math.min(a,5)*.05,e=l.out?1-ease((l.age-lag*.4)/.38):ease((l.age-lag)/.6),travel=(l.out?side*l.dir*170:-side*l.dir*220)*(1-e),x=travel+side*(46*Math.cos(Math.min(a,4)*.39)+near*6)+(l.out?0:slide),s=n.style;
 s.visibility='visible';s.transform=`translate3d(${x}px,${k*cfg.gap+Math.tanh(k*1.4)*20}px,0) rotate(${-side*k*3.2}deg) scale(${.68+near*.32})`;s.opacity=Math.max(0,1-a*.17)*e;s.fontWeight=Math.round(400+near*300);s.color=`color-mix(in srgb,var(--ink) ${Math.round(near*100)}%,var(--mute))`;n.classList.toggle('on',!l.out&&a<.5)})}
function frame(now){const dt=Math.min(.05,(now-prev)/1000)||0;prev=now;
 for(let left=dt;left>0;left-=.008){const h=Math.min(left,.008);if(!drag||drag.axis!=='y'){vel+=((tar-pos)*150-vel*25)*h;pos+=vel*h}if(!drag||drag.axis!=='x'){slideV+=(-slide*190-slideV*21)*h;slide+=slideV*h}}
 layers=layers.filter(l=>{l.age+=dt;if(!l.out||l.age<.53)return true;l.nodes.forEach(n=>n.remove());l.mark?.remove();return false});layers.forEach(paint);$('#ticks').style.backgroundPositionX=-(pos+path.length*3)*67+'px';requestAnimationFrame(frame)}
requestAnimationFrame(frame);
const wv=$('#wave'),g=wv.getContext('2d'),still=matchMedia('(prefers-reduced-motion:reduce)');let T=0,F=0,col='#7d8440';
let kick=0;function wave(){kick=kick*.95+Math.min(Math.abs(vel),8)*.003;requestAnimationFrame(wave);const w=wv.clientWidth,h=wv.clientHeight;if(wv.width!==w||wv.height!==h){wv.width=w;wv.height=h}
 g.clearRect(0,0,w,h);if(!cfg.wave)return;if(!still.matches)T+=cfg.speed*.003+vel*.001;if(!(F++%30))col=getComputedStyle(document.documentElement).getPropertyValue('--accent').trim();
 const bg=getComputedStyle(document.body).backgroundColor;for(let n=0;n<11;n++){const d=n/10,y0=h*(.58+.4*d*d),amp=(11+d*36)*(1+kick);g.beginPath();g.moveTo(-10,h+10);for(let x=-10;x<=w+14;x+=10){const u=(x-w/2)/(.5+d);g.lineTo(x,y0+Math.sin(u*.012+T*2+n*.55)*amp+Math.sin(u*.005-T*1.2+n*.3)*amp*.6)}g.lineTo(w+14,h+10);g.closePath();g.globalAlpha=1;g.fillStyle=bg;g.fill();g.globalAlpha=.04+d*.09;g.fillStyle=col;g.fill();g.globalAlpha=.15+d*.45;g.strokeStyle=col;g.lineWidth=.6+d*1.4;g.stroke()}
 g.globalAlpha=1}
function open(n){beep(990,.1);$('#wt').textContent=n;$('#body').replaceChildren();$('#win').hidden=false;apps[n]($('#body'));$('#x').focus()}
function close(){stop?.();stop=null;$('#win').hidden=true;beep(330,.1)}
$('#x').onclick=close;
addEventListener('keydown',e=>{if(!$('#win').hidden){if(e.key==='Escape')close();return}
 const k=e.key;if(k==='ArrowUp'||k==='ArrowDown'){e.preventDefault();go(r+(k==='ArrowUp'?-1:1))}else if(k==='Enter'||k==='ArrowRight'){e.preventDefault();enter()}else if(k==='ArrowLeft'||k==='Escape'){e.preventDefault();back()}});
const home=$('#home');let last=0;
home.addEventListener('pointerdown',e=>{dragged=false;if(!$('#win').hidden||!e.isPrimary)return;drag={x:e.clientX,y:e.clientY,from:pos,axis:'',ly:e.clientY,lt:e.timeStamp}});
addEventListener('pointermove',e=>{if(!drag||!e.isPrimary)return;const dx=e.clientX-drag.x,dy=e.clientY-drag.y;if(!drag.axis){if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';dragged=true}
 if(drag.axis==='x'){slide=dx*(path.length?.7:.25);slideV=0;return}
 let p=drag.from-dy/cfg.gap;const over=!path.length?0:p<0?p:p>list.length-1?p-list.length+1:0;if(over)p+=Math.sign(over)*(1-1/(Math.abs(over)*.55+1))-over;pos=p;
 const n=lim(Math.round(p));if(n!==r){r=n;beep(740)}const t=(e.timeStamp-drag.lt)/1000;if(t>0){vel=vel*.6-(e.clientY-drag.ly)/cfg.gap/t*.4;drag.ly=e.clientY;drag.lt=e.timeStamp}});
const up=e=>{if(!drag||!e.isPrimary)return;const{axis,x,lt}=drag;drag=null;if(axis==='x'&&e.type==='pointerup'&&Math.abs(e.clientX-x)>50)back();if(axis==='y'){if(e.timeStamp-lt>90)vel=0;r=tar=skip(lim(Math.round(pos+vel*.18)),Math.sign(vel||pos-Math.round(pos)));vel=Math.max(-14,Math.min(14,vel))}};
addEventListener('pointerup',up);addEventListener('pointercancel',up);
home.addEventListener('click',e=>{if(dragged){e.stopPropagation();dragged=false}},true);
home.addEventListener('wheel',e=>{if(!$('#win').hidden||Date.now()-last<120)return;last=Date.now();go(r+Math.sign(e.deltaY))});
[[190,70,20,28,''],[150,240,-35,55,'reverse'],[260,120,60,70,''],[110,45,-10,19,'reverse'],[230,230,0,90,'']].forEach(([rx,ry,a,t,dir])=>{const e=document.createElementNS('http://www.w3.org/2000/svg','ellipse');Object.entries({cx:200,cy:300,rx,ry,transform:`rotate(${a} 200 300)`}).forEach(([k,v])=>e.setAttribute(k,v));e.style.cssText=`animation:spin ${t}s linear infinite ${dir};opacity:.7`;$('#deco').append(e)});
const tick=()=>$('#clock').textContent=new Date().toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'});tick();setInterval(tick,5000);
apply();build(0,1);wave();
</script></body></html>

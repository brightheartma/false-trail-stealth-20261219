import {boot,blocked,home,visit,cleared,saveProgress,choose,saved,menuFrame,volume,openPause} from './shell.mjs';
import {createRun,sample} from './record.mjs';
import {setup,modal,begin,monitor,finish} from './panel.mjs';
let run=createRun();
import {fresh,step,boxes} from './warehouse.mjs';
import {draw,signature} from './draw.mjs';
const canvas=document.querySelector('canvas'),keys=new Set(),status=document.querySelector('#status'),task=document.querySelector('#task');
let master;
let s=fresh(({'2':2,'3':3,'4':4,'5':5,'6':6,'7':7,'8':8,'9':9,'10':10,'11':11,'12':12,'13':13,'14':14,'15':15,'16':16,'17':17,'18':18,'19':19,'20':20})[new URLSearchParams(location.search).get('level')]||1),pointer,ac,running=!document.hidden,last=0,bank=0,reserve=24;
export const state=()=>s;
function sound(f,x,d=.075,vol=.055){if(!ac)return;let o=ac.createOscillator(),v=ac.createGain(),pan=ac.createStereoPanner(),t=ac.currentTime;pan.pan.value=(x-480)/500;o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.52,t+d);v.gain.setValueAtTime(vol,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v).connect(pan).connect(master);o.start();o.stop(t+d)}
function clang(x){
 sound(476,x,.38,.105);sound(1175,x,.28,.073);sound(2131,x,.19,.05);
}
function splash(x){
 if(!ac)return;const n=Math.ceil(ac.sampleRate*.32),buf=ac.createBuffer(1,n,ac.sampleRate),samples=buf.getChannelData(0);
 for(let i=0;i<n;i++)samples[i]=(Math.random()*2-1)*.28*(1-i/n)**2;
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),pan=ac.createStereoPanner();
 src.buffer=buf;filter.frequency.setValueAtTime(3900,ac.currentTime);filter.frequency.exponentialRampToValueAtTime(470,ac.currentTime+.31);pan.pan.value=(x-480)/500;src.connect(filter).connect(pan).connect(master);src.start()
}
function start(){try{if(!ac){ac=new AudioContext();master=ac.createGain();master.connect(ac.destination);master.gain.value=volume()}if(ac.state==='suspended')ac.resume().catch(()=>{})}catch{ac=null}}
// Credit only actual clears in this page session. Retry replaces a level, never duplicates it.

function recordClear(){
 const count=type=>s.events.filter(e=>e[2]===type).length;
 cleared.set(s.level,[count('alarm'),count('duct'),count('link'),count('cut'),count('launch')]);
 saveProgress();if(!s.finale)return;
 const sums=[0,0,0,0,0];
 for(const row of cleared.values())row.forEach((n,i)=>sums[i]+=n);
 s.summary={completed:cleared.size,alarms:sums[0],vents:sums[1],links:sums[2],cuts:sums[3],decoys:sums[4]};
 if(!ac)return;
 for(const [i,hz] of [392,494,587,784].entries()){
   const t=ac.currentTime+i*.123,o=ac.createOscillator(),v=ac.createGain();
   o.frequency.value=hz;v.gain.setValueAtTime(0,t);v.gain.linearRampToValueAtTime(.072,t+.016);
   v.gain.exponentialRampToValueAtTime(.0001,t+.44);o.connect(v).connect(master);o.start(t);o.stop(t+.46);
 }
}
function next(){if(s.result==='clear'&&s.level<20)reset(s.level+1);else reset()}
function reset(level=s.level){visit(level);dirty=true;s=fresh(level);run=createRun();sample(run,s);begin(s);hud='';document.activeElement?.blur();history=null;last=0;keys.clear();pointer=null;running=!document.hidden;reserve=24;bank=0;paint()}
// Presentation samples only: never feed a rendered pose back to the simulation.
let history=null,hud='',scale=0,dirty=true;
const pose=({x,y,a,walk})=>({x,y,a,walk});
const snapshot=()=>[pose(s.p),...s.guards.map(pose)];
function blend(q,old,f){
 const da=Math.atan2(Math.sin(q.a-old.a),Math.cos(q.a-old.a));
 return {...q,x:q.x+(old.x-q.x)*(1-f),y:q.y+(old.y-q.y)*(1-f),
   walk:q.walk+(old.walk-q.walk)*(1-f),a:q.a-da*(1-f)};
}
function display(){
 if(!history||s.result||!running)return s;
 const phase=Math.max(0,Math.min(1,bank*60/1000));
 const guards=s.guards.map((g,i)=>blend(g,history[i+1],phase));
 const prev=history[0],p=s.p;
 let hero=p;
 if(pointer||keys.size){
   const dx=p.x-prev.x,dy=p.y-prev.y;
   const turning=Math.cos(p.a-prev.a)<.5;
   // Center a sub-tick around the authoritative pose. Do not lead on a
   // turn, near a pointer target or where the forward sample is blocked.
   let f=phase+.5;
   if(turning||pointer&&(pointer.x-p.x)*dx+(pointer.y-p.y)*dy<=0)f=1;
   if(f>1){
     const x=p.x+dx*(f-1),y=p.y+dy*(f-1);
     if(x<26||x>934||y<26||y>574||boxes.some(([l,t,w,h])=>x>l-10&&x<l+w+10&&y>t-10&&y<t+h+10)||pointer&&Math.hypot(pointer.x-p.x,pointer.y-p.y)<4)f=1;
   }
   hero=blend(p,prev,f);hero.a=blend(p,prev,Math.min(1,phase+.45)).a;
 }
 return {...s,p:hero,guards};
}
function fit(){
 scale=devicePixelRatio||1;dirty=false;
 const r=canvas.getBoundingClientRect();
 if(r.width<1)return;
 // Match the two snapped endpoints, including fractional page zoom.
 const w=Math.round(r.right*scale)-Math.round(r.left*scale);
 const h=Math.round(r.bottom*scale)-Math.round(r.top*scale);
 const k=Math.min(1,2880/w),width=Math.round(w*k),height=Math.round(h*k);
 if(canvas.width!==width||canvas.height!==height){canvas.width=width;canvas.height=height}
}
new ResizeObserver(()=>{dirty=true}).observe(canvas);
function paint(){if(dirty||scale!==devicePixelRatio)fit();draw(s.result?{...s,result:'',summary:null}:display());monitor(s);
 const seconds=Math.ceil((s.bot?.left||s.mask?.left||0)/60);const id=[seconds,!!s.bot?.left,s.level,s.p.wet,s.result,s.bag,s.targets.filter(t=>t.taken).length].join(':');if(hud===id)return;hud=id;
 status.textContent=seconds?`◆ ${seconds}s`:s.p.wet?'● WET':'○ DRY';status.style.color=seconds?(seconds<=3?'#ffb35e':'#cfadff'):s.p.wet?'#5df4ff':'#91f5c7';task.textContent=s.summary?'HEIST COMPLETE':s.result==='clear'?'Case secured':s.result?'Caught':s.level===6?(s.bag?'← EXIT  /  EXIT →':'Steal the gold case'):s.targets.length?(s.bag?(s.level===8?'2 / 2  ·  ← EXIT':'2 / 2  ·  EXIT ↑'):`CASES  ${s.targets.filter(t=>t.taken).length} / 2`):s.bag?'Return to EXIT':'Steal the gold case';
 if(s.bot&&!s.result&&(s.bot.left||!s.mask?.left)){status.textContent=seconds?`BOT ${seconds}s`:'PILOT';status.style.color=seconds&&seconds<=3?'#ffbb62':'#5df4ff';if(seconds)task.textContent='Robot linked'}
}
document.querySelector('#retry').onclick=()=>reset();
addEventListener('keydown',e=>{if(blocked()||modal()||e.repeat||e.target instanceof HTMLButtonElement&&['Enter',' '].includes(e.key))return;if(e.key==='Escape'&&!s.result){e.preventDefault();return openPause()}let k=e.key.toLowerCase();if(k==='r')return reset();if(k==='enter'&&s.result){e.preventDefault();return next()}if(['w','a','s','d','arrowleft','arrowright','arrowup','arrowdown',' '].includes(k)){e.preventDefault();start();keys.add(k);pointer=null}});addEventListener('keyup',e=>keys.delete(e.key.toLowerCase()));
function point(e){const r=canvas.getBoundingClientRect();return {x:(e.clientX-r.left)*960/r.width,y:((e.clientY-r.top)*1060/r.height-16)/1.72}}
canvas.onpointerdown=e=>{if(blocked()||!e.isPrimary)return;if(s.result)return next();canvas.setPointerCapture(e.pointerId);start();const q=point(e);pointer={...q,down:q,id:e.pointerId,drag:false,motion:0}};
canvas.onpointermove=e=>{
 if(pointer?.id!==e.pointerId)return;
 const q=point(e),d=Math.hypot(q.x-pointer.x,q.y-pointer.y);
 if(Math.hypot(q.x-pointer.down.x,q.y-pointer.down.y)>1)pointer.drag=true;
 if(d>.2)pointer.motion=3;
 Object.assign(pointer,q);
};
canvas.onpointerup=canvas.onpointercancel=canvas.onlostpointercapture=e=>{if(pointer?.id===e.pointerId)pointer=null};
function pause(){history=null;keys.clear();pointer=null;running=false;last=bank=0}
function resume(){history=null;if(!blocked()&&!modal()&&!document.hidden){running=true;last=bank=0}}
addEventListener('blur',pause);addEventListener('focus',resume);
document.addEventListener('visibilitychange',()=>document.hidden?pause():document.hasFocus()&&resume());
function tick(){
 history=snapshot();const remote=!!s.bot?.left,actor=remote?s.bot:s.p;
 let axis=(a,b)=>Number(keys.has(a)||keys.has(b)),x=axis('d','arrowright')-axis('a','arrowleft'),y=axis('s','arrowdown')-axis('w','arrowup'),stride;
 if(pointer){
   x=pointer.x-actor.x;y=pointer.y-actor.y;const gap=Math.hypot(x,y);
   if(pointer.drag){
     // Short tracking reserve, never refilled by releasing/regrabbing while moving.
     const extra=pointer.motion?Math.min(1,reserve,Math.max(0,gap-2.5)):0;
     stride=Math.min(gap,2.5+extra);reserve-=extra;
     if(pointer.motion)pointer.motion--;
     if(gap<.08)x=y=0;
   }else if(gap<3)x=y=0;
 }
 if(!x&&!y)reserve=Math.min(24,reserve+.4);
 let bodies=[s.p,...s.guards],before=bodies.map(p=>Math.floor(p.walk/26)),n=s.events.length,wet=s.p.wet;step(s,x,y,stride);sample(run,s);
 if(remote!==!!s.bot?.left){keys.clear();pointer=null;history=null;reserve=24}
 if(s.vent?.trip){pointer=null;history=null}
 bodies.forEach((p,i)=>{if(Math.floor(p.walk/26)!==before[i])sound(i?125:p.wet?490:216,p.x,.085,i?.085:.046)});
 if(wet!==s.p.wet)sound(s.p.wet?630:960,s.p.x,.2);for(let [,id,m,at] of s.events.slice(n))m==='clang'?clang(id):id==='splash'?splash(at):sound(m==='alarm'?1650:m==='shut'?145:m==='open'?780:m==='cut'?170:m==='power'?990:m==='ping'?1180:id==='loot'?1400:m==='spot'?780:m==='track'?550:330,id==='loot'?(at??s.item.x):id,.24,.1);if(s.result==='clear')recordClear();if(s.result)finish(s,run,signature(s));if(s.result&&!s.summary)sound(s.result==='clear'?1300:155,480,.65,.18)}
function frame(t){if(home()){if(dirty||scale!==devicePixelRatio)fit();menuFrame(t,canvas);requestAnimationFrame(frame);return}let dt=last?Math.min(100,t-last):0;last=t;if(running&&!s.result){bank+=dt;while(bank>=1000/60&&!s.result){tick();bank-=1000/60}paint()}else if(dirty||scale!==devicePixelRatio)paint();requestAnimationFrame(frame)}
setup({pause,resume,reset,next,choose,cleared,saved});
boot({pause,resume,reset,state,adjust:()=>{if(master)master.gain.value=volume()}});
if(!home()){visit(s.level);sample(run,s);begin(s);paint()}
requestAnimationFrame(frame);
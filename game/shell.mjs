import {manual} from './manual.mjs';

import {opening,advance,project} from './showcase.mjs';
import {files} from './record.mjs';
import {archive,modal} from './panel.mjs';
const $=id=>document.getElementById(id),body=document.body,br=$('breakMenu'),prefs=$('prefs');
const key='false-trail.campaign.v1',valid=n=>Number.isInteger(n)&&n>=1&&n<=20;
let local=true,recent=0,api,demo,previous=0,bank=0,stamp='',paintAgain=true;
const settings={volume:100,sound:true,contrast:false,reduce:matchMedia('(prefers-reduced-motion: reduce)').matches,guards:true,meter:true};
export const cleared=new Map(),saved=()=>local,home=()=>!$('home').hidden,blocked=()=>home()||br.open||prefs.open;
try{
 const raw=JSON.parse(localStorage.getItem(key));
 if(valid(raw?.recent))recent=raw.recent;
 for(const [id,row] of raw?.records||[])if(valid(id)&&Array.isArray(row)&&row.length===5&&row.every(x=>Number.isSafeInteger(x)&&x>=0))cleared.set(id,row);
 for(const field of Object.keys(settings))if(typeof raw?.settings?.[field]===typeof settings[field])settings[field]=raw.settings[field];
 settings.volume=Math.max(0,Math.min(100,settings.volume));
 localStorage.setItem(key+'.test','1');localStorage.removeItem(key+'.test');
}catch{local=false}
function status(){
 $('storage').textContent=`${cleared.size} / 20 CLEARED   ·   ${local?'LOCAL RECORD':'SESSION ONLY'}`;
 $('saveStatus').textContent=local?'Saved on this device':'Session only · Storage unavailable';
}
export function saveProgress(){
 if(local)try{localStorage.setItem(key,JSON.stringify({recent,records:[...cleared],settings}))}catch{local=false}
 status();
}
export const volume=()=>settings.sound?settings.volume/100:0;
function apply(){
 $('percent').textContent=settings.volume+'%';
 body.classList.toggle('contrast',settings.contrast);body.classList.toggle('still',settings.reduce);
 $('units').hidden=!settings.guards;$('expose').hidden=!settings.meter;
 api.adjust();paintAgain=true;status();
}
function showMenu(){
 api.pause();$('report').hidden=true;body.classList.add('lobby');$('home').hidden=false;
 if(location.search)history.replaceState(null,'',location.pathname);
 $('continue').hidden=!recent;
 $('continue').querySelector('span').textContent=recent?`${String(recent).padStart(2,'0')} / ${files[recent-1][0]}`:'';
 status();demo=opening();previous=bank=0;paintAgain=true;
 const primary=$(recent?'continue':'newGame');mark(primary);primary.focus({preventScroll:true});
}
// A separate clock; no gameplay tick, scoring, sound events or persistence.
export function menuFrame(t,canvas){
 const size=[canvas.width,canvas.height,innerWidth,innerHeight].join(':');
 if(previous&&!document.hidden&&!settings.reduce&&!document.querySelector('dialog[open]')){
  bank+=Math.min(90,t-previous);
  while(bank>=1000/42){bank-=1000/42;
   if(demo.t>=816||demo.result)demo=opening();else advance(demo);
   paintAgain=true;
  }
 }
 previous=t;
 if(paintAgain||size!==stamp){project(demo,canvas);stamp=size;paintAgain=false}
}
export function visit(level){
 recent=level;saveProgress();
 if(location.search&&Number(new URLSearchParams(location.search).get('level'))!==level)history.replaceState(null,'','?level='+level);
}
export function choose(n){
 if(br.open)br.close();body.classList.remove('lobby');$('home').hidden=true;demo=null;
 api.reset(n);
}
function startNew(){cleared.clear();choose(1)}
export function openPause(){
 if(blocked()||modal()||api.state().result)return;
 api.pause();$('pausedLevel').textContent=document.querySelector('header small').textContent;br.showModal();
}
let synth,lastNote=-Infinity;
function unlock(){
 if(!volume())return;
 try{synth??=new AudioContext();if(synth.state==='suspended')synth.resume().catch(()=>{})}catch{}
}
function note(confirm){
 if(!volume()||!synth||synth.state==='closed')return;
 if(!confirm&&(synth.state!=='running'||performance.now()-lastNote<65))return;
 lastNote=performance.now();
 const o=synth.createOscillator(),g=synth.createGain(),t=synth.currentTime,d=confirm?.115:.059;
 o.frequency.setValueAtTime(confirm?538:740,t);o.frequency.exponentialRampToValueAtTime(confirm?880:602,t+d*.72);
 g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume()*(confirm?.038:.024),t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+d);
 o.connect(g).connect(synth.destination);o.start(t);o.stop(t+d+.005);
}
function mark(item){
 for(const button of $('home').querySelectorAll('button'))button.classList.toggle('selected',button===item);
}
export function boot(h){
 api=h;
 // Keep the highlight on the same command for pointer and keyboard.
 const list=$('home').querySelector('.choices');
 list.addEventListener('pointerdown',unlock);
 list.addEventListener('keydown',unlock);
 list.addEventListener('click',()=>{unlock();note(true)},true);
 list.addEventListener('focusin',e=>{if(!e.target.classList.contains('selected'))note(false);mark(e.target)});
 list.addEventListener('pointermove',e=>{const item=e.target.closest('button');if(item&&item!==document.activeElement)item.focus({preventScroll:true})});
 list.addEventListener('keydown',e=>{
  if(!['ArrowDown','ArrowUp'].includes(e.key))return;
  e.preventDefault();const items=[...list.querySelectorAll('button:not([hidden])')];
  items[(items.indexOf(document.activeElement)+(e.key==='ArrowDown'?1:-1)+items.length)%items.length].focus({preventScroll:true});
 });
 for(const k of Object.keys(settings)){
  const input=$(k);if(k==='volume')input.value=settings[k];else input.checked=settings[k];
  input.oninput=()=>{settings[k]=k==='volume'?input.valueAsNumber:input.checked;apply();saveProgress()};
 }
 apply();
 const fs=$('fullscreen');fs.hidden=!document.fullscreenEnabled||!document.documentElement.requestFullscreen;
 fs.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{fs.textContent='Fullscreen unavailable';fs.disabled=true}};
 document.addEventListener('fullscreenchange',()=>fs.textContent=document.fullscreenElement?'Exit fullscreen':'Fullscreen');
 $('newGame').onclick=()=>recent||cleared.size?$('confirmNew').showModal():startNew();
 $('erase').onclick=()=>{$('confirmNew').close();startNew()};$('continue').onclick=()=>choose(recent);
 $('settings').onclick=$('options').onclick=()=>prefs.showModal();$('help').onclick=()=>manual(settings.reduce);
 document.querySelectorAll('[data-back]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
 $('select').onclick=$('missions').onclick=archive;
 $('pause').onclick=openPause;$('goOn').onclick=()=>br.close();
 br.onclose=()=>{if(!blocked()&&!modal()&&document.hasFocus()){document.activeElement?.blur();api.resume()}};
 $('restart').onclick=()=>choose(api.state().level);
 $('leave').onclick=$('quit').onclick=()=>{if(br.open)br.close();showMenu()};
 if(!/^(?:[1-9]|1\d|20)$/.test(new URLSearchParams(location.search).get('level')))showMenu();
}
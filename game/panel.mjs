import {files,chapters,exposure,evaluate,pct,time} from './record.mjs';
const $=id=>document.getElementById(id),lib=$('library'),report=$('report'),viewer=$('viewer');
const key='false-trail.missions.v1',names={patrol:'Patrol',track:'Tracking',search:'Search',return:'Return',inspect:'Investigate',spot:'Sighted',pursue:'Decoy',fooled:'Fooled',listen:'Listening',repair:'Repair'};
const badges=['First extraction','Zero exposure','Close escape','Five S ranks','All 20'];
let db={best:{},earned:[]},local=true;
try{const a=JSON.parse(localStorage.getItem(key));if(a?.best&&Array.isArray(a.earned))db=a}catch{local=false}
function save(){try{localStorage.setItem(key,JSON.stringify(db))}catch{local=false}}
function record(level,r,s){
 const old=db.best[level],better=!old||r.score>old.score||r.score===old.score&&r.ticks<old.ticks;
 if(better)db.best[level]=r;
 const completed=Object.values(db.best),tests=[true,!r.peak,s.guards.some(g=>g.escaped),completed.filter(q=>q.rank==='S').length>=5,completed.length===20];
 tests.forEach((v,i)=>{if(v&&!db.earned.includes(i))db.earned.push(i)});save();return better;
}
const num=n=>String(n).padStart(2,'0');
let level,trail,prev,guardText,api;
export function begin(s){level=s.level;prev=-1;guardText='';trail=null;report.hidden=true;
 $('tip').textContent='R · Retry mission';
 document.querySelector('small').textContent=`${num(level)} / ${files[level-1][0].toUpperCase()}`;
}
export function monitor(s){
 const val=exposure(s),n=Math.round(val*100);
 if(prev!==n){prev=n;const rail=$('expose');rail.querySelector('output').textContent=n+'%';rail.querySelector('u').style.transform=`scaleX(${n/100})`;rail.style.setProperty('--alert',n>=72?'#ff7159':n>0?'#ffd379':'#6ae6e5')}
 const txt=s.guards.map((g,i)=>`${i?'B':'A'} · ${g.pass?'Pass':names[g.mode]||'Patrol'}`).join('|');
 if(txt!==guardText){guardText=txt;$('units').replaceChildren(...txt.split('|').map(v=>{const t=document.createElement('span');t.textContent=v;if(v.includes('Sighted'))t.style.color='#ff9777';return t}))}
}
export function finish(s,run,style){
 const clear=s.result==='clear',r=evaluate(level,s.t,run.peak,run.chase,clear),best=clear&&record(level,r,s),q=s.summary;
 trail=run.trail;
 $('stamp').textContent=q?'FALSE TRAIL':`MISSION ${num(level)}  /  ${files[level-1][0].toUpperCase()}`;
 $('headline').textContent=q?'HEIST COMPLETE':clear?'MISSION CLEAR':'CAUGHT';
 $('memo').textContent=q?`${q.completed} / 20 Missions Completed`:(clear?style+(best?'  ·  NEW BEST':''):(s.guards.some(g=>g.alert>=1)?'Guard exposure reached 100%':'Intercepted at close range'));
 $('metrics').innerHTML=[['RANK',r.rank],['TIME',time(r.ticks)],['PEAK EXPOSURE',pct(r.peak)]].map(([k,v])=>`<div>${k}<strong>${v}</strong></div>`).join('');
 $('total').textContent=q?`CAMPAIGN  /  ${q.alarms} alarms · ${q.vents} vents · ${q.links} links · ${q.cuts} cuts · ${q.decoys} decoys`:'';
 $('advance').hidden=!clear||!!q;$('again').textContent=clear?'↻ Restart':'↻ Retry';$('again').classList.toggle('primary',$('advance').hidden);
 report.hidden=false;report.scrollTop=0;
}
function chapter(k){
 const nav=lib.querySelector('nav');nav.replaceChildren();chapters.forEach((title,i)=>{const t=document.createElement('button');t.textContent=title;t.setAttribute('aria-pressed',i===k);t.onclick=()=>chapter(i);nav.append(t)});
 const cards=$('cards');cards.replaceChildren();
 for(let i=k*5;i<k*5+5;i++){
  const n=i+1,best=db.best[n],card=document.createElement('button');card.dataset.mission=n;
  card.innerHTML=`<img alt="" src="stills/${n}.webp"><b>${num(n)}${n===level?' · CURRENT':''}</b><strong>${files[i][0]}</strong><span>${files[i][1]}</span><span class="best"></span>`;
  card.querySelector('.best').textContent=(api.cleared.has(n)?'✓ ':'')+(best?`Best ${best.rank} · ${time(best.ticks)}`:'— Not cleared');
  card.onclick=()=>{lib.close();api.choose(n)};cards.append(card);
 }
 lib.scrollTop=0;
}
export function archive(){
 api.pause();$('progress').textContent=`${api.cleared.size} / 20 CLEARED · ${local&&api.saved()?'LOCAL RECORD':'SESSION ONLY'}`;
 $('medals').innerHTML='BADGES　'+badges.map((v,i)=>db.earned.includes(i)?`<i>◆ ${v}</i>`:`◇ ${v}`).join('　');chapter(Math.floor(((level||1)-1)/5));lib.showModal();
}
let raf,playing,head,still,prior;
function render(){
 const canvas=$('film'),c=canvas.getContext('2d'),end=trail.at(-1)[0];
 c.fillStyle='#081823';c.fillRect(0,0,1440,795);if(still.naturalWidth){c.globalAlpha=.3;c.drawImage(still,0,0,1440,795);c.globalAlpha=1}
 const x=q=>q[0]*1.5,y=q=>(16+q[1]*1.72)*.75;
 let j=0;while(j<trail.length-1&&trail[j+1][0]<=head)j++;
 for(const [id,color] of [[2,'#ff896b'],[3,'#ff896b'],[4,'#ffcd59'],[1,'#62f8fd']]){
  if(!trail[j][id])continue;
  c.beginPath();c.strokeStyle=color;c.lineWidth=id===1?5:3;c.globalAlpha=id===1?1:.7;
  for(let k=id===1?0:Math.max(0,j-60);k<=j;k++){const q=trail[k][id];if(id===1&&trail[k][6])c.moveTo(x(q),y(q));else c.lineTo(x(q),y(q))}c.stroke();c.globalAlpha=1;
  const q=trail[j][id];c.fillStyle=color;c.strokeStyle='#06141d';c.beginPath();c.arc(x(q),y(q),id===(trail[j][5]?4:1)?15:10,0,Math.PI*2);c.fill();c.stroke();
 }
 $('clock').textContent=time(head)+' / '+time(end);$('seek').value=head;
}
function animate(t){if(!viewer.open)return;if(playing){head=Math.min(trail.at(-1)[0],head+(t-prior)*.06);render();if(head>=trail.at(-1)[0]){playing=false;$('playback').textContent='Replay'}}prior=t;raf=requestAnimationFrame(animate)}
function replay(){api.pause();still=new Image();still.src=`stills/${level}.webp`;$('routeName').textContent=files[level-1][0];head=0;playing=true;$('seek').max=trail.at(-1)[0];$('playback').textContent='Pause';viewer.showModal();render();prior=performance.now();raf=requestAnimationFrame(animate)}
export function modal(){return lib.open||viewer.open}
export function setup(handlers){
 api=handlers;$('archive').onclick=$('browse').onclick=archive;$('again').onclick=()=>api.reset();$('advance').onclick=api.next;$('route').onclick=replay;
 $('resume').onclick=()=>lib.close();$('back').onclick=()=>viewer.close();
 for(const dialog of [lib,viewer])dialog.onclose=()=>{if(dialog===viewer)cancelAnimationFrame(raf);document.activeElement?.blur();if(!modal()&&!document.hidden&&document.hasFocus())api.resume()};
 $('playback').onclick=()=>{if(head>=trail.at(-1)[0])head=0;playing=!playing;$('playback').textContent=playing?'Pause':'Play'};
 $('seek').oninput=()=>{head=Number($('seek').value);playing=false;$('playback').textContent='Play';render()};
 report.onpointerdown=e=>{if(!e.target.closest('button'))api.next()};
}
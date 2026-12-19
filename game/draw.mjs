import {boxes,mats,pools,loot,exit,ray,sight,grate,reach,circuitEdge,repairTime,shutter} from './warehouse.mjs';
const canvas=document.querySelector('canvas'),screen=canvas.getContext('2d');
let c=screen;
const mint='#90f5bf',blue='#70f7ff',gold='#ffcd52',ink='#101f2b';
function rect(x,y,w,h,col,r=0){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function path(points,col,width=0){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}else{c.closePath();c.fillStyle=col;c.fill()}}
function oval(x,y,w,h,col,width=0){c.beginPath();c.ellipse(x,y,w,h,0,0,Math.PI*2);if(width){c.strokeStyle=col;c.lineWidth=width;c.stroke()}else{c.fillStyle=col;c.fill()}}
// World coordinates specify placement only. Glyphs get a single device-space fill.
const px=x=>Math.round(x*canvas.width/960),py=y=>Math.round((16+1.72*y)*canvas.height/1060);
function label(x,y,str,col,size=12){
 c.save();c.resetTransform();
 const font=Math.round(size*canvas.width/960);
 c.font=`700 ${font}px Arial,sans-serif`;c.textAlign='left';c.fillStyle=col;
 c.fillText(str,px(x)-Math.round(c.measureText(str).width/2),py(y));c.restore();
}
function sign(x,y,str,color,size){
 c.save();c.resetTransform();
 const dry=str==='DRY',scale=canvas.width/960;
 const font=Math.max(12,Math.round(size*scale));
 c.font=`bold ${font}px Arial,sans-serif`;c.textAlign='left';c.textBaseline='alphabetic';
 const m=c.measureText(str),left=px(x)-Math.round(m.width/2),base=py(y)+Math.round(m.actualBoundingBoxAscent/2);
 const pad=Math.max(2,Math.round(font*.22)),height=Math.round(font*1.28);
 rect(left-pad,py(y)-Math.round(height/2),Math.ceil(m.width)+2*pad,height,dry?'#092d28':'#102832',Math.max(1,Math.round(font*.13)));
 c.fillStyle=color;c.fillText(str,left,base);c.restore();
}
function wall(block){
 const [x,y,w,h]=block,top=y-13;
 rect(x+4,y+6,w+1,h+1,'#040b1375',2);
 // Rasterize directly into the final-size walls layer. No tile rescale.
 c.save();c.resetTransform();const left=px(x),right=px(x+w),start=py(top),end=py(y+h);
 c.beginPath();c.rect(left,start,right-left,end-start);c.clip();
   let seed=(x*701+y*397+w*71+h)>>>0;
   const rand=()=>((seed=(Math.imul(seed,1664525)+1_013_904_223)>>>0)/4294967296);
   function fill(x,y,w,h,color){const l=px(block[0]+x),u=py(top+y);c.fillStyle=color;c.fillRect(l,u,Math.max(1,px(block[0]+x+w)-l),Math.max(1,py(top+y+h)-u))}
   const courses=Math.max(1,Math.round(h/16)),rise=h/courses,span=w/Math.max(2,Math.round(w/35));
   fill(0,0,w,h,'#abb5b5');fill(0,h,w,13,'#778587');
   for(let row=0;row<=courses;row++){
     const side=row===courses,Y=side?h:row*rise,H=side?13:rise;
     for(let pos=row%2?-span/2:0;pos<w-.1;pos+=span){
       const X=Math.max(0,pos),W=Math.min(w,pos+span)-X;
       const v=(side?48:78)+Math.floor(rand()*13)-6;
       fill(X+.63,Y+.65,W-1.26,H-1.3,`rgb(${v},${v+13},${v+17})`);
       fill(X+.65,Y+.6,W-1.3,.85,'#ffffff1c');
       fill(X+.55,Y+H-1.55,W-1.1,1,'#101d2445');
       for(let i=0;i<4;i++)fill(X+1+rand()*(W-4),Y+1+rand()*(H-3),.6+rand()*1.6,.75,i%2?'#dae4dd24':'#18222640');
       if(rand()<.19)fill(X+1+rand()*(W-5),Y+.4,1+rand()*2,1.5,'#b0bab980');
     }
   }
   fill(0,0,w,1.1,'#b6c1c0');fill(0,0,1,h,'#becaca90');
   fill(w-1.3,0,1.3,h+13,'#17292e77');fill(0,h-1,w,1,'#bac5c4');
   fill(0,h,w,2,'#12232b55');fill(0,h+11.5,w,1.5,'#223236');
 c.restore();
}
function deck(s){rect(5,6,950,590,'#0b161f',16);rect(10,5,940,581,'#637884',12);rect(15,11,930,572,'#2c4856',9);
 for(let i=0;i<19;i++)for(let j=0;j<12;j++){rect(16+49*i,12+j*47.5,48,46.5,(i*3+j*7)%5?'#345362':'#365664');rect(20+49*i,16+47.5*j,2,2,'#547683')}
 for(let y of [88,511,271,328])for(let x=42;x<930;x+=29)rect(x,y,18,2,'#d7cd8e55');
 for(let x of [29,268,520,702,922])for(let y of [8,580]){rect(x-12,y-4,25,8,ink,2);rect(x-9,y-2,19,4,'#a9e2dd',2)}
 for(let [x,y,w,h] of pools){c.save();c.translate(x+w/2,y+h/2);c.scale(w/2,h/2);let pts=Array.from({length:80},(_,i)=>{let a=i*Math.PI/40,k=1+.07*Math.sin(5*a)+.04*Math.cos(9*a);return [k*Math.cos(a),k*Math.sin(a)]});path(pts,'#126987');path(pts,'#50cddd',.045);c.restore();oval(x+w*.44,y+h*.48,w*.29,h*.19,'#33a3bf');rect(x+w*.22,y+h*.33,w*.28,3,'#8de9ee',2);rect(x+w*.6,y+h*.64,10,2,blue,1)}
 for(let [x,y,w,h] of mats){
   c.save();c.resetTransform();const l=px(x),u=py(y),W=px(x+w)-l,H=py(y+h)-u;
   const edge=Math.max(1,px(2)),bar=Math.max(2,px(3));
   rect(l-edge,u-edge,W+edge*2,H+edge*2,ink,edge*2);rect(l,u,W,H,'#9af9cb',bar);
   rect(l+bar,u+bar,W-2*bar,H-2*bar,'#185648',edge);
   c.fillStyle='#74d3a9';const count=Math.max(2,Math.round((w-8)/7));
   for(let k=0;k<count;k++)c.fillRect(l+Math.round((k+.5)*(W-2*bar)/count+bar/2),u+bar+edge,bar,H-2*(bar+edge));
   c.restore();
 }
 if(s.level===5){rect(423,9,122,68,'#154438',7);rect(423,9,122,6,mint);for(let i of [431,528])for(let j=21;j<71;j+=12)rect(i,j,8,6,mint);path([[473,39],[484,28],[495,39]],mint,4);return}
 if(s.level===6){rect(889,245,59,110,'#154438',6);rect(942,245,6,110,mint);for(let y of [251,340])for(let i=0;i<5;i++)rect(894+i*10,y,5,8,mint);path([[920,287],[933,300],[920,313]],mint,4)}
 rect(12,245,59,110,'#154438',6);rect(12,245,6,110,mint);for(let y of [251,340])for(let i=0;i<5;i++)rect(22+i*10,y,5,8,mint);path([[40,287],[27,300],[40,313]],mint,4);
}
function hotFloor(){
 const [x,y,w,h]=grate;
 rect(x,y,w,h,'#5b4239',3);rect(x+3,y+3,w-6,h-6,'#372f34',3);
 for(let i=x+7;i<x+w-6;i+=12){rect(i,y+4,6,h-8,'#905c45',2);rect(i,y+5,2,h-10,'#d9824e',1)}
 for(let j=y+4;j<y+h;j+=30){rect(x+2,j,w-4,4,'#422f2c');rect(x+3,j,w-6,1,'#d59562')}
 for(let i of [x+23,x+w-23]){rect(i-13,y+74,26,34,'#422f2c',5);for(let k of [-6,0,6])path([[i+k,y+101],[i+k+2,y+94],[i+k-2,y+88],[i+k,y+81]],'#ffbe75',2)}
}
function clouds(s){
 for(let f of s.steam){let r=f.r,t=(s.t-f.born)*.05;
  oval(f.x,f.y,r,r,'#c1fff042');oval(f.x,f.y,r*.91,r*.91,'#92d9d3aa');
  for(let j=0;j<3;j++){let a=j*2.094+t*.35;oval(f.x+Math.cos(a)*r*.46,f.y+Math.sin(a)*r*.46,r*.48,r*.48,'#c5f5eaa6')}
  if(f.born%2===0)oval(f.x+Math.cos(t)*6,f.y-r*.25,r*.24,r*.17,'#effff5ac');
 }
}
// Insert both sides of every silhouette discontinuity in the projected fan.
function cornerFan(v,n){
 const angles=[];
 for(let i=-n;i<=n;i++)angles.push(v.arc*i/n);
 for(const [x,y,w,h] of boxes)for(const u of [x,x+w])for(const j of [y,y+h]){
   const a=Math.atan2(j-v.y,u-v.x)-v.a,da=Math.atan2(Math.sin(a),Math.cos(a));
   if(Math.abs(da)<v.arc-1e-6)angles.push(da-1e-6,da+1e-6);
 }
 return [[v.x,v.y],...angles.sort((a,b)=>a-b).map(delta=>{
   const a=v.a+delta,d=sight(v,a,v.range);return [v.x+d*Math.cos(a),v.y+d*Math.sin(a)];
 })];
}
function cone(g,cargo){let col=g.mode==='spot'?'255,72,57':g.mode==='track'?'255,159,56':'255,207,106';let fan=cargo?cornerFan(g,140):[[g.x,g.y]];if(!cargo)for(let i=-140;i<=140;i++){let a=g.a+g.arc*i/140,d=sight(g,a,g.range);fan.push([g.x+d*Math.cos(a),g.y+d*Math.sin(a)])}fan.push(fan[0]);let grad=c.createRadialGradient(g.x,g.y,0,g.x,g.y,g.range);grad.addColorStop(0,`rgba(${col},.52)`);grad.addColorStop(1,`rgba(${col},.17)`);path(fan,grad);path(fan,`rgba(${col},.76)`,1.55)}
// The hardware belongs to the size-keyed wall layer; only the breeze moves.
function ductHardware(ends){
 const [a,b]=ends,w=b.x-a.x;
 c.save();c.translate(a.x,a.y);
 const steel=(top,h,stops)=>{
  const g=c.createLinearGradient(0,top,0,top+h);
  for(const [at,col] of stops)g.addColorStop(at,col);return g;
 };
 rect(0,-10,w,28,'#0a141e80',5);
 rect(0,-14,w,28,'#15232c',4);
 rect(0,-12,w,24,steel(-12,24,[[0,'#d1dadd'],[.14,'#a1afb6'],[.24,'#85949e'],[.72,'#697984'],[.78,'#455664'],[1,'#34454f']]),2);
 for(let i=1;i<6;i++){
  const x=w*i/6;rect(x-4,-14,9,29,'#293943',1);rect(x-3,-14,6,26,'#8b99a1',1);
  rect(x-3,-14,6,3,'#ced7d9');rect(x-3,6,6,6,'#51616a');rect(x,-10,1.5,17,'#546573');
 }
 c.restore();
 for(const {x,y} of ends){
  c.save();c.translate(x,y);
  rect(-30,-27,62,64,'#0b1720a0',8);rect(-31,-32,62,65,'#101c24',7);
  rect(-29,-30,58,61,'#3e505b',6);
  rect(-29,-30,58,57,steel(-30,57,[[0,'#d9dfe1'],[.08,'#a5b2ba'],[.54,'#72818b'],[1,'#92a1aa']]),5);
  rect(-21,-21,42,43,'#bfcbce',3);rect(-21,-22,42,42,'#35444d',3);rect(-19,-19,38,38,'#0c151c',2);
  for(let j=-2;j<=2;j++){
   const t=j*7;
   path([[-17,t-2],[15,t-2],[18,t+1],[-15,t+1]],'#98aab3');
   rect(-15,t+1,33,2,'#465965');rect(-17,t-2,32,1,'#e2eaeb');
  }
  for(const i of [-23,23])for(const j of [-24,22]){
   oval(i,j,3.6,3.6,'#283743');oval(i,j-.45,2.7,2.7,'#c4ced1');
   path([[i-1.5,j+1],[i+1.5,j-2]],'#36444b',1.4);
  }
  rect(-10,-29,20,6,ink,2);rect(-7,-28,14,3,blue,1);
  c.restore();
 }
}
function breeze(x,y,width,bend,alpha){
 if(alpha<=0)return;
 c.globalAlpha=alpha;c.beginPath();c.moveTo(x,y);
 c.bezierCurveTo(x+width*.32,y-bend,x+width*.64,y+bend*.58,x+width,y-bend*.6);c.stroke();
}
function duct(s){
 const {ends,trip}=s.vent;
 c.save();c.lineCap='round';c.lineWidth=2.2;c.strokeStyle='#f1f9fa';
 for(const q of ends){
  const side=q===ends[0]?-1:1,enter=trip?.from===q,age=s.t-(trip?.start??0);
  const gust=s.waves.find(w=>w.metal&&w.x===q.x);
  c.save();c.translate(q.x,q.y);c.scale(side,1);
  for(let j=-1;j<=1;j++){
   const u=(s.t+j*18)*.039,breath=.5+.5*Math.sin(u);
   if(enter&&age<13){
    const f=age/13;
    breeze(5+29*(1-f)**2,j*11*(1-f),22*(1-f)+4,7*(1-f),.9*(1-f*f));
   }else if(gust){
    const f=Math.min(1,(s.t-gust.born)/32),spread=1-(1-f)**3;
    breeze(14+25*spread,j*(5+22*spread),22-5*f,10*Math.sin(u+f*3),.94*(1-f*f));
   }else if(!trip){
    breeze(27+5*breath,j*11+2*Math.sin(u),17+7*breath,5+2*breath,.23+.46*breath);
   }
  }
  c.restore();
 }
 if(trip){
  const dir=Math.sign(trip.to.x-trip.from.x),f=(s.t-trip.start)/trip.duration;
  const x=trip.from.x+(trip.to.x-trip.from.x)*f;
  c.save();c.translate(x,trip.from.y);c.scale(dir,1);
  for(let j=-1;j<=1;j++){
   const len=Math.min(36+9*Math.cos(j*2+s.t*.23),Math.max(0,Math.abs(x-trip.from.x)-12));
   if(len>2)breeze(-len-11,j*6,len,3*Math.sin(s.t*.26+j),.86);
  }
  c.globalAlpha=1;path([[-10,-10],[12,0],[-10,10],[-5,0]],ink);path([[-7,-7],[8,0],[-7,7],[-3,0]],blue);c.restore();
 }
 c.restore();
}
function soundFronts(s){
 c.save();c.beginPath();c.rect(14,12,932,572);c.clip();
 for(const wave of s.waves){
  const {x,y,r}=wave;
  c.globalAlpha=Math.min(1,.35+(reach-r)/95);
  if(wave.metal){
   // Broken acoustic fronts, not a full ring around the player.
   if(r>35)for(const g of s.guards){
    const a=Math.atan2(g.y-y,g.x-x);c.beginPath();c.arc(x,y,r,a-.18,a+.18);
    c.strokeStyle='#ffd28ea8';c.lineWidth=2;c.stroke();
   }
   continue;
  }
  oval(x,y,r,r,'#0a3046a0',6);oval(x,y,r,r,'#adfaff',2.6);
  if(r>15)oval(x,y,r-15,r-15,'#89f5f997',1.7);
  oval(x,y,14+3*Math.sin(r/13),11,blue,3);
  for(let i=0;i<7&&r<160;i++){
   let a=i*2.399;oval(x+Math.cos(a)*r*.27,y+Math.sin(a)*r*.2-30*Math.sin(r*Math.PI/160),2.4,4,blue)
  }
 }
 c.restore();
}
function listening(g,t){
 if(g.mode!=='listen'&&!(t-g.ping<30))return;
 let x=g.x,y=g.y-42;
 if(g.elite&&g.mode==='listen')x+=34;
 if(g.mode!=='listen')x+=34;
 oval(x,y,14,14,ink);oval(x,y,14,14,blue,1.7);
 c.strokeStyle=blue;c.lineWidth=2.2;
 for(let i=0;i<3;i++){c.beginPath();c.arc(x-7,y,4+i*4,-.79,.79);c.stroke()}
 if(t-g.ping<30)oval(g.x,g.y,18+(t-g.ping)*.63,16+(t-g.ping)*.63,blue,2)
}
function pawn(p,hero,t,bag,suit,parked){let color=parked?'#92a0ab':hero?(suit?'#c7a3ff':blue):'#ff7853',stride=Math.sin(p.walk*.19)*4;c.save();c.translate(p.x,p.y);oval(2,3,17,9,'#08121e69');if(hero&&!parked)oval(0,0,18,17,suit?color:blue,2);c.rotate(p.a);for(let k of [-1,1])rect(-6+stride*k,k*6-3,11,7,ink,3);c.rotate(-p.a);c.translate(0,-10);c.rotate(p.a);rect(-10,-15,18,30,ink,7);rect(-9,-13,15,26,color,5);if(bag)rect(-13,-8,8,16,gold,2);c.rotate(-p.a);c.translate(0,-8);c.rotate(p.a);oval(0,0,12.6,12.6,ink);oval(0,-1,10,10,hero?'#f5fffd':color);rect(2,-8,8,15,ink,4);rect(4.7,-5,3.6,10,parked?'#8c9bab':hero?blue:'#fff0aa',2);if(!hero)rect(8,-9,5,18,'#cf472b',2);c.restore();
 if(!hero){let txt=p.mode==='pursue'?'»':p.mode==='fooled'?'FAKE':p.doubt>t&&p.mode!=='spot'?'?':p.pass?'✓':({repair:'⚡',track:'TRACK',spot:'!',inspect:'CHECK',search:'SEARCH',return:'BACK'}[p.mode]);if(txt){let w=txt.length*9+14;rect(p.x-w/2,p.y-(p.elite?64:55),w,19,ink,5);label(p.x,p.y-(p.elite?50:41),txt,p.mode==='spot'?'#ff8062':gold,13)}if(p.alert>0){rect(p.x-22,p.y-(p.elite?45:36),44,5,ink,2);rect(p.x-21,p.y-(p.elite?44:35),42*Math.min(1,p.alert),3,'#ff5f44',1)}}}
export function signature(s){
 const n=s.guards.filter(g=>g.followed>=34||g.diverted).length;
 const style=!s.serial&&!s.guards.some(g=>g.diverted)?'NO TRACE':n?`DIVERTED × ${n}`:'LOW PROFILE';
 const risk=s.guards.some(g=>g.escaped)?'SLIPPED AWAY':s.guards.some(g=>g.exposed)?'CLOSE CALL':'UNSEEN';
 return `${style}   /   ${risk}`;
}
// Keep only the current depot and the current backing-store size.
let layers;
function project(ctx){const x=canvas.width/960,y=canvas.height/1060;ctx.setTransform(x,0,0,1.72*y,0,16*y)}
function layer(paint){
 const image=document.createElement('canvas');image.width=canvas.width;image.height=canvas.height;
 c=image.getContext('2d');project(c);
 try{paint()}finally{c=screen}
 return image;
}
function prepare(s){
 if(layers?.level===s.level&&layers.width===canvas.width&&layers.height===canvas.height)return;
 layers=null;
 const ground=layer(()=>{deck(s);if(s.level>=3&&s.level<7)hotFloor()});
 const walls=layer(()=>{boxes.forEach(block=>{if(block!==shutter)wall(block)});if(s.vent)ductHardware(s.vent.ends)});
 layers={level:s.level,width:canvas.width,height:canvas.height,ground,walls};
}
function blit(image){c.resetTransform();c.drawImage(image,0,0);project(c)}
function zone(s){
 const {off,progress,restored}=s.power;
 const load=progress/repairTime;
 if(off){
  rect(circuitEdge,12,945-circuitEdge,571,'#05152c94');
  rect(circuitEdge,12,2,571,'#80bcf680');
 }
 for(const x of [465,712,913])for(const y of [33,565]){
  rect(x-22,y-6,44,12,'#0d1c29',3);
  rect(x-18,y-3,36,6,off?'#405468':'#dcfff4',2);
  if(off&&load>0)rect(x-18,y-3,36*load,6,'#ffb54d',2);
  if(s.t-restored<40)rect(x-20,y+5,40,2,mint);
 }
}
function switchboard(s){
 const {x,y,off,progress,restored}=s.power;
 const color=off?'#ffad54':'#93fff2';
 rect(x-25,y-8,10,16,ink,2);rect(x-16,y-20,32,40,ink,4);
 rect(x-13,y-17,26,34,off?'#492c24':'#1a4850',2);
 c.save();c.translate(x,y);c.lineJoin='round';
 path([[-1,-14],[-10,2],[-2,2],[-5,14],[10,-3],[2,-3],[6,-14]],color);
 if(off)path([[-12,12],[12,-12]],'#ff7853',3);
 oval(0,0,23,25,color,2);
 if(off){
  rect(-29,-45,58,12,ink,3);rect(-26,-42,52,6,'#354755',1);
  if(progress)rect(-26,-42,52*progress/repairTime,6,color,1);
  if(progress>repairTime*.73)path([[-6,-53],[0,-63],[6,-53]],color);
 }else if(s.t-restored<40)oval(0,0,26+(s.t-restored)*.35,28+(s.t-restored)*.35,mint,1.8);
 c.restore();
}
// The rails stay visible while open. Both switches share the door's colour.
function drawGate(s){
 const d=s.door,[x,y,w,h]=shutter,hot=d.pending?'#ffcc58':d.closed?'#ff835e':'#7ff4c6';
 for(const q of d.pads){
   const dir=Math.sign(300-q.y);
   path([[q.x,q.y],[q.x,q.y+dir*27],[x+6,q.y+dir*27],[x+6,300]],ink,6);
   path([[q.x,q.y],[q.x,q.y+dir*27],[x+6,q.y+dir*27],[x+6,300]],hot,2);
   oval(q.x,q.y,21,21,ink);oval(q.x,q.y,18,18,hot,3);oval(q.x,q.y,14,14,'#193b42');
   for(let k of [-1,1]){const u=q.x+k*7,dx=(d.closed||d.pending?1:-1)*k*5;path([[u-dx/2,q.y-7],[u+dx/2,q.y],[u-dx/2,q.y+7]],hot,3)}
 }
 if(d.closed){
  rect(x,y-8,w,h+8,'#102432');rect(x+2,y-6,w-4,h-3,'#784337');
  for(let k=0;k<10;k++)rect(x+3+k*13,y-5,10,h-6,'#b35a42',1);
  for(let v of [y-8,y+h-10])rect(x,v,w,4,hot);
  rect(478,y-8,4,h+6,ink);rect(464,279,32,28,ink,4);
  path([[474,292],[474,286],[486,286],[486,292]],hot,3);rect(471,291,18,11,hot,2);
 }else{
  for(let v of [y,y+h])for(let i=0;i<8;i++)rect(x+5+i*16,v-1,9,2,hot);
  if(d.pending)for(let k=0;k<9;k++)path([[x+4+k*14,y+33],[x+13+k*14,y+7]],'#ffcc5880',4);
 }
 for(const u of [x,x+w]){rect(u-6,y-10,12,h+10,ink,2);rect(u-3,y-7,6,h+3,hot,1)}
}
import {checkRange} from './warehouse.mjs';
// The command crest stays upright even as its wearer turns.
function crest(g){
 c.save();c.translate(g.x,g.y-17);
 for(const side of [-1,1]){
  c.save();c.scale(side,1);
  path([[10,-7],[26,-13],[22,4],[12,8]],ink);
  path([[13,-5],[23,-9],[20,1],[14,4]],'#fff3c7');c.restore();
 }
 path([[-16,-17],[0,-25],[16,-17],[16,0],[0,10],[-16,0]],ink);
 path([[-13,-15],[0,-22],[13,-15],[13,-1],[0,7],[-13,-1]],'#ffe1a0');
 for(const y of [-16,-7])path([[-10,y+5],[0,y],[10,y+5]],'#482832',4);
 c.rotate(g.a);path([[17,-6],[25,0],[17,6]],'#ffffff');c.restore();
}
const amber='#ffbd62';
function rail(d){
 const {x,y}=d.pad,ry=d.y;
 path([[x,y],[283,ry],[d.end,ry]],'#172b38',10);
 c.save();c.setLineDash([9,9]);path([[x,y],[283,ry],[d.end,ry]],d.active?amber:'#9d9785',2);c.restore();
 for(let i=300;i<d.end;i+=85)path([[i-4,ry-6],[i+4,ry],[i-4,ry+6]],amber,2);
 rect(d.end-5,ry-13,10,26,ink,2);
 oval(x,y,32,32,ink);oval(x,y,27,27,d.active?'#554837':'#935625');oval(x,y,26,26,amber,2);
 oval(x-4,y-9,6,6,amber);rect(x-13,y-1,18,12,amber,3);
 path([[x+9,y-7],[x+18,y],[x+9,y+7]],'#fff3d5',3);
}
function mannequin(s){
 const {x,y,active}=s.decoy,q=s.camera?.last;
 if(active){
   c.save();c.translate(x,y);
   const hit=s.camera?.live&&q?.target==='dummy';
   rect(-16,-3,32,9,ink,3);rect(-12,-1,24,4,amber,2);rect(-3,-16,6,16,ink);
   rect(-15,-27,30,17,ink,4);rect(-12,-25,24,13,hit?'#ff614d':amber,3);
   oval(0,-34,11,11,ink);oval(0,-34,8,8,amber);rect(-5,-36,10,4,ink,2);
   path([[-6,-23],[5,-14]],ink,3);path([[2,-23],[9,-17]],ink,3);c.restore();
 }
 for(const g of s.guards){
   if(g.mode==='pursue'){
     c.save();c.setLineDash([7,6]);c.lineDashOffset=-s.t%13;
     path([[g.x,g.y],[g.goal.x,g.goal.y]],amber,2.6);c.restore();
     oval(g.x,g.y,22,22,amber,2);
   }else if(g.mode==='fooled'){
     c.beginPath();c.arc(g.x,g.y,23,-Math.PI/2,Math.PI*2*g.pause/120-Math.PI/2);
     c.strokeStyle='#ffda90';c.lineWidth=3;c.stroke();
   }
 }
 if(!q||s.t-q.t>100)return;
 const unit=s.guards.find(g=>g.home===s.camera.unit);if(!unit||unit.mode!=='inspect')return;
 c.save();c.globalAlpha=Math.min(1,(100-s.t+q.t)/45);
 const col=q.target==='dummy'?amber:'#ff8367';
 c.setLineDash([5,7]);c.lineDashOffset=-s.t%12;
 path([[unit.x,unit.y],[q.x,q.y]],col,2);c.setLineDash([]);oval(unit.x,unit.y,23,23,col,2);
 c.restore();
}
import {beamState} from './warehouse.mjs';
function lasers(s){
 for(const b of s.beams){
  const {x,y,end,hit}=b,state=beamState(s,b),lit=state==='on',warn=state==='warn',off=state==='off';
  const color=lit?'#ff5363':warn?'#ffcb60':off?'#70808d':'#71fad9';
  c.save();
  if(lit){path([[x,y],[x,end]],'#611929',7);path([[x,y],[x,end]],color,4);path([[x,y],[x,end]],'#ffe6d8',1.5)}
  else if(!off){c.setLineDash(warn?[8,6]:[2,11]);path([[x,y],[x,end]],color,warn?2.6:1.6);c.setLineDash([])}
  for(const [p,k] of [[y,1],[end,-1]]){
   rect(x-14,p-7,28,14,ink,4);rect(x-8,p-3,16,6,color,2);
   if(warn){const f=(320-(s.t+b.phase)%320)/56;const a=p+k*(10+20*f);path([[x-7,a],[x,a+6*k],[x+7,a]],color,3)}
   if(off)path([[x-9,p+7],[x+9,p-7]],'#f7a566',2);
  }
  if(hit&&s.t-hit.t<105){
   c.globalAlpha=Math.min(1,(105-s.t+hit.t)/40);
   const g=s.guards.find(h=>h.home===hit.unit),col=hit.target==='dummy'?amber:'#ff8075';
   oval(x,hit.y,21,21,col,3);label(x,hit.y-26,'!',col,21);
   if(g?.mode==='inspect'&&g.goal?.x===x&&g.goal.y===hit.y){c.setLineDash([5,6]);path([[g.x,g.y],[x,hit.y]],col,2)}
  }
  c.restore();
 }
}
function sweep(s){
 const v=s.camera;if(s.power?.off)return;
 const fan=[[v.x,v.y]],rgb=v.live?'255,67,65':'71,224,255';
 for(let i=-85;i<=85;i++){
   const a=v.a+v.arc*i/85,d=sight(v,a,v.range);
   fan.push([v.x+d*Math.cos(a),v.y+d*Math.sin(a)]);
 }
 path(fan,`rgba(${rgb},.31)`);path([...fan,fan[0]],`rgba(${rgb},.94)`,2);
 const d=sight(v,v.a,v.range);
 c.save();c.setLineDash([6,6]);path([fan[0],[v.x+d*Math.cos(v.a),v.y+d*Math.sin(v.a)]],`rgba(${rgb},.9)`,2);c.restore();
}
function cameraHead(s){
 // Keep a brief alarm legible after a grazing detection; the beam itself stays live.
 const v=s.camera,off=s.power?.off,red=v.last&&s.t-v.last.t<75,led=off?'#758493':red?'#ff5542':'#59eaff';
 const q=v.last;
 if(q&&s.t-q.t<150){
  c.save();c.globalAlpha=Math.min(1,(150-s.t+q.t)/40);c.translate(q.x,q.y);
  oval(0,0,26,26,'#ff8160',2);
  for(let i=0;i<4;i++){path([[0,20],[0,32]],'#ffe7c0',3);c.rotate(Math.PI/2)}c.restore();
 }
 // Project the beam axis first so the metalwork keeps its proportions on screen.
 c.save();c.translate(v.x,v.y);
 const {a:sx,d:sy}=c.getTransform(),angle=off?Math.PI/2:Math.atan2(sy*Math.sin(v.a),sx*Math.cos(v.a));
 const scale=Math.max(sx,Math.min(1.24*sx, .78*canvas.width/canvas.clientWidth));
 c.scale(scale/sx,scale/sy);
 // Fixed wall shoe, fork and bearing.
 rect(-17,-43,34,17,ink,4);rect(-15,-41,30,11,'#8499a4',2);rect(-14,-41,28,3,'#c3cfd2',1);
 for(const x of [-11,11])oval(x,-35,1.8,1.8,'#253842');
 rect(-7,-38,14,40,ink,3);rect(-5,-36,10,35,'#647884',2);rect(-4,-35,4,30,'#b4c4cb',1);
 oval(0,2,15,15,ink);oval(0,2,13,13,'#80939b');oval(0,2,10,10,'#324450');
 c.rotate(angle);
 rect(-17,-10,52,25,'#08182580',6);
 rect(-19,-13,42,26,'#142535',5);rect(-17,-11,37,22,'#8096a2',3);
 path([[-17,-7],[-11,-11],[20,-11],[20,7],[-12,7],[-17,3]],'#c2cfd4');
 path([[-16,3],[-11,7],[19,7],[18,10],[-12,10]],'#657b87');
 // Rubber barrel, retaining rings and recessed blue glass.
 rect(17,-11,14,22,'#101a24',3);rect(21,-10,3,20,'#455864',1);
 oval(30,0,7.5,11.5,'#09141d');oval(30,0,6,9.6,'#516375');oval(30,0,5,8.5,'#030b18');
 oval(30,0,3.8,6.5,'#123965');oval(31,1,2.6,4.7,'#071933');oval(29,-3,1.5,2.4,'#a5ddfa');
 // Folded sun hood, with a dark underside and a bright rolled lip.
 path([[-13,-8],[-8,-14],[33,-14],[28,-6],[18,-3],[-11,-3]],'#465b68');
 path([[-13,-8],[-8,-14],[33,-14],[27,-8],[17,-5],[-10,-5]],'#f6faf9');
 path([[-10,-5],[17,-5],[15,4],[-10,4]],'#dfe8e9');
 path([[-9,-12],[29,-12]],'#fff',1.5);
 for(const x of [-7,-4,-1])rect(x,-2,1.6,5,'#657988',.6);
 rect(4,-4,11,9,'#132832',3);rect(5.5,-2.5,8,6,off?'#384751':led,2);
 if(!off)rect(6.5,-2,5,1.5,red?'#ffb59b':'#dbffff',1);
 c.restore();
}
function inspection(g,t,radius=checkRange(g,t)){
 const edge=[];
 for(let i=-48;i<=48;i++){
   const a=g.a+g.arc*i/48,d=sight(g,a,radius);
   edge.push([g.x+d*Math.cos(a),g.y+d*Math.sin(a)]);
 }
 path([[g.x,g.y],...edge],g.doubt>t?'#ff3b3080':'#f948364a');
 path(edge,'#ff9574',2);
}
function wardrobe(m){
 for(const {x,y} of m.stands){
  rect(x-30,y-32,60,64,'#201935',9);rect(x-27,y-29,54,58,'#644790',7);
  path([[x-21,y-10],[x-10,y-19],[x,y-12],[x+10,y-19],[x+21,y-10],[x+16,y-2],[x+12,y-4],[x+12,y+6],[x-12,y+6],[x-12,y-4],[x-16,y-2]],'#e3ccff');
  path([[x-6,y-16],[x,y-6],[x+6,y-16]],'#553b76',3);sign(x,y+18,'SUIT','#ffffff',13);
 }
}
function badge(s){
 const {left,duration}=s.mask,{x,y}=s.p;if(!left)return;
 const col=left<=180?'#ffb64d':'#d7baff';
 c.beginPath();c.arc(x,y,23,-Math.PI/2,Math.PI*2*left/duration-Math.PI/2);c.strokeStyle=col;c.lineWidth=3;c.stroke();
 const cy=y<70?y+38:y-47;
 rect(x-32,cy-10,64,20,ink,5);sign(x,cy,`◆ ${Math.ceil(left/60)}s`,col,14);
}
function heistCard(q){
 rect(6,4,948,590,'#03101cbd',12);rect(132,86,696,430,'#071623',18);
 rect(148,101,664,399,'#102735',12);rect(390,100,180,4,gold,2);
 label(480,148,'FALSE TRAIL',blue,23);label(480,213,'HEIST COMPLETE',gold,49);
 label(480,264,`${q.completed} / 20 Missions Completed`,mint,26);
 rect(194,286,572,2,'#47616d');label(480,318,'CLEARED MISSIONS  /  THIS SESSION','#b3cbd5',16);
 for(const [x,k,n] of [[240,'ALARMS',q.alarms],[360,'VENTS',q.vents],[480,'LINKS',q.links],[600,'CUTS',q.cuts],[720,'DECOYS',q.decoys]]){
   label(x,375,String(n),'#fff1cd',31);label(x,405,k,'#c3dce3',16);
 }
 label(480,468,'R  /  CLICK TO REPLAY FINAL',blue,17);
}
function consolePad(s){
 const {x,y}=s.terminal,live=s.bot.left,lit=live?blue:'#98eee7';
 rect(x-25,y-24,50,48,ink,7);rect(x-21,y-20,42,34,'#47616d',4);
 rect(x-18,y-17,36,25,ink,3);path([[x-10,y-12],[x-4,y-5],[x-10,y+2]],lit,3);rect(x,y,10,3,lit);
 for(let i=-2;i<=2;i++)rect(x+6*i-2,y+10,4,4,'#cde6df',1);
 if(!live)sign(x,y-37,s.bot.lock?'↺':'LINK',lit,15);
}
function machine(s){
 const u=s.bot,on=u.left>0,accent=on?blue:'#ffc171';
 c.save();c.translate(u.x,u.y);oval(1,4,22,17,'#0b172399');
 if(on)oval(0,0,25,24,blue,2.5);
 c.rotate(u.a);
 for(const k of [-16,10]){rect(-18,k,36,8,ink,3);for(let i=-14;i<17;i+=6)rect(i,k+1,3,6,'#617784',1)}
 rect(-16,-11,33,23,ink,4);rect(-14,-9,27,19,'#b4c6cc',3);rect(-8,-7,21,15,'#42545e',3);
 rect(9,-7,7,15,ink,2);rect(11,-5,4,11,accent,2);path([[-4,-5],[3,0],[-4,5]],accent,3);c.restore();
 if(on){const x=Math.min(898,Math.max(62,u.x)),y=u.y<77?u.y+41:u.y-42;
   const col=u.left<181?'#ffc06b':blue;rect(x-42,y-16,84,31,ink,5);
   rect(x-37,y+7,74,4,'#445364',2);rect(x-37,y+7,74*u.left/u.duration,4,col,2);
   label(x,y+2,`BOT ${Math.ceil(u.left/60)}s`,col,14);
 }else if(!u.used)sign(u.x,u.y-36,'BOT',accent,14);
}
export function draw(s){prepare(s);c.resetTransform();c.clearRect(0,0,canvas.width,canvas.height);blit(layers.ground);if(s.power)zone(s);if(s.decoy)rail(s.decoy);c.save();c.beginPath();c.rect(15,11,930,572);c.clip();if(s.camera)sweep(s);for(let g of s.guards){if(g.mode==='pursue'||g.mode==='fooled'){
 c.save();c.globalAlpha=.27;cone(g);c.restore();inspection(g,s.t,32);
}else{cone(g,s.bot);if(s.mask?.left&&!g.elite)inspection(g,s.t)}}c.restore();
 for(const [x,y,w,h] of mats)if(w>50){
   // Only the exposed strip of the mat is visible between raised walls.
   const cx=x+w/2;let lo=y,hi=y+h;
   for(const [l,t,width,height] of boxes)if(cx>l&&cx<l+width){
     if(t-13>y)hi=Math.min(hi,t-13);
     else lo=Math.max(lo,t+height);
   }
   sign(cx,(lo+hi)/2,'DRY','#bdffda',hi-lo<24?12:w>=70?18:15);
 }
 if(s.level===5)sign(484,56,'EXIT',mint,17);
 else {sign(47,s.level===2?216:229,'EXIT',mint,17);if(s.level===6)sign(913,229,'EXIT',mint,17)}

 for(let item of s.targets.length?s.targets:s.bag?[]:[s.item]){let {x,y}=item;
 if(item.taken){oval(x,y,19,19,'#102431');oval(x,y,19,19,mint,2);path([[x-9,y],[x-2,y+7],[x+11,y-8]],mint,3);continue}oval(x,y,29+3*Math.sin(s.t*.075),28,'#ffce5866',2);rect(x-9,y-21,18,12,gold,3);rect(x-6,y-18,12,8,ink);rect(x-19,y-15,38,31,ink,5);rect(x-16,y-13,32,25,gold,3);rect(x-16,y-3,32,4,'#bc7429');rect(x-4,y-6,8,9,'#fff6c7',1);sign(x,s.level===19?y-45:s.level===8&&item.id==='A'?y-41:y+41,item.id?'CASE '+item.id:'CASE','#ffdb72',16)}
 for(let f of s.prints){c.save();c.globalAlpha=Math.min(1,(1021-s.t+f.t)/180);c.translate(f.x,f.y);c.rotate(f.a);c.translate(0,f.id%2?4:-4);let col=s.guards.some(g=>g.mode==='track'&&g.last===f.id)?gold:blue;rect(-7,-4,14,8,'#062938',4);rect(-6,-3,4,6,col,1);rect(0,-3.5,7,7,col,3);c.restore()}
 if(s.level>=3)clouds(s);
 blit(layers.walls);if(s.bot)consolePad(s);if(s.vent)duct(s);if(s.beams)lasers(s);if(s.camera)cameraHead(s);if(s.decoy)mannequin(s);if(s.mask)wardrobe(s.mask);if(s.door)drawGate(s);if(s.power)switchboard(s);if(s.level>=7)soundFronts(s);for(let g of s.guards){if(g.mode==='search')oval(g.x,g.y,23+s.t%50*.55,19+s.t%50*.44,'#ffd87a77',2);pawn(g,false,s.t);if(g.elite)crest(g);if(s.level>=7)listening(g,s.t)}if(!s.vent?.trip){pawn(s.p,true,s.t,s.bag||s.targets.some(t=>t.taken),s.mask?.left,s.bot?.left);if(s.mask)badge(s);}if(s.bot)machine(s);
 if(s.turnover&&s.t-s.turnover<185&&!s.result){
   const g=s.guards[1],hot='#ffc075';
   if(g.mode==='inspect'&&g.goal?.x===679){
     c.save();c.setLineDash([7,6]);path([[g.x,g.y],[679,185]],hot,3);c.restore();oval(679,185,16,16,hot,2);
   }
   oval(g.x,g.y,26,25,hot,2);oval(480,300,77,34,s.door.closed?'#ff8b68':hot,3);
   sign(480,365,s.door.pending?'HOLD':s.door.closed?'LOCKED':'OPEN',hot,16);
 }
 if(s.summary){heistCard(s.summary);return}
 if(s.result){rect(6,4,948,590,'#06111c9c',12);let win=s.result==='clear';rect(288,223,384,154,ink,13);label(480,277,win?(s.targets.length?'CASES SECURED':'CASE SECURED'):'CAUGHT',win?mint:'#ff8566',34);label(480,314,win?signature(s):'SIGNAL LOST', '#fbf2d9',16);label(480,350,win&&s.level<20?'ENTER / CLICK  ·  NEXT DEPOT':'R  ·  CLICK TO RETRY',blue,15)}
}
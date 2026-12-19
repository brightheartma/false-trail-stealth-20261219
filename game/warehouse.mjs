const depot={boxes:[[128,165,92,100],[128,335,92,100],[285,178,108,244],[565,142,101,106],[565,352,101,106],[745,16,199,187],[745,397,199,187],[34,32,152,54],[34,514,152,54],[320,16,80,58],[320,526,80,58]],
 pools:[[428,254,84,92],[177,281,58,38]],mats:[[418,93,104,52],[418,455,104,52],[84,273,48,54]]};
const fading={boxes:[[16,16,110,219],[16,365,110,219],[205,145,65,118],[205,337,65,118],[345,125,102,146],[345,329,102,146],[572,159,108,106],[572,335,108,106],[833,16,111,204],[833,380,111,204],[460,16,95,40],[615,505,141,79],[270,540,115,44]],
 pools:[[463,252,94,96],[277,258,61,84],[648,107,55,39],[502,450,88,76]],mats:[[546,80,70,53],[400,490,80,53],[147,271,42,58]]};
const fork={boxes:[[32,25,145,98],[32,477,145,98],[145,170,108,92],[145,338,108,92],[329,16,111,193],[329,391,111,193],[610,16,94,193],[610,391,94,193],[459,416,136,168],[790,16,154,169],[790,415,154,169],[633,251,69,98]],
 pools:[[255,228,68,49],[740,272,43,56],[160,120,54,44],[160,436,54,44]],mats:[[258,348,60,46],[640,358,60,46],[640,196,60,46]]};
const crossing={boxes:[[32,20,164,114],[32,466,164,114],[208,170,98,86],[208,344,98,86],[325,16,138,142],[325,411,139,173],[474,407,160,177],[612,16,91,142],[595,252,92,52],[753,16,191,203],[753,417,191,167]],pools:[[345,281,88,87],[145,266,55,68]],mats:[[204,272,56,56],[369,187,58,52],[593,171,68,68]]};
const mainGrate=[328,209,303,182];export let grate=mainGrate;
let mist=[];
export function sight(p,a,d){
 let limit=ray(p,a,d),x=Math.cos(a),y=Math.sin(a);
 for(const f of mist){let u=f.x-p.x,v=f.y-p.y,t=u*x+v*y,h=u*y-v*x,k=f.r*f.r-h*h;
  if(k>0&&t+Math.sqrt(k)>0)limit=Math.min(limit,Math.max(0,t-Math.sqrt(k)))}return limit
}
function evaporate(s){
 for(const f of s.prints)if(!f.hot&&inside(f,grate)&&s.t-f.t>=5){f.hot=true;mist.push({x:f.x,y:f.y,born:s.t,r:0})}
 s.prints=s.prints.filter(f=>!f.hot);
 while(mist.length&&s.t-mist[0].born>=610)mist.shift();
 for(let f of mist)f.r=41*Math.min(1,(s.t-f.born+1)/9,(610-s.t+f.born)/85);
}
export let {boxes,pools,mats}=depot;
const split={boxes:[[24,16,179,118],[24,410,158,174],[225,165,94,104],[231,369,113,92],[350,440,68,144],[574,440,96,144],[370,111,83,139],[593,110,67,140],[719,16,203,92],[781,167,93,101],[820,418,124,166]],
 pools:[[425,449,60,63],[319,281,66,85],[678,349,63,60]],mats:[[193,278,60,55],[638,270,56,49],[676,414,68,53],[244,83,64,54]]};
const junction={boxes:[[20,16,166,183],[20,394,166,190],[252,16,155,142],[246,223,100,73],[245,392,97,94],[371,466,64,118],[581,435,97,149],[678,324,71,102],[606,16,119,117],[632,213,85,52],[822,16,122,185],[822,396,122,188]],
 pools:[[444,465,58,58],[276,315,64,57]],mats:[[459,173,79,59],[562,324,59,50],[728,152,54,50]]};
const choiceCase={x:494,y:261};
export const shutter=[415,279,130,42];
const lockHall={boxes:[[16,16,168,154],[16,430,168,154],[152,238,47,124],[272,279,143,42],[545,279,143,42],[317,16,93,107],[317,477,93,107],[554,16,105,90],[554,494,105,90],[844,16,100,202],[844,382,100,202]],pools:[[585,131,84,64],[585,405,84,64]],mats:[[525,133,52,61],[525,406,52,61]]};
const infiltration={boxes:[[16,16,164,169],[156,170,39,101],[246,16,123,40],
 [463,112,145,57],[632,161,33,103],[401,167,34,82],[790,16,154,180],[16,418,179,166],[795,420,149,164],
 [278,396,297,52],[672,416,126,36],[427,351,82,51]],pools:[],mats:[]};
const remoteHall={boxes:[[16,16,154,181],[159,191,33,86],[790,16,154,195],[271,146,418,44],
 [16,394,170,190],[774,394,170,190],[186,461,588,123],[272,339,105,54],[583,339,105,54]],pools:[],mats:[]};
function drone(s,x,y,stride){
 const u=s.bot,ox=u.x,oy=u.y;
 if(!u.left){
   if(!u.used){if(u.x>=544||u.x<=416)u.dir*=-1;u.a=u.dir>0?0:Math.PI;move(u,u.a,.72)}
   return;
 }
 if(x||y){u.a=Math.atan2(y,x);move(u,u.a,stride??2.5);if(ox!==u.x||oy!==u.y)crossBeam(s,ox,oy,u,'bot')}
 if(!--u.left)s.events.push([s.t,u.x,'release']);
}
const diversionHall={
 boxes:[[16,16,140,164],[16,433,145,151],[354,16,233,67],
 [364,166,232,153],[690,203,46,112],[849,16,95,178],
 [278,477,156,107],[508,477,141,107],[849,465,95,119]],pools:[],mats:[]
};
const ductHall={
 boxes:[[16,16,144,174],[16,411,144,173],[302,16,111,105],[477,16,126,103],
 [663,16,82,113],[365,232,230,136],[707,237,36,126],[338,483,112,101],[537,474,133,110],
 [848,16,96,180],[848,472,96,112]],pools:[],mats:[]
};
const lightHall={
 boxes:[[16,16,145,174],[16,415,145,169],[236,16,68,193],[244,474,145,110],
 [412,16,101,187],[601,16,110,187],[415,324,99,38],[599,324,113,38],
 [427,471,94,113],[606,471,96,113],[850,16,94,202],[850,477,94,107]],pools:[],mats:[]
};
const railHall={
 boxes:[[16,16,150,177],[16,411,150,173],[247,16,72,209],[255,472,147,112],
 [477,16,126,103],[407,156,56,83],[617,156,56,83],
 [420,318,65,42],[595,318,65,42],[485,474,106,110],[685,470,61,114],
 [848,16,96,183],[848,476,96,108]],pools:[],mats:[]
};
const watchHall={
 boxes:[[16,16,148,176],[16,414,148,170],[236,16,75,190],[231,388,89,196],
 [477,16,126,103],[399,159,71,109],[610,159,71,109],
 [436,399,203,185],[686,383,63,201],[848,16,96,182],[848,468,96,116]],
 pools:[],mats:[]
};
const identityHall={
 boxes:[[16,16,122,164],[16,443,130,141],[264,174,96,163],[270,462,112,122],
 [425,16,42,133],[578,16,44,133],[461,458,124,126],[653,198,83,139],
 [640,467,100,117],[849,16,95,180],[849,503,95,81]],
 pools:[[142,103,99,87],[669,102,83,75]],mats:[[158,212,73,50],[746,215,53,64]]
};
const checkpoint={
 boxes:[[16,16,150,175],[16,409,150,175],[253,16,142,183],[253,401,142,183],
 [454,402,136,182],[641,16,95,169],[641,415,95,169],[848,16,96,176],[848,501,96,83]],
 pools:[[308,213,116,77],[580,311,109,81]],mats:[[436,216,54,70],[703,312,55,78]]
};
const tenHall={
 boxes:[[16,16,168,154],[16,430,168,154],[152,238,47,124],
 [272,279,143,42],[545,279,143,42],[327,16,83,114],[294,458,115,126],
 [546,16,130,118],[555,449,112,135],[844,16,100,202],[844,382,100,202]],
 pools:[[253,134,70,59],[570,182,98,73],[460,397,88,78]],
 mats:[[334,145,54,50],[682,181,48,76],[563,390,50,51]]
};
const vaultHall={boxes:[[16,16,149,148],[793,16,151,159],[409,16,142,43],
 [206,196,91,50],[415,197,130,82],[415,321,130,172],[760,208,55,39],
 [16,465,160,119],[806,449,138,135],[623,475,162,22],[191,355,95,44],[745,353,81,42]],pools:[],mats:[]};
const vaultShut={...vaultHall,boxes:[...vaultHall.boxes,shutter]};
const tenSealed={...tenHall,boxes:[...tenHall.boxes,shutter]};
const sealed={...lockHall,boxes:lockHall.boxes.concat([shutter])};
const relay={boxes:[[16,16,184,142],[16,442,184,142],[169,235,156,130],[294,16,95,84],[294,500,95,84],[402,213,116,174],[555,16,116,117],[555,467,116,117],[611,225,68,150],[758,238,16,124],[835,213,109,174]],
 pools:[[482,67,63,72],[482,461,63,72],[799,48,68,66],[799,486,68,66]],mats:[[418,77,55,52],[418,471,55,52],[715,167,62,47],[715,386,62,47]]};
const echoHall={boxes:[[22,16,158,78],[22,506,158,78],[151,189,88,222],[316,16,103,63],[316,521,103,63],[327,204,78,192],[483,223,96,154],[589,16,108,133],[589,451,108,133],[842,16,102,197],[842,387,102,197]],
 pools:[[491,53,83,75],[491,472,83,75]],mats:[[414,75,53,50],[414,475,53,50]]};
export const reach=385;
function ripple(s,inWater){
 const p=s.p;
 if(inWater&&!s.inWater){s.waves.push({x:p.x,y:p.y,born:s.t,r:0,heard:new Set()});s.events.push([s.t,'splash',null,p.x,p.y])}
 s.inWater=inWater;
 for(const w of s.waves)w.r=Math.min(reach,(w.metal?12:6.8)*(s.t-w.born));
 s.waves=s.waves.filter(w=>s.t-w.born<=Math.ceil(reach/(w.metal?12:6.8)));
}
function listen(s,g,seen){
 let source;
 for(const w of s.waves){if(w.heard.has(g)||dist(g,w)>w.r)continue;
  w.heard.add(g);if((g.heardAt??-1)<w.born)source=w;
 }
 if(seen||!source||g.mode==='spot'||(g.mode==='inspect'&&!source.metal)||g.alert>0)return null;
 g.heardAt=source.born;g.ping=s.t;return source;
}
export const north={x:484,y:53};
export const loot={x:887,y:300},exit={x:56,y:300};
export const dist=(p,q)=>Math.hypot(p.x-q.x,p.y-q.y),angle=(p,q)=>Math.atan2(q.y-p.y,q.x-p.x),wrap=a=>Math.atan2(Math.sin(a),Math.cos(a));
const inside=(p,[x,y,w,h],r=0)=>p.x>=x-r&&p.x<=x+w+r&&p.y>=y-r&&p.y<=y+h+r;
export function ray(p,a,max,r=0){let dx=Math.cos(a)||1e-9,dy=Math.sin(a)||1e-9;
 for(let [x,y,w,h] of boxes){let l=(x-r-p.x)/dx,t=(y-r-p.y)/dy,u=(x+w+r-p.x)/dx,v=(y+h+r-p.y)/dy;let near=Math.max(Math.min(l,u),Math.min(t,v),0);if(near<=Math.min(Math.max(l,u),Math.max(t,v)))max=Math.min(max,near)}return max}
export function visible(g,p){if(p.inDuct)return false;let a=angle(g,p),d=dist(g,p);return d<g.range&&Math.abs(wrap(a-g.a))<g.arc&&sight(g,a,d)>=d}
function guard(x,y,end,range,arc,a){return {x,y,a,end,home:x,low:y,dir:1,range,arc,mode:'patrol',alert:0,walk:0,last:0}}
export function fresh(level=1){select(level);mist=[];return {level,...(level===20?{
 finale:true,door:{closed:false,pending:false,pressed:false,pads:[{x:375,y:234},{x:598,y:234}]},
 terminal:{x:106,y:408},bot:{x:480,y:542,a:0,dir:1,walk:0,left:0,duration:720,lock:false},
 vent:{ends:[{x:325,y:444},{x:636,y:444}],trip:null,locked:false},
 beams:[{x:712,y:516,end:567},{x:571,y:271,end:330}],
 decoy:{pad:{x:232,y:300},x:283,y:300,end:736,active:false,inside:false},
 mask:{left:0,duration:540,inside:false,stands:[{x:205,y:119},{x:864,y:205}]},
 camera:{x:480,y:61,a:Math.PI/2,arc:.255,range:237,live:false,last:null},
 power:{x:293,y:117,off:false,progress:0,inside:false}
 }:level===19?{
 terminal:{x:109,y:249},bot:{x:480,y:517,a:0,dir:1,walk:0,left:0,duration:720,lock:false},
 beams:[{x:747,y:465,end:566},{x:229,y:463,end:560}],
 mask:{left:0,duration:540,inside:false,stands:[{x:215,y:303},{x:861,y:373}]},
 camera:{x:541,y:170,a:Math.PI/2,arc:.255,range:275,live:false,last:null},
 power:{x:313,y:363,off:false,progress:0,inside:false}
 }:level===18?{terminal:{x:109,y:249},bot:{x:480,y:86,a:0,dir:1,walk:0,left:0,duration:720,lock:false},beams:[{x:251,y:39,end:141},{x:709,y:39,end:141}]}:level===17?{
 vent:{ends:[{x:318,y:222},{x:642,y:222}],trip:null,locked:false},
 decoy:{pad:{x:237,y:367},x:283,y:402,end:774,active:false,inside:false},
 beams:[{x:410,y:319,end:477},{x:574,y:319,end:477},{x:500,y:83,end:166,phase:30}]
 }:level===16?{
 vent:{ends:[{x:318,y:300},{x:642,y:300}],trip:null,locked:false},
 camera:{x:540,y:123,a:Math.PI/2,arc:.255,range:432,live:false,last:null},
 mask:{left:0,duration:540,inside:false,stands:[{x:188,y:300},{x:885,y:404}]}
 }:level===15?{
 beams:[{x:469,y:203,end:324,phase:0},{x:645,y:203,end:324,phase:290},{x:469,y:362,end:471},{x:645,y:362,end:471}],
 decoy:{pad:{x:237,y:367},x:283,y:402,end:774,active:false,inside:false},
 mask:{left:0,duration:540,inside:false,stands:[{x:192,y:275},{x:886,y:410}]},
 power:{x:332,y:336,off:false,progress:0,inside:false}
 }:level===14?{
 decoy:{pad:{x:237,y:367},x:283,y:402,end:774,active:false,inside:false},
 camera:{x:540,y:123,a:Math.PI/2,arc:.255,range:432,live:false,last:null},
 mask:{left:0,duration:540,inside:false,stands:[{x:193,y:275},{x:886,y:410}]}
 }:level===13?{
 camera:{x:540,y:123,a:Math.PI/2,arc:.255,range:432,live:false,last:null},
 mask:{left:0,duration:540,inside:false,stands:[{x:192,y:300},{x:886,y:410}]}
 }:level===12?{mask:{left:0,duration:540,inside:false,stands:[{x:198,y:375},{x:884,y:425}]}}:level===11?{mask:{left:0,duration:540,inside:false,stands:[{x:207,y:222},{x:886,y:425}]}}:level>=9?{door:{closed:false,pending:false,pressed:false,pads:[{x:384,y:233},{x:384,y:367}]}}:{}),...(level===8||level===10||level===13?{power:{x:level===13?341:level===10?492:541,y:level===13?357:level===10?183:300,off:false,progress:0,inside:false}}:{}),waves:[],exits:level===6?[exit,{x:904,y:300}]:[],item:level===6?choiceCase:loot,targets:level===8?[{x:887,y:154,id:"A"},{x:887,y:446,id:"B"}]:level===5?[{x:102,y:242,id:"A"},{x:881,y:338,id:"B"}]:[],steam:mist,p:{x:level===6?519:level===5?487:56,y:level===5||level===6?548:300,a:0,walk:0,wet:false},t:0,prints:[],serial:0,guards:level===20?[guard(365,84,338,208,.8,Math.PI/2),{...guard(688,147,418,193,.8,-Math.PI/2),y:398,dir:-1}]:level===19?[guard(365,162,199,247,.89,Math.PI/2),{...guard(707,124,371,227,.87,Math.PI/2),elite:true}]:level===18?[guard(406,220,419,205,.82,Math.PI/2),{...guard(554,220,419,205,.82,-Math.PI/2),y:405,dir:-1}]:level===17?[guard(320,310,462,167,.77,Math.PI/2),guard(802,122,455,223,.76,Math.PI)]:level===16?[guard(255,109,478,167,.76,Math.PI/2),guard(802,119,474,220,.77,Math.PI)]:level===15?[guard(365,78,200,293,.86,Math.PI/2),guard(802,122,475,294,.86,Math.PI)]:level===14?[guard(365,85,206,293,.85,Math.PI/2),guard(802,119,474,285,.86,Math.PI)]:level===13?[guard(365,68,182,288,.78,Math.PI/2),guard(802,111,487,272,.84,Math.PI)]:level===12?[{...guard(524,65,146,411,.99,Math.PI/2),elite:true},guard(802,171,420,340,.98,Math.PI)]:level===11?[guard(524,65,141,395,.99,Math.PI/2),guard(802,127,474,315,.91,Math.PI)]:level===10?[{...guard(802,109,491,181,.76,Math.PI),y:155},guard(464,119,481,198,.76,Math.PI/2)]:level===9?[guard(772,96,504,154,.72,Math.PI/2),guard(464,119,481,198,.76,Math.PI/2)]:level===8?[guard(802,138,462,281,1.12,Math.PI),guard(365,139,461,204,.78,Math.PI/2)]:level===7?[guard(802,235,365,261,1.12,Math.PI),guard(284,108,492,196,.78,Math.PI/2)]:level===6?[guard(802,149,408,360,1.12,Math.PI),guard(218,164,456,236,.82,Math.PI/2)]:level===5?[guard(758,163,483,195,.77,Math.PI/2),guard(524,100,155,300,.99,Math.PI/2)]:level===4?[
 // Stagger only the opening patrol phase. Keep the original return anchors.
 {...guard(802,270,373,362,1.12,Math.PI),y:305.1},
 {...guard(524,50,108,227,.99,Math.PI/2),rest:17}
 ]:level===3?[guard(746,117,483,170,.75,Math.PI/2),guard(524,65,134,385,.99,Math.PI/2)]:level===2?[guard(802,118,482,350,.95,Math.PI),guard(306,90,507,252,.82,Math.PI/2)]:[guard(802,266,334,355,1.12,Math.PI),guard(252,115,485,226,.77,Math.PI/2)],events:[],result:'',bag:false}}
function move(p,a,d){let x=p.x,y=p.y;p.x+=d*Math.cos(a);if(p.x<26||p.x>934||boxes.some(b=>inside(p,b,10)))p.x=x;p.y+=d*Math.sin(a);if(p.y<26||p.y>574||boxes.some(b=>inside(p,b,10)))p.y=y;p.walk+=Math.hypot(p.x-x,p.y-y)}
// The east circuit is shared by its fixtures; only the west patrol owns the panel.
export const repairTime=260, circuitEdge=399;
function lighting(s){
 for(const g of s.guards){g.litRange??=g.range;g.range=s.power.off&&g.x>=circuitEdge?Math.min(94,g.litRange):g.litRange}
}
function breaker(s){
 const box=s.power,near=dist(s.p,box)<19;
 if(near&&!box.inside&&!box.off){
   box.off=true;box.progress=0;box.since=s.t;s.events.push([s.t,box.x,'cut']);
 }
 box.inside=near;lighting(s);
}
function service(s,g,set){
 const box=s.power;
 if(g.mode!=='repair'){set('repair');aim(g,box);g.sentry=false;g.scan=0}
 if(dist(g,box)>25||!clear(g,box)){advance(g,1.85);return}
 turn(g,angle(g,box));
 if(++box.progress<repairTime)return;
 box.off=false;box.restored=s.t;lighting(s);s.events.push([s.t,box.x,'power']);
 set('return');aim(g,{x:g.home,y:g.low});
}
function gate(s,flip=false){
 const d=s.door;
 const hit=flip||!d.pressed&&d.pads.some(q=>dist(s.p,q)<20);
 if(!d.pads.some(q=>dist(s.p,q)<29))d.pressed=false;
 if(hit){
   d.pressed=true;
   if(d.pending){d.pending=false;s.events.push([s.t,480,'cancel']);return}
   d.pending=!d.closed;
 }
 if(!hit&&!d.pending)return;
 // A closing request stays queued until the whole doorway is clear.
 if(d.pending&&[s.p,...s.guards,...(s.finale?[s.bot,...(s.decoy.active?[s.decoy]:[])]:[])].some(q=>inside(q,shutter,19)))return;
 d.closed=!d.closed;d.pending=false;d.changed=s.t;
 select(s.level,d.closed);s.events.push([s.t,480,d.closed?'shut':'open']);
 for(const g of s.guards){
   if(g.mode==='patrol'){g.path=[];g.goal=null;continue}
   if(!g.goal||g.mode==='search')continue;
   if(d.closed&&inside(g.goal,shutter,10)){
     g.mode='search';g.timer=180;g.base=g.a;g.path=[];continue;
   }
   aim(g,g.goal);
 }
}
function crossPatrol(s,g){
 if(g.rest>0){g.rest--;return}
 if(!g.path?.length){
   aim(g,{x:g.home,y:g.dir>0?g.end:g.low});
   if(g.path.length>1)s.events.push([s.t,g.home,'detour',g.path[0].x,g.path[0].y]);
 }
 if(advance(g,1.05)){g.dir*=-1;g.rest=36}
}
export function beamState(s,b){
 if(s.power?.off)return 'off';
 if(b.phase===undefined)return 'on';
 const t=(s.t+b.phase)%320;
 return t<135?'on':t<264?'gap':'warn';
}
// Test the swept centre line, including each substep of a pointer drag.
function crossBeam(s,ox,oy,p,target){
 for(const b of s.beams){
   const key=target+'Contact',was=b[key];
   const lit=beamState(s,b)==='on';
   b[key]=lit&&p.x===b.x&&p.y>=b.y&&p.y<=b.end;
   if(!lit||was)continue;
   const k=ox===b.x?0:(b.x-ox)/(p.x-ox);
   if(k<0||k>1)continue;
   const y=oy+(p.y-oy)*k;
   if(y<b.y||y>b.end)continue;
   const q={x:b.x,y,t:s.t,target};
   s.events.push([s.t,b.x,'alarm',b.x,y,target]);
   const g=s.guards.filter(h=>!busy(h)&&h.mode!=='spot'&&!h.alert&&dist(h,q)<450)
    .sort((a,c)=>dist(a,q)-dist(c,q))[0];
   b.hit=q;
   if(!g)continue;
   if(target==='bot')g.auditUntil=s.t+s.bot.left+670;
   q.unit=g.home;g.mode='inspect';g.sentry=false;g.scan=0;aim(g,q);
   s.events.push([s.t,g.home,'dispatch',target,q.x,q.y]);
 }
}
function enterVent(s,ox,oy){
 const {vent:v,p}=s;
 if(v.locked){if(v.ends.every(q=>dist(p,q)>36))v.locked=false;return}
 if(p.x===ox&&p.y===oy)return;
 const index=v.ends.findIndex(q=>dist(p,q)<23);
 if(index<0)return;
 const from=v.ends[index],to=v.ends[1-index];
 p.inDuct=true;v.trip={from,to,start:s.t,duration:64};v.locked=true;
 s.events.push([s.t,from.x,'duct',to.x]);
}
function slide(s){
 const v=s.vent,{from,to,start,duration}=v.trip,p=s.p;
 const f=Math.min(1,(s.t-start)/duration);
 p.x=from.x+(to.x-from.x)*f;p.y=to.y;p.a=to.x>from.x?0:Math.PI;
 if(f===1){
   v.trip=null;p.inDuct=false;
   s.waves.push({...to,born:s.t,r:0,metal:true,heard:new Set()});
   s.events.push([s.t,to.x,'clang',to.y]);
 }
 ripple(s,false);
}
function traverse(s,x,y,length,drag){
 const p=s.p,prev=p.walk,bx=p.x,by=p.y;
 if(x||y){
   p.a=Math.atan2(y,x);
   if(!drag)move(p,p.a,length);
   else {
     const ox=p.x,oy=p.y;
     move(p,p.a,length);
     // Use the remaining component along an open face, never cut a corner.
     if(p.x===ox&&p.y!==oy)move(p,Math.sign(y)*Math.PI/2,Math.max(0,Math.min(length,Math.abs(y))-Math.abs(p.y-oy)));
     else if(p.y===oy&&p.x!==ox)move(p,x<0?Math.PI:0,Math.max(0,Math.min(length,Math.abs(x))-Math.abs(p.x-ox)));
   }
 }
 if(s.vent)enterVent(s,bx,by);
 if(s.mask){
   const m=s.mask,near=m.stands.some(q=>dist(q,p)<27);
   if(near&&!m.inside){m.left=m.duration;s.events.push([s.t,0,'suit'])}
   m.inside=near;
 }
 if(s.decoy){
   const d=s.decoy,near=dist(d.pad,p)<25;
   if(near&&!d.inside&&!d.active){d.active=true;d.trip=s.t;d.x=283;s.events.push([s.t,d.pad.x,'launch'])}
   d.inside=near;
 }
 if(s.door&&!s.finale)gate(s);
 if(s.power)breaker(s);
 if(s.beams)crossBeam(s,bx,by,p,'player');
 const inWater=pools.some(([x,y,w,h])=>{let u=(p.x-x)*2/w-1,v=(p.y-y)*2/h-1,a=Math.atan2(v,u);return Math.hypot(u,v)<=1+.07*Math.sin(5*a)+.04*Math.cos(9*a)});if(s.level>=7)ripple(s,inWater);if(inWater)p.wet=true;if(mats.some(b=>inside(p,b)))p.wet=false;
 if(p.wet&&Math.floor(prev/17)!==Math.floor(p.walk/17))s.prints.push({x:p.x,y:p.y,a:p.a,id:++s.serial,t:s.t});
 if(s.level>=3&&s.level<7)evaporate(s);
 while(s.prints.length&&s.prints[0].t<s.t-1020)s.prints.shift();
 if(s.targets.length){
  for(const item of s.targets)if(!item.taken&&dist(p,item)<25){item.taken=true;s.events.push([s.t,'loot',item.id,item.x]);s.bag=s.targets.every(t=>t.taken)}

 }else if(!s.bag&&dist(p,s.item)<25){s.bag=true;s.events.push([s.t,'loot']);
   if(s.finale){
     s.turnover=s.t;gate(s,true);
     const g=s.guards[1];g.low=227;g.end=362;
     if(!g.alert&&g.mode!=='spot'){
       g.mode='inspect';g.sentry=false;g.scan=0;g.auditUntil=0;
       aim(g,{x:679,y:185});s.events.push([s.t,g.home,'redeploy',679,185]);
     }
   }
 }
 }
// Report only the latest visible sample, never a reference to the player.
function busy(g){return g.mode==='pursue'||g.mode==='fooled'}
function chase(s,g,set,close){
 const d=s.decoy;
 if(close&&busy(g)){g.pass=false;return false}
 if(g.mode==='fooled'){
   g.alert=Math.max(0,g.alert-.011);if(--g.pause>0)return true;
   set('return');aim(g,{x:g.home,y:g.low});return false;
 }
 const eyes=d.active&&g.knownTrip!==(d.trip??0)&&visible(g,d);
 if(eyes&&!close&&g.alert<.5&&g.mode!=='spot'){
   if(g.mode!=='pursue'){g.focus=s.t;g.from={x:g.x,y:g.y};g.sentry=false;g.pass=false;set('pursue')}
   g.lock=s.t;aim(g,d);
   if(dist(g,d)<46){
     set('fooled');g.knownTrip=d.trip??0;g.pause=120;g.path=[];turn(g,angle(g,d));return true;
   }
 }
 if(g.mode!=='pursue')return false;
 g.alert=Math.max(0,g.alert-.011);
 if(dist(g,g.from)>34)g.diverted=true;
 if(s.t-g.lock>65||s.t-g.focus>270||advance(g,2.32)){
   set('search');g.timer=95;g.base=g.a;g.path=[];
 }
 return true;
}
function report(s,q,target){
 const cam=s.camera;
 if(!q||s.power?.off){cam.live=false;return}
 if(!cam.live||cam.target!==target){
   s.events.push([s.t,cam.x,'alarm',q.x,q.y,...(target?[target]:[])]);
   if(target)cam.target=target;
   const responder=s.guards.filter(g=>dist(g,q)<410&&!busy(g)&&g.mode!=='spot'&&!g.alert&&!(target==='dummy'&&g.knownTrip===(s.decoy.trip??0)))
    .sort((a,b)=>dist(a,q)-dist(b,q))[0];
   cam.unit=responder?.home;
   if(target&&responder)s.events.push([s.t,responder.home,'dispatch',target,q.x,q.y]);
 }
 cam.live=true;cam.last={x:q.x,y:q.y,t:s.t,...(target?{target}:{})};
 const g=s.guards.find(g=>g.home===cam.unit);
 if(!g||busy(g)||g.mode==='spot'||g.alert||target==='dummy'&&g.knownTrip===(s.decoy.trip??0))return;
 if(g.mode!=='inspect')s.events.push([s.t,g.home,'inspect',q.x,q.y]);
 g.mode='inspect';g.sentry=false;g.scan=0;aim(g,q);
}
export function step(s,x,y,stride){
 if(s.result)return;select(s.level,s.door?.closed);mist=s.steam;s.t++;
 if(s.mask?.left&&!--s.mask.left)s.events.push([s.t,0,'expired']);
 if(s.finale)gate(s);
 const p=s.p,drag=stride!==undefined,parts=drag?Math.max(1,Math.ceil(stride)):1;
 if(s.decoy?.active){
   const d=s.decoy,ox=d.x;
   if(s.finale&&s.door.closed&&d.x<415&&d.x>=393){d.active=false;s.events.push([s.t,d.x,'dock'])}
   else d.x+=1.45;
   if(s.beams&&d.x!==ox)crossBeam(s,ox,d.y,d,'dummy');
   if(d.x>=d.end){d.active=false;d.x=d.end;s.events.push([s.t,d.x,'dock'])}
 }
 let sample=null;
 if(s.camera)s.camera.a=Math.PI/2+1.06*Math.sin(s.t*Math.PI/210);
 const glimpses=drag?new Map():null,tx=p.x+x,ty=p.y+y;
 const remote=!!s.bot?.left;
 if(s.bot)drone(s,x,y,stride);
 if(remote){ /* The pilot stays physically present and detectable. */ }
 else if(s.vent?.trip){
    slide(s);
   if(s.camera&&!s.vent.trip&&visible(s.camera,p))sample={x:p.x,y:p.y};
 }else for(let i=0;i<parts;i++){
   traverse(s,drag&&x?tx-p.x:x,drag&&y?ty-p.y:y,drag?stride/parts:2.5,drag);
   if(s.bot){
     const d=dist(p,s.terminal);
     if(d>40)s.bot.lock=false;
     if(!s.bot.lock&&d<27){
       Object.assign(s.bot,{left:s.bot.duration,lock:true,used:true});
       s.events.push([s.t,s.terminal.x,'link']);break;
     }
   }
   if(s.vent?.trip){sample=null;glimpses?.clear();break}
   if(s.camera&&!s.power?.off&&visible(s.camera,p))sample={x:p.x,y:p.y};
   if(i+1<parts)for(const g of s.guards){
     const d=dist(g,p);if(d<23&&ray(g,angle(g,p),d)>=d){s.result='caught';return}
     if(visible(g,p)&&(!s.mask||!glimpses.has(g)||d<dist(g,glimpses.get(g))))glimpses.set(g,{x:p.x,y:p.y});
   }
 }
 // A simultaneous real sighting always takes precedence over a mannequin.
 if(s.decoy&&s.camera){
   const dummy=s.decoy.active&&visible(s.camera,s.decoy);
   report(s,sample||(dummy?s.decoy:null),sample?'player':'dummy');
 }else if(s.camera)report(s,sample);
 for(let g of s.guards){
   const other=s.guards.find(h=>h!==g),before={x:g.x,y:g.y,walk:g.walk};
   react(s,g,glimpses?.get(g));
   // Only accepted movement counts. A turn, a blocked step or circling the
   // same point cannot accumulate a diversion.
   if(g.origin&&(g.mode==='listen'||g.mode==='search'&&g.timer===270)&&(!other||dist(g,other)>=36)&&dist(g,g.origin)>=34)g.diverted=true;
   if(g.mode!=='listen'&&g.origin)delete g.origin;

   if(g.alert>0)g.exposed=true;
   if(g.exposed&&g.alert===0)g.escaped=true;
   if(!other||dist(g,other)>=36){if(g.mode==='track')g.followed=(g.followed||0)+dist(g,before);continue;}
   Object.assign(g,before);
   if(g.mode==='track'&&dist(g,g.goal)<65){
     g.mode='search';g.timer=235;g.base=g.a;g.scan=0;
     s.events.push([s.t,g.home,'search',Math.round(g.x),Math.round(g.y)]);
   }else if(g.mode!=='search'){
     // Keep the known destination, but step around a nearby body.
     const a=angle(g,other);
     for(let sign of [1,-1]){move(g,a+sign*1.64,1.42);if(dist(g,other)>=36&&dist(g,before)>.5)break;Object.assign(g,before)}
     if(g.goal&&g.mode!=='patrol')aim(g,g.goal);
   }
 }
 if(s.power)lighting(s);
 if(!s.result&&s.bag&&(s.level===6?s.exits.some(e=>dist(p,e)<26):dist(p,s.level===5?north:exit)<26)&&s.guards.every(g=>!visible(g,p)))s.result='clear';
}
const clear=(p,q)=>ray(p,angle(p,q),dist(p,q),10)>=dist(p,q);
let corners,links,active;
function select(level,closed=false){const key=level>=9&&closed?-level:level;if(active===key)return;active=key;
 grate=level===6?[348,234,211,231]:level===5?[393,260,243,179]:level===4?[435,158,157,138]:mainGrate;
 const map=level===20?(closed?vaultShut:vaultHall):level===19?infiltration:level===18?remoteHall:level===17?diversionHall:level===16?ductHall:level===15?lightHall:level===14?railHall:level===13?watchHall:level===12?identityHall:level===11?checkpoint:level===10?(closed?tenSealed:tenHall):level===9?(closed?sealed:lockHall):level===8?relay:level===7?echoHall:level===6?junction:level===5?split:level===4?crossing:level===3?fork:level===2?fading:depot;({boxes,pools,mats}=map);
 corners=map.corners??=boxes.flatMap(([x,y,w,h])=>[x-12,x+w+12].flatMap(x=>[y-12,y+h+12].map(y=>({x,y})))).filter(p=>p.x>=26&&p.x<=934&&p.y>=26&&p.y<=574&&!boxes.some(b=>inside(p,b,10)));
 links=map.links??=corners.map(p=>corners.filter(q=>q!==p&&clear(p,q)));
}
function route(p,q){if(clear(p,q))return [q];
 let open=[{p,d:0,path:[]}],seen=new Set();while(open.length){open.sort((a,b)=>b.d-a.d);let n=open.pop();if(seen.has(n.p))continue;seen.add(n.p);if(n.p===q)return n.path;
 let opts=n.p===p?corners.filter(c=>clear(p,c)):links[corners.indexOf(n.p)];if(clear(n.p,q))opts=[...opts,q];for(let c of opts)if(!seen.has(c))open.push({p:c,d:n.d+dist(n.p,c),path:[...n.path,c]})}return [q]}
function turn(g,a){g.a+=Math.max(-.071,Math.min(.071,wrap(a-g.a)))}
function aim(g,q){g.goal={x:q.x,y:q.y};g.path=route(g,g.goal)}
function advance(g,v,face=true){let q=g.path[0];if(!q)return true;let a=angle(g,q);if(face)turn(g,a);if(!face||Math.abs(wrap(g.a-a))<1.1)move(g,a,Math.min(v,dist(g,q)));if(dist(g,q)<.4)g.path.shift();return !g.path.length}
export function checkRange(g,t){return g.doubt>t?145:98}
function react(s,g,glimpse){let p=s.p,d=dist(g,p),seen=!s.vent?.trip&&visible(g,p);const set=m=>{if(g.mode!==m){g.mode=m;s.events.push([s.t,g.home,m,Math.round(g.x),Math.round(g.y)])}};
 if(!s.vent?.trip&&d<23&&ray(g,angle(g,p),d)>=d){s.result='caught';return}
 if(!seen&&glimpse){p=glimpse;d=dist(g,p);seen=true}
 // Hearing is local: only the guard reached by a ripple checks badges more closely.
 if(s.decoy&&chase(s,g,set,seen&&d<32))return;
 const masked=!g.elite&&s.mask?.left>0;
 const heard=s.level>=7?listen(s,g,seen&&!masked):null;
 if(heard&&s.mask){g.doubt=s.t+180;s.events.push([s.t,g.home,'doubt'])}
 if(masked){
   const radius=checkRange(g,s.t);
   if(glimpse&&dist(g,glimpse)<d){p=glimpse;d=dist(g,p)}
   if(seen&&d>=radius){
     if(!g.pass)s.events.push([s.t,g.home,'pass',Math.round(d)]);
     g.pass=true;seen=false;
   }else g.pass=false;
 }else if(s.mask)g.pass=false;
 if(heard&&!seen){g.origin={x:g.x,y:g.y};set('listen');aim(g,heard);g.sentry=false;g.scan=0;s.events.push([s.t,g.home,'ping',heard.x,heard.y,heard.born])}
 if(seen){g.alert+=masked?.023:d>260?.014:d>125?.029:.048;turn(g,angle(g,p));set('spot');aim(g,p);if(g.alert>=1)s.result='caught';if(g.alert>.72)advance(g,1.9);return}
 g.alert=Math.max(0,g.alert-.011);
 if(g.mode==='spot'){if(g.home===524&&g.y<160){set('search');g.timer=95;g.base=Math.PI/2;g.sentry=true}else if(g.home===802&&g.x>730){set('search');g.timer=95;g.base=g.a;g.sentry=true}else set('inspect')}
 if(s.power?.off&&g.home===(s.level===10?464:365)&&['patrol','return','repair'].includes(g.mode)){
   service(s,g,set);return;
 }
 // Two bodies cannot both reach one point. Finish on the near side of
 // an occupied source and sweep outwards, without exchanging evidence.
 if(g.mode==='listen'&&dist(g,g.goal)<48&&clear(g,g.goal)){
   const peer=s.guards.find(h=>h!==g&&dist(h,g.goal)<36&&dist(h,g)<68&&clear(g,h));
   if(peer&&(dist(g,g.goal)<24||dist(g,peer)<39||peer.mode==='search')){
     set('search');g.path=[];g.base=angle(peer,g);g.timer=270;
     if(peer.mode==='search'&&peer.heardAt===g.heardAt&&dist(peer.goal,g.goal)<1)peer.base=angle(g,peer);
     return;
   }
 }
 let f=s.prints.find(f=>f.id>g.last&&!(s.door?.closed&&inside(f,shutter,10))&&visible(g,f)&&(g.mode!=='track'||dist(g,f)<46));
 if(f&&g.mode!=='track'&&g.mode!=='listen'){
   g.last=f.id;
   if(!s.guards.some(h=>h!==g&&visible(g,h)&&dist(h,f)<36&&dist(g,h)<72)){
     set('track');aim(g,f);g.bearing=f.a;g.scan=0;g.sentry=false
   }else if(g.mode!=='search'){set('search');g.timer=235;g.base=g.a}
 }
 if(s.door&&(g.home===464||s.finale)&&g.mode==='patrol'){crossPatrol(s,g);return}
 if(g.mode==='patrol'){let y=g.dir>0?g.end:g.low;if(Math.abs(y-g.y)<1){g.dir*=-1;g.rest=36}if(g.rest>0)g.rest--;else move(g,g.dir*Math.PI/2,g.home===802?(s.level>=2?1.17:.56):1.05);let dx=g.home+(g.home===802?(s.level>=2?15:28)*Math.sin(s.t/61):0)-g.x;if(dx)move(g,dx>0?0:Math.PI,Math.min(.75,Math.abs(dx)));turn(g,g.home===802?Math.PI+.12*Math.sin(s.t/62):g.home===524?Math.PI/2:g.dir*Math.PI/2);return}
 if(g.mode==='search'){turn(g,g.base+(g.sentry?.22:2.65)*Math.sin(g.timer*.023));if(g.auditUntil>s.t&&g.timer<60)g.timer=270;if(--g.timer<=0){set('return');aim(g,{x:g.home,y:g.low})}return}
 if(g.mode==='return'){let hold=g.home===802&&g.x>730||g.home===524&&g.y<160;if(hold)turn(g,g.home===524?Math.PI/2:Math.PI);if(advance(g,1.42,!hold)){set('patrol');g.dir=1}return}
 if(g.mode==='track'&&s.guards.some(h=>h!==g&&h.mode==='search'&&dist(h,g)<68&&dist(h,g.goal)<32&&visible(g,h))){set('search');g.timer=235;g.base=g.a;return}
 if(g.mode==='track'&&dist(g,g.goal)<1){turn(g,g.bearing+Math.min(Math.PI,Math.max(0,(g.scan||0)-9)*.076));let next=s.prints.find(h=>h.id>g.last&&!(s.door?.closed&&inside(h,shutter,10))&&dist(g,h)<36&&visible(g,h));if(next){g.last=next.id;g.bearing=next.a;aim(g,next);g.scan=0;return}if((g.scan=(g.scan||0)+1)<52)return;g.path=[]}
 else if(!advance(g,g.mode==='track'?2.12:1.85))return;
 else if(g.mode==='track')return;
 {
 g.scan=0;set('search');g.timer=270;g.base=g.a;
 }
}
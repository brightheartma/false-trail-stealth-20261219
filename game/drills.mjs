import {fresh,step,boxes,mats,pools,visible,beamState} from './warehouse.mjs';
// One isolated module realm per miniature set. Only initial props, cast and input cues differ.
import {lessons} from './topics.mjs';
export function stage(i){
 const [, ,level,,, ,length]=lessons[i],s=fresh(level),p=s.p;
 const place=(x,y)=>Object.assign(p,{x,y});
 const guard=(x,y,a=Math.PI/2,range=260,arc=.48)=>{
  const g={...freshGuard,x,y,home:x,low:y,end:y+100,a,range,arc,rest:10500};s.guards.push(g);return g;
 };
 const freshGuard=s.guards[0];s.guards=[];s.targets=[];s.item={x:895,y:300};
 // Restore the training floor on each loop, retaining the real door's navigation graph.
 if(i!==9)boxes.length=0;
 pools.length=mats.length=0;
 for(const k of ['power','mask','camera','decoy','door','beams','vent','bot','terminal'])delete s[k];
 let cues=[];
 const water=(x,y)=>pools.push([x-39,y-34,78,68]);
 const beam=(x,phase)=>({x,y:237,end:362,phase});
 switch(i){
 case 0:place(335,350);cues=[[51,462,350],[97,462,235],[132,585,300]];break;
 case 1:place(146,335);s.item={x:301,y:300};cues=[[68,301,300],[78],[185,56,300]];break;
 case 2:boxes.push([305,261,121,48]);place(338,345);guard(500,190);cues=[[40,490,345],[110,315,345]];break;
 case 3:place(370,356);guard(480,192,Math.PI/2,265,.74);boxes.push([391,259,178,57]);cues=[[90,591,356],[144,442,356]];break;
 case 4:place(290,330);water(362,330);Object.assign(guard(486,180,Math.PI/2,131,.43),{rest:105,end:332});cues=[[140,675,330],[207,699,410]];break;
 case 5:place(291,300);water(381,300);mats.push([453,261,88,78]);cues=[[165,675,300]];break;
 case 6:place(258,337);water(313,337);guard(480,172,Math.PI/2,270,.42);cues=[[160,644,337]];break;
 case 7:place(390,366);water(439,318);guard(668,266,-Math.PI/2);cues=[[27,439,318],[118,269,213]];break;
 case 8:place(464,384);s.power={x:465,y:306,off:false,progress:0,inside:false};guard(365,188,Math.PI,90);guard(669,186,Math.PI/2);cues=[[32,465,306],[117,541,394]];break;
 case 9:place(312,368);s.door={closed:false,pending:false,pressed:false,pads:[{x:384,y:233},{x:384,y:367}]};Object.assign(guard(464,172,Math.PI/2,198,.76),{rest:0,end:481});cues=[[30,384,367],[124,403,474]];break;
 case 10:case 11:if(i===11)boxes.push([315,249,106,54]);place(309,346);s.mask={left:0,duration:540,inside:false,stands:[{x:361,y:346}]};guard(500,187).elite=i===11;cues=i===10?[[142,659,346]]:[[52,510,346],[127,293,346]];break;
 case 12:place(468,324);s.camera={x:478,y:139,a:Math.PI/2,arc:.255,range:255,live:false,last:null};s.t=175;guard(684,228,0);cues=[[64,291,324],[121,291,207]];break;
 case 13:place(183,346);s.decoy={pad:{x:252,y:346},x:283,y:344,end:693,active:false,inside:false};guard(463,198,Math.PI/2,261,.57);cues=[[32,267,346],[84,204,423]];break;
 case 14:place(345,307);s.beams=[{...beam(471,177),end:416}];guard(659,216,0,115);cues=[[62,505,307],[123,579,401],[142],[236,351,369]];break;
 case 15:place(265,305);s.vent={ends:[{x:318,y:300},{x:642,y:300}],trip:null,locked:false};boxes.push([378,174,206,248]);guard(672,133,0,114);cues=[[25,319,300],[77],[140,742,394]];break;
 case 16:place(247,368);s.terminal={x:344,y:364};s.bot={x:451,y:232,a:0,dir:1,walk:0,left:0,duration:720,lock:false};s.beams=[beam(631)];guard(734,153,0);cues=[[30,345,364],[42],[132,685,281],[175,696,381]];break;
 }
 const start=s.t;let tick=0,peak=0;
 function advance(){
  const [,x,y]=cues.find(q=>tick<q[0])||[],a=s.bot?.left?s.bot:p;
  const move=x!==undefined&&Math.hypot(x-a.x,y-a.y)>1.26;
  step(s,move?x-a.x:0,move?y-a.y:0);tick++;
  peak=Math.max(peak,...s.guards.map(g=>g.alert));
 }
 function label(){
  const g=s.guards[0],alert=Math.min(100,Math.round((g?.alert||0)*100));
  return [tick<51?'D  /  →':tick<97?'W  /  ↑':tick<132?'DRAG  ↘':'RELEASE',s.result==='clear'?'EXTRACTED':s.bag?'CASE SECURED':'APPROACH',`EXPOSURE  ${alert}%`,visibleSafe(g,p)?'IN VIEW':'OUT OF SIGHT',g?.mode==='track'?'FOLLOWING':p.wet?'WET TRAIL':'DRY',p.wet?'WET':s.serial?'DRY · TRAIL ENDS':'DRY',s.steam.length?'STEAM SCREEN':'HOT GRATE',g?.heardAt?'HEARD':s.waves.length?'SPLASH':'QUIET',s.power?.off?'POWER OFF':s.power?.restored?'RESTORED':'ONLINE',s.door?.closed?'CLOSED · DETOUR':'OPEN',g?.pass?'PASS':s.mask?.left?'DISGUISED':'UNMASKED',alert?`EXPOSURE  ${alert}%`:peak?'HIDDEN':s.mask?.left?'DISGUISED':'UNMASKED',s.camera?.live?'ALARM':s.camera?.last?'INVESTIGATING':'SCANNING',g?.mode==='pursue'?'PURSUIT':g?.knownTrip?'DECOY FOUND':'DECOY',s.beams?.[0].hit?'ALARM':s.beams?beamState(s,s.beams[0]).toUpperCase():'',s.vent?.trip?'IN DUCT':s.vent?.locked||g?.heardAt?'EXIT CLANG':'ENTER',s.bot?.left?'ROBOT LINKED':'PILOT'][i];
 }
 return {s,advance,label,length,start,get peak(){return peak}};
}
function visibleSafe(g,p){return g&&visible(g,p)}
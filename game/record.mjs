export const chapters=['I · Watermarks','II · Grid Control','III · Counterfeit','IV · Inside Job'];
export const files=[
 ['First Imprint','A single gold case lies beyond the wet loading bays.'],
 ['Vanishing Tracks','Two patrols share a maze of drying lanes.'],
 ['Blind Steam','Steam rolls through a guarded freight hall.'],
 ['Crossfire','Overlapping patrols cover the central crossing.'],
 ['Split Shipment','Two cases wait at opposite ends of the depot.'],
 ['Forked Exit','One shipment, two extraction points.'],
 ['Sounding Board','A flooded floor carries sound across the warehouse.'],
 ['Blackout','The east wing runs on a local circuit.'],
 ['Steel Curtain','A motorized shutter divides the depot.'],
 ['Live Circuit','The gatehouse, power grid and flooded bays converge.'],
 ['Borrowed Uniform','A temporary identity comes with the uniform.'],
 ['Double Identity','A senior officer inspects the restricted zone.'],
 ['Watchtower','A rotating camera watches the central floor.'],
 ['Body Double','A mechanical double rides a fixed track.'],
 ['Tripwire','Live laser lines divide the cargo lanes.'],
 ['Cold Air','A steel ventilation line crosses the perimeter.'],
 ['Misdirection','A decoy rail runs beneath the air ducts.'],
 ['Machine Access','A remote unit patrols the upper gallery.'],
 ['Double Infiltration','Human and mechanical identities share a secure facility.'],
 ['The Last Heist','The final shipment awaits in a three-lane vault.']
];
// Measured successful V20 reference runs, 60 Hz. Allow observation and alternate routes.
const baseline=[1137,1215,893,960,879,556,1298,1541,992,898,1031,1372,1077,800,808,795,782,1400,1435,893];
export const par=baseline.map((n,i)=>Math.ceil((n*1.35+(i===19?720:0))/60));
export const exposure=s=>Math.min(1,Math.max(0,...s.guards.map(g=>g.alert)));
export function evaluate(level,ticks,peak,chase,clear){
 const seconds=ticks/60,efficiency=Math.max(0,Math.min(1,2-seconds/par[level-1]));
 // Only direct sightings can generate a chase. Investigation of a remote target is not pursuit of the player.
 const score=40*(1-peak)+30*(1-Math.min(1,chase/30))+(clear?20:0)+10*efficiency;
 const rank=!clear?'—':score>=93?'S':score>=80?'A':score>=63?'B':'C';
 return {rank,ticks,peak,chase,score};
}
export function createRun(){return {peak:0,chase:0,trail:[],stride:4}}
export function sample(run,s){
 const v=exposure(s);run.peak=Math.max(run.peak,v);
 if(s.guards.some(g=>g.mode==='spot'&&g.alert>.72))run.chase++;
 if(s.t%run.stride===0||s.result||s.t===0){
  const pos=a=>[a.x,a.y];run.trail.push([s.t,pos(s.p),...s.guards.map(pos),s.bot?pos(s.bot):null,!!s.bot?.left,!!s.vent?.trip,!!s.bag]);
  if(run.trail.length>10800){run.trail=run.trail.filter((_,i)=>!(i%2));run.stride*=2}
 }
}
export const time=t=>`${Math.floor(t/3600)}:${(Math.floor(t/60)%60).toString().padStart(2,'0')}.${Math.floor(t%60/6)}`;
export const pct=v=>Math.round(v*100)+'%';

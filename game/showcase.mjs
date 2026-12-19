import {fresh,step} from './warehouse.mjs';
import {draw} from './draw.mjs';
// Rehearse with ordinary movement vectors. No trip, alert or target state is injected.
const cues=[[70,232,300],[92,173,300],[145,173,435],[245],[362,636,444],[453,864,433],[506,887,300],[558,864,433],[705,325,444],[764,175,434],[817,175,300]];
export function advance(s){
 const [,x,y]=cues.find(c=>s.t<c[0]);
 step(s,x===undefined?0:x-s.p.x,y===undefined?0:y-s.p.y);
}
export function opening(){const s=fresh(20);while(s.t<64)advance(s);return s}
const smooth=x=>x*x*(3-2*x);
// In portrait, follow the diversion first, then the crossing. Ease back to the opening framing.
const shots=[[64,331],[112,364],[210,485],[274,574],[312,507],[378,679],[476,870],[550,862],[634,648],[724,413],[817,331]];
export function project(s,canvas){
 const i=shots.findIndex(([t])=>t>s.t),[a,x]=shots[i-1],[b,y]=shots[i];
 const focus=x+(y-x)*smooth((s.t-a)/(b-a));
 const w=canvas.clientWidth,h=canvas.clientHeight,dx=w-innerWidth,dy=h-innerHeight;
 const offset=Math.max(0,Math.min(dx,focus*w/960-innerWidth*.76));
 const crop=Math.min(1,Math.max(0,dx/innerWidth*1.65));
 canvas.style.setProperty('--frame',`translate3d(${-dx*.48*(1-crop)-offset*crop}px,${-dy*.56}px,0)`);
 draw(s);
}

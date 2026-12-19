import {draw} from './draw.mjs';
import {stage} from './drills.mjs';
import {lessons} from './topics.mjs';
// Each frame owns its simulation, navigation tables, projection and render cache.
const canvas=document.querySelector('canvas'),index=Number(location.hash.slice(1));
const [,,level,x,y,span,n]=lessons[index];
let drill=stage(index),tick=0,lastSize='';
window.paintLesson=fraction=>{
 const size=[innerWidth,innerHeight,devicePixelRatio].join('/'),goal=Math.min(n,Math.floor(n*fraction));
 if(tick===goal&&size===lastSize)return drill.label();
 if(tick>goal){drill=stage(index);tick=0}
 while(tick<goal){drill.advance();tick++}
 if(size!==lastSize){
  lastSize=size;
  const zoom=Math.min(innerWidth/span,innerHeight/(span*.55));
  const dpr=Math.min(devicePixelRatio,4608/(960*zoom)),width=Math.round(960*zoom*dpr),height=Math.round(530*zoom*dpr);
  canvas.width=width;canvas.height=height;
  Object.assign(canvas.style,{width:width/dpr+'px',height:height/dpr+'px',left:Math.round(innerWidth*dpr/2-x*width/960)/dpr+'px',top:Math.round(innerHeight*dpr/2-(16+y*1.72)*height/1060)/dpr+'px'});
 }
 draw(drill.s.result?{...drill.s,result:''}:drill.s);if(index===0)inputOverlay(drill.s.p,tick);return drill.label();
};
function inputOverlay(p,t){
 const c=canvas.getContext('2d'),k=canvas.width/960;
 c.save();c.setTransform(k,0,0,k,0,0);c.lineWidth=2;c.lineJoin='round';
 if(t<97){
  c.translate(p.x-42,8+p.y*.86-38);c.fillStyle='#081c26';c.strokeStyle='#62ffe2';
  c.beginPath();c.roundRect(-16,-16,32,32,6);c.fill();c.stroke();
  c.fillStyle='#fff';c.font='bold 20px system-ui';c.textAlign='center';c.fillText(t<51?'D':'W',0,7);
 }else{
  c.translate(p.x+27,8+p.y*.86+12);c.fillStyle=t<132?'#62ffe2':'white';c.strokeStyle='#071823';
  const pointer=new Path2D('M0 0 L4 26 L10 19 L17 30 L22 27 L15 16 L25 15 Z');c.fill(pointer);c.stroke(pointer);
 }
 c.restore();
}

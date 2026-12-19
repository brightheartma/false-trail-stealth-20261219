import {lessons} from './topics.mjs';
const $=id=>document.getElementById(id),book=$('manual'),topics=$('topics');
const groups=['Basics','Environment','Deception','Advanced'];
const groupOf=i=>Math.min(3,Math.floor(i/4)),pad=n=>String(n).padStart(2,'0');
const duration=6800;
let index=0,frame,raf,playing,reduced,previous=0,elapsed=0;
const choices=[];
for(const [i,[name]] of lessons.entries()){
 if(i%4===0&&i<16){const title=document.createElement('h4');title.textContent=groups[groupOf(i)];topics.append(title)}
 const option=document.createElement('button');option.innerHTML=`<span>${pad(i+1)}</span>${name}`;
 option.onclick=()=>select(i);topics.append(option);choices.push(option);
}
function paint(){
 if(!book.open||!frame?.contentWindow?.paintLesson)return;
 const text=frame.contentWindow.paintLesson(elapsed/duration);
 if($('signal').textContent!==text)$('signal').textContent=text;
 $('elapsed').value=elapsed/duration;
}
function loop(now){
 if(!book.open||!playing)return;
 if(!document.hidden&&previous)elapsed=(elapsed+Math.min(120,now-previous))%duration;
 previous=now;paint();raf=requestAnimationFrame(loop);
}
function play(active){
 cancelAnimationFrame(raf);playing=active;previous=0;
 $('toggle').textContent=playing?'Pause':'Play';
 if(active)raf=requestAnimationFrame(loop);
}
function select(i){
 index=(i+lessons.length)%lessons.length;
 const [name,description]=lessons[index];
 choices.forEach((option,j)=>option.setAttribute('aria-current',j===index));
 const selected=choices[index];
 topics.scrollTop=selected.offsetTop-topics.clientHeight/2+selected.offsetHeight/2;
 $('category').textContent=groups[groupOf(index)];$('count').textContent=`${pad(index+1)} / ${lessons.length}`;
 $('lessonTitle').textContent=name;$('description').textContent=description;
 play(false);elapsed=reduced?duration*.48:0;$('elapsed').value=elapsed/duration;$('signal').textContent='';
 const next=document.createElement('iframe');next.tabIndex=-1;next.title=name+' demonstration';
 next.onload=()=>{if(frame!==next||!book.open)return;paint();play(!reduced)};
 next.src='training.html#'+index;
 frame=next;$('screen').replaceChildren(next);
}
const resize=new ResizeObserver(()=>paint());
export function manual(lowMotion){
 reduced=lowMotion;book.showModal();resize.observe($('screen'));select(0);
}
$('prev').onclick=()=>select(index-1);$('forward').onclick=()=>select(index+1);
$('toggle').onclick=()=>play(!playing);
$('rewind').onclick=()=>{elapsed=0;paint();play(true)};
book.addEventListener('keydown',e=>{
 if(e.altKey||e.metaKey||e.ctrlKey)return;
 switch(e.key.toLowerCase()){
 case 'arrowup':case 'arrowleft':select(index-1);break;
 case 'arrowdown':case 'arrowright':select(index+1);break;
 case ' ':play(!playing);break;
 case 'r':$('rewind').click();break;
 default:return;
 }
 if(topics.contains(document.activeElement))choices[index].focus({preventScroll:true});
 e.preventDefault();e.stopPropagation();
});
book.onclose=()=>{if(book.open)return;play(false);resize.disconnect();$('screen').replaceChildren();frame=null};

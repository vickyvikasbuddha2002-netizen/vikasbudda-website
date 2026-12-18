;(()=>{
const fx=$('#fx'),snd=$('#sound')
function chord(list){if(muted||!audio)return
 for(const [a,b,len,at=0,vol=.035,shape='sine'] of list){
 let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime+at
 o.type=shape;o.frequency.setValueAtTime(a,t);o.frequency.exponentialRampToValueAtTime(b,t+len)
 g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.008);g.gain.exponentialRampToValueAtTime(.0001,t+len)
 o.connect(g);g.connect(audio.destination);o.start(t);o.stop(t+len+.01)
 }}
const hello=[[460,780,.13],[740,1040,.18,.105]],click=[[930,440,.07,0,.024]],motor=[[145,470,.35,0,.022,'triangle'],[460,190,.32,.21,.019,'triangle'],[165,68,.13,.46,.06]]
fx.onclick=snd.onclick=()=>{audio??=new AudioContext();audio.resume();muted=!muted;for(let b of [fx,snd])b.setAttribute('aria-pressed',!muted);fx.setAttribute('aria-label',muted?'Enable sound effects':'Mute sound effects');snd.textContent=muted?'Sound off':'Sound on';$('#waves').setAttribute('d',muted?'m16 10 5 5m0-5-5 5':'M16 8q4 4 0 8M19 5q7 7 0 14');chord(hello)}
const original=face
face=function(i){let m=muted;muted=true;original(i);muted=m
 chord(i===4||i===3?[[420,175,.55],[210,110,.5,.33]]:i===13?[[200,850,.22],[850,185,.29,.18]]:i===20||i===7?[[210,104,.25],[188,95,.27,.19]]:i===24?[[160,50,.26,0,.11],[800,280,.095,.17],[129,42,.26,.32,.12]]:[10,11,21,29].includes(i)?[[523,523,.25],[659,659,.26,.095],[784,784,.42,.18]]:i===0||i===6?hello:[[235+i*17,560+i*18,.13],[600+i*16,410+i*13,.12,.09]])}
document.addEventListener('click',e=>{let b=e.target.closest('button,summary');if(!b||b.closest('#play,#theater')||b===fx)return
chord(b.id==='react'?hello:b.id==='explode'||b.matches('.tile,.puck button,.vixArt button')?motor:b.id==='drink'?[[446,980,.12],[610,1160,.16,.1]]:click)},true)
let row=$('.gallery')
all('.shelf button').forEach((b,i)=>b.onclick=()=>{let w=row.querySelector('.tile:not([hidden])').offsetWidth+16;row.scrollLeft=i&&row.scrollLeft+row.clientWidth>=row.scrollWidth-2?0:!i&&row.scrollLeft<2?row.scrollWidth:row.scrollLeft+(i?1:-1)*w})
all('.filters button').forEach(b=>b.addEventListener('click',()=>row.scrollLeft=0))
const c=$('#diagram'),g=c.getContext('2d'),narr=new Audio(),seek=$('#seek'),run=$('#run')
let id=0,yaw=0,tilt=0,drag=null,sub=true,duration=0,previous=-1,raf=0,faces3=[],s,ct,st,cy,sy
const pi=Math.PI,cos=Math.cos,sin=Math.sin,steel='#96a5b4',light='#dae6ee',dark='#495967',orange='#ff6728',blue='#60dae6',red='#ff4141'
function project([x,y,z]){let d=z*cy+x*sy;return [(x*cy-z*sy)*s,(d*st-y*ct)*s,d*ct+y*st]}
function path(pts,fill,stroke,w=1){g.beginPath();for(let a of pts)g.lineTo(a[0],a[1]);if(fill){g.closePath();g.fillStyle=fill;g.fill()}if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke()}}
function poly(pts,col,shade=1,edge='#12182088'){
 let v=pts.map(project),d=v.reduce((a,b)=>a+b[2],0)/v.length
 if(shade!==1){let h=parseInt(col.slice(1),16);col='rgb('+[16,8,0].map(n=>Math.round(((h>>n)&255)*shade)).join(',')+')'}
 faces3.push([d,v,col,edge])}
function block(x,y,z,w,h,l,color){
 let p=[0,1,2,3,4,5,6,7].map(k=>[x+(k&1?w:-w)/2,y+(k&2?h:-h)/2,z+(k&4?l:-l)/2])
 ;[[0,1,3,2],[4,5,7,6],[0,2,6,4],[1,3,7,5],[0,4,5,1],[2,6,7,3]].forEach((f,j)=>poly(f.map(k=>p[k]),color,[.67,.82,.58,.7,.44,1][j]))
}
function disc(x,y,z,r,h,color,N=32,rot=0,tooth=false){
 let ring=Array.from({length:N},(_,j)=>{let a=j*pi*2/N+rot,b=r+(tooth?([0,1,1,0][j%4]-.5)*.23:0);return [x+b*cos(a),y,z+b*sin(a)]})
 let top=ring.map(([a,b,d])=>[a,b+h,d])
 for(let j=0;j<N;j++){let k=(j+1)%N;poly([ring[j],ring[k],top[k],top[j]],color,.61+.17*cos(j*2*pi/N),tooth?'#17191c55':null)}
 poly(top,color,1,'#ffffff65')
}
function line(pts,col,w=3){path(pts.map(project),null,col,w)}
function ring(x,y,z,r,col,w){line(Array.from({length:81},(_,i)=>[x+r*cos(i*pi/40),y,z+r*sin(i*pi/40)]),col,w)}
function flush(){faces3.sort((a,b)=>a[0]-b[0]);for(let [,v,col,e] of faces3)path(v,col,e,1.25);faces3=[]}
function draw(){
 let time=+seek.value,lines=tracks[id][2],i=0,t=time
 while(i<3&&t>=lines[i][2]){t-=lines[i][2];i++}
 let p=Math.min(1,t/lines[i][2]),ease=v=>.5-.5*cos(pi*Math.max(0,Math.min(1,v))),u=ease(p*1.7),q=i+u
 if(i!==previous){$('#sceneNo').textContent='STEP 0'+(i+1)+' / 04';$('#measure').textContent=lines[i][0];$('#captions').textContent=lines[i][1];previous=i}
 $('#time').textContent=fmt(time)+' / '+fmt(duration)
 let ratio=c.clientWidth/(c.clientHeight||1),W=1200,H=Math.round(W/Math.max(.5,ratio))
 if(c.height!==H)c.height=H
 g.setTransform(1,0,0,1,W/2,H/2);g.clearRect(-W/2,-H/2,W,H)
 let a=yaw+[.54,-.43,.31,.36,.21,-.45][id]+(still?0:.095*sin(time*.36)),b=Math.max(.12,Math.min(1.52,tilt+[.48,.34,.47,.88,1.05,.44][id]))
 cy=cos(a);sy=sin(a);ct=cos(b);st=sin(b);s=Math.min(W/10,H/8.6)
 for(let j=-16;j<=16;j++){line([[j,-2,-16],[j,-2,16]],'#ffffff0b',1.4);line([[-16,-2,j],[16,-2,j]],'#ffffff0b',1.4)}
 if(id===0){
 let x=.36*(1-ease(q-3)),y=1.45*(1-ease(q-1)),z=.22*(1-ease(q-2))
 block(0,-1.78,0,7,.36,5,dark)
 for(let [a,d] of [[-1.85,-1],[-1.85,1],[1.8,0]])disc(a,-1.6,d,.26,.64,i===1?orange:steel)
 for(let a of [-1.5,1.55])block(a,-.48,-1.76,.38,2.24,.52,i===2?orange:steel)
 block(-2.8,-.48,0,.6,2.24,.44,i===3?orange:steel)
 block(x,y-.06,z,5,1.8,3,light);flush()
 for(let a of [-1.48,1.48]){disc(x+a,y+.85,z,.39,.02,dark);flush();ring(x+a,y+.89,z,.395,'#fff9',2)}
 let k=[[0,1,0],[0,1,0],[0,0,1],[1,0,0]][i];if(i!==3||u<1)line([[x,y+.93,z],[x+k[0]*-1.6,y+.93+k[1],z-k[2]*1.35]],orange,6)
 }else if(id===1){
 let A=Math.max(.001,pi/2*ease(q-1)),L=2.6*pi/2,R=L/A
 function pt(v,o,z){let a=v*A;return [(-1.6+(R+o)*sin(a))*.64,(-1.85+R*(1-cos(a))-o*cos(a))*.64,z]}
 let left=pt(0,0,0),end=pt(1,0,0)
 function segment(a,b){let p=[a(-.6,-1),a(.9,-1),a(.9,1),a(-.6,1)],r=[b(-.6,-1),b(.9,-1),b(.9,1),b(-.6,1)]
 for(let j=0;j<4;j++){let k=(j+1)%4;poly([p[j],p[k],r[k],r[j]],steel,[.56,.72,.85,1][j],null)}}
 let f=(o,z)=>[left[0]-2.56,left[1]-o*.64,z],h=(o,z)=>{let [x,y]=pt(1,o,z);return [x+1.6*cos(A),y+1.6*sin(A),z]}
 segment(f,(o,z)=>pt(0,o,z));for(let j=0;j<40;j++)segment((o,z)=>pt(j/40,o,z),(o,z)=>pt((j+1)/40,o,z));segment((o,z)=>pt(1,o,z),h)
 for(let fun of [f,h])poly([fun(-.6,-1),fun(.9,-1),fun(.9,1),fun(-.6,1)],dark)
 flush();line([f(0,1),...Array.from({length:41},(_,j)=>pt(j/40,0,1)),h(0,1)],orange,7)
 }else if(id===2){
 let len=6.9-.5*ease(q-1),w=2.7+.6*ease(q-2)
 block(0,-1.46,0,8,.4,3.6,dark);flush()
 for(let k of [-1,1]){block(k*(len/2+.26),0,0,.52,2.55,3.6,steel);block(k*(len-w)/2,-.26,0,w,2,3,k===1?orange:light)}
 flush();if(2*w>len){block(0,-.2,0,2*w-len,2.18,3.06,red);flush()}
 else line([[-len/2+w,.8,1.51],[len/2-w,.8,1.51]],blue,7)
 }else if(id===3){
 let r=1+ease(q-2)*.8,x=1.5*ease(q-1)
 disc(0,-1.38,0,3.15,.45,dark);flush();disc(0,-.94,0,2.85,.05,steel);flush()
 let col=x<=r?blue:red;ring(0,-.85,0,r,col,7);ring(0,1.65,0,r,col,4)
 for(let j=0;j<16;j++){let a=pi*j/8;line([[r*cos(a),-.85,r*sin(a)],[r*cos(a),1.65,r*sin(a)]],col+'66',2)}
 line([[0,-.85,0],[0,2.1,0]],'#ffffff99',3);line([[x,-.85,0],[x,2,0]],orange,10);line([[0,1.65,0],[x,1.65,0]],orange,3)
 }else if(id===4){
 let v=2*pi*(i+ease(p)),r=1.3
 for(let [x,n,a,col] of [[-2.6,12,v,orange],[1.3,24,-v/2+pi/24,steel]]){
 let R=n*r/12;disc(x,-.48,0,R,.82,col,n*4,a-pi* .75/n,true);flush()
 ring(x,.36,0,R,'#fff8',2);disc(x,.35,0,.52,.22,dark);flush();disc(x,.58,0,.29,.08,light);flush()
 disc(x+.78*R*cos(a),.36,.78*R*sin(a),.116,.03,'#ffffff');flush()}
 }else{
 let upright=i<2,split=i===1?.65*u:0
 for(let j=0;j<12;j++){let y=(j-5.5)*.25+(j>=6?split:-split),spread=i===0?(1-u)*j*.13:0
 block(0,upright?y+spread:0,upright?0:y,4.5,upright?.234:3,upright?3:.234,j===5||j===6?orange:steel)}
 flush();if(i>0)for(let k of [-1,1]){line([[0,k*1.4,1.6],[0,k*2.5,1.6]],blue,6);line([[-.21,k*2.18,1.6],[0,k*2.5,1.6],[.21,k*2.18,1.6]],blue,6)}
 }
}
function fmt(t){return Math.floor(t/60)+':'+String(Math.floor(t%60)).padStart(2,'0')}
function frame(){if(narr.paused)return;seek.value=narr.currentTime;draw();raf=requestAnimationFrame(frame)}
function pause(){narr.pause();cancelAnimationFrame(raf);run.textContent='▶ Play'}
function start(){narr.play().then(()=>{run.textContent='Ⅱ Pause';cancelAnimationFrame(raf);frame()}).catch(e=>{if(e.name!=='AbortError')$('#captions').textContent='Audio unavailable. Drag the timeline to explore the lesson.'})}
function select(j){
 let resume=!narr.paused;pause();id=j;previous=-1;tilt=yaw=0;duration=tracks[j][2].reduce((a,b)=>a+b[2],0)
 narr.src='voice/'+j+'.mp3';seek.max=duration;seek.value=0;$('#now').textContent=tracks[j][0];all('#queue button').forEach((e,k)=>e.setAttribute('aria-current',j===k));draw();if(resume)start()
}
tracks.forEach(([title,name,lines],j)=>{let b=el('button');b.innerHTML='<small>0'+(j+1)+'</small>'+name+'<span>'+fmt(lines.reduce((a,b)=>a+b[2],0))+'</span>';b.onclick=()=>select(j);$('#queue').append(b)})
run.onclick=()=>narr.paused?start():pause()
narr.onended=()=>{pause();run.textContent='↻ Replay';seek.value=duration;draw()}
$('#voice').onclick=e=>{narr.muted=!narr.muted;e.target.textContent=narr.muted?'Voice off':'Voice on'}
$('#cc').onclick=e=>{sub=!sub;e.target.setAttribute('aria-pressed',sub);$('#captions').style.visibility=sub?'visible':'hidden'}
seek.oninput=()=>{narr.currentTime=+seek.value;draw()}
$('#resetView').onclick=()=>{yaw=tilt=0;draw()}
c.onpointerdown=e=>{drag=[e.clientX,e.clientY,yaw,tilt];c.setPointerCapture(e.pointerId)}
c.onpointermove=e=>{if(drag){yaw=drag[2]+(e.clientX-drag[0])*.012;tilt=drag[3]+(e.clientY-drag[1])*.009;draw()}}
c.onpointerup=c.onpointercancel=()=>drag=null
new ResizeObserver(draw).observe(c)
new IntersectionObserver(([e])=>{if(!e.isIntersecting)pause()}).observe($('#theater'))
document.addEventListener('filmplay',pause)
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
select(0)
})()

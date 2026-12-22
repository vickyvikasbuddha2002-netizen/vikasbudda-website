// VIX Mind. Everything here learns in the visitor's browser. See mind-core.js for the networks.
;(()=>{
const {Net,Reader,Future,Echo,luck,sha,STEP}=VixCore,{feats,clean}=VixText,KEY='vixMind1'
const aura=$('#aura'),ac=aura.getContext('2d'),neural=$('#neural'),nc=neural.getContext('2d'),xb=$('#xrayV'),pad=$('#pad')
const M=Math.round(N*1.4);neural.width=neural.height=M
let active='',mem=read(),reader=new Reader(mem.reader),future=new Future(),paths=(mem.paths||[]).map(p=>p.slice()),run=0
let xrTarget=0,lastF=0,pulse=0,graph=null,cam=null,mic=null,spokeMic=false
studio.xray=0
function read(){try{return JSON.parse(localStorage.getItem(KEY))||{}}catch{return {}}}
function store(){
 mem.reader=reader.save();mem.paths=paths.slice(-3).map(p=>p.slice(-400).map(q=>q.map(v=>+v.toFixed(3))))
 try{localStorage.setItem(KEY,JSON.stringify(mem))}catch{}
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]))
const wait=(ms,fn)=>later(fn,ms)
function pose(a,b,f){goalA=a;goalB=b;if(f!=null)face(f)}
function moves(list,ms=450){list.forEach(([a,b,f],i)=>wait(i*ms,()=>pose(a,b,f)));return list.length*ms}
function gaze(X,Y){let a=clampV((X-.5-studio.X)*2.4,-1,1),b=clampV((Y-.36)*2.9,-1,1);goalA=a*48;goalB=-b*(b>0?15:20)}
function xray(on){xrTarget=on?1:0;xb.setAttribute('aria-pressed',!!on);floorV.classList.toggle('xray',!!on)}
xb.onpointerdown=xb.onpointermove=e=>e.stopPropagation()
xb.onclick=()=>{xray(!xrTarget);beep(xrTarget?880:420)}
function speak(text){
 if(muted&&!spokeMic||!window.speechSynthesis)return
 speechSynthesis.cancel();let u=new SpeechSynthesisUtterance(text);u.pitch=1.55;u.rate=1.06;u.lang='en-IN';speechSynthesis.speak(u)
}
function enter(name){stopCam();stopMic();resetStage();active=name;pad.classList.remove('chat','read');floorV.classList.toggle('near',!['future','dream'].includes(name));$('#choices').className='';ac.clearRect(0,0,aura.width,aura.height)}

// ---------- the brain you can see ----------
// Draws the network that is really running: its activations, its strongest signals and their direction.
function fire(layers,weight,label){
 const g={nodes:[],edges:[],n:layers.length,label},cap=[13,14,14,8]
 layers.forEach((a,l)=>{
  let ids=[...a.keys()],m=l===layers.length-1?8:cap[Math.min(l,2)]
  if(ids.length>m)ids=l===0||l===layers.length-1?ids.sort((i,j)=>Math.abs(a[j])-Math.abs(a[i])).slice(0,m).sort((i,j)=>i-j):ids.filter((_,i)=>i%Math.ceil(ids.length/m)===0)
  g.nodes.push(ids.map((id,k)=>{let u=ids.length>1?k/(ids.length-1)*2-1:0,ang=k*2.4+l*1.7
   return {id,a:clampV(a[id],-1.4,1.4),x:(l/(layers.length-1)*2-1)*40*(1-.13*u*u),y:19.5+27*u*(l===layers.length-1&&ids.length<4?.4:1),z:4+13*Math.sin(ang)}}))
 })
 for(let l=0;l<g.nodes.length-1;l++){let e=[];g.nodes[l].forEach((p,i)=>g.nodes[l+1].forEach((q,j)=>e.push([l,i,j,weight(l,p.id,q.id)*p.a])))
  e.sort((a,b)=>Math.abs(b[3])-Math.abs(a[3]));let top=Math.abs(e[0]?.[3])||1;e.slice(0,46).forEach(v=>g.edges.push([v[0],v[1],v[2],v[3]/top]))}
 graph=g;pulse=performance.now()
}
const fireNet=net=>fire(net.A,(l,i,j)=>net.W[l][j*(net.size[l]+1)+i])
const sprite=col=>{let c=document.createElement('canvas');c.width=c.height=64;let g=c.getContext('2d'),r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'#fff');r.addColorStop(.16,col);r.addColorStop(.45,col+'44');r.addColorStop(1,col+'00');g.fillStyle=r;g.fillRect(0,0,64,64);return c}
const hot=sprite('#ff7a35'),cold=sprite('#59c8ff')
function drawBrain(now){
 nc.clearRect(0,0,M,M)
 if(studio.xray<.05||!graph||!projected)return
 const yaw=((projected.a+(projected.yaw||0)+180)%360+360)%360-180
 const at=(x,y,z)=>{
  if(studio.brainPoint){let p=studio.brainPoint(x,y,z);return [p[0]*M,p[1]*M]}
  let m=projected.matrix,k=M/N;return [(m[0]*x+m[2]*(19.5-y)+m[4])*k,(m[1]*x+m[3]*(19.5-y)+m[5])*k]}
 if(!studio.brainPoint&&Math.abs(yaw)>83)return
 let P=graph.nodes.map(L=>L.map(n=>at(n.x,n.y,n.z))),t=still?9:(now-pulse)/170,s=M/N*studio.xray
 nc.globalCompositeOperation='lighter';nc.lineCap='round'
 for(let [l,i,j,w] of graph.edges){
  let a=P[l][i],b=P[l+1][j],u=t-l,lit=u>0?Math.exp(-Math.max(0,u-1)*.35):0,col=w>0?'255,132,66':'92,196,255'
  nc.strokeStyle='rgba('+col+','+((.1+.9*Math.abs(w))*(.24+.7*lit)*studio.xray).toFixed(3)+')';nc.lineWidth=(.5+1.5*Math.abs(w))*s
  nc.beginPath();nc.moveTo(...a);nc.lineTo(...b);nc.stroke()
  if(u>0&&u<1&&Math.abs(w)>.2){let r=10*s*Math.abs(w)+5*s;nc.drawImage(w>0?hot:cold,a[0]+(b[0]-a[0])*u-r,a[1]+(b[1]-a[1])*u-r,2*r,2*r)}
 }
 graph.nodes.forEach((L,l)=>L.forEach((n,k)=>{let p=P[l][k],lit=t>l?Math.exp(-(t-l)*.3):0,r=(5+13*Math.min(1,Math.abs(n.a))*(.6+.7*lit))*s*M/952;nc.drawImage(n.a>=0?hot:cold,p[0]-r,p[1]-r,2*r,2*r)}))
 nc.globalCompositeOperation='source-over'
}

// ---------- home ----------
function open(){
 enter('home');xray(true);let n=reader.past.length,first=!mem.seen
 mem.seen=true;reader.predict();fireNet(reader.net);store()
 panel(first||!n&&!mem.taught?.length?'I have a real brain now.':'I remember you.',
  first||!n&&!mem.taught?.length?'It starts empty and learns from you, live. You’re looking at it working.':'I kept '+[n&&n+' of your choices',mem.taught?.length&&mem.taught.length+' thing'+(mem.taught.length>1?'s':'')+' you taught me',paths.length&&'the way you move'].filter(Boolean).join(', ')+'.',{
  'Read my mind':readMind,'See my future':seeFuture,'Talk to me':talk,'Show me something':show,'Fall asleep and learn':dream,...(n||mem.taught?.length||paths.length?{'Forget me':forget}:{})})
 pose(0,3,2);wait(700,()=>face(0))
 statusV('Runs and stays on this device.')
}
function forget(){
 panel('Forget you?','This erases every choice, movement and word you taught me on this device.',{'Yes, erase it':()=>{try{localStorage.removeItem(KEY)}catch{}mem={};reader=new Reader();future=new Future();paths=[];face(13);wait(900,()=>open())},'Keep it':open})
 face(15)
}

// ---------- 1. sealed predictions ----------
const SIDE=['LEFT','RIGHT'],GO=50
function readMind(){
 enter('read');xray(true);let seal,k=0,n=0,dots=[],coin=''
 function lock(){let g=reader.predict(),key=[...crypto.getRandomValues(new Uint8Array(5))].map(v=>v.toString(16).padStart(2,'0')).join('');seal={g:g.guess,text:SIDE[g.guess]+':'+key};seal.hash=sha(seal.text);fireNet(reader.net)}
 function board(last){
  arena('<div class="oracle"><div class="score"><b>'+(n?Math.round(k/n*100):'–')+(n?'<i>%</i>':'')+'</b><span>'+(n?'called right<br>'+k+' of '+n:'of your moves<br>called so far')+'</span><em>'+(n<20?'A coin gets 50%':'Pure luck: '+odds(k,n))+'</em></div>'
   +'<div class="dots">'+Array.from({length:GO},(_,i)=>'<i class="'+(dots[i]==null?'':dots[i]?'hit':'miss')+'"></i>').join('')+'</div>'
   +'<div class="seal"><span>My next guess is already sealed</span><code>'+seal.hash.slice(0,24)+'…</code></div>'
   +(last?'<details class="proof"'+(proofOpen?' open':'')+'><summary>I guessed '+SIDE[last.g].toLowerCase()+(last.ok?' and got you.':' and missed.')+' Check I didn’t cheat</summary><p>I sealed this before you chose:<code>'+last.text+'</code>Its SHA-256 is<code>'+last.hash+'</code>Paste the first line into any SHA-256 tool. Change one letter and it won’t match.</p></details>':'')
   +coin+'</div>')
  let d=$('#arena .proof');if(d)d.ontoggle=()=>proofOpen=d.open
 }
 let proofOpen=false
 function choose(c){
  if(active!=='read')return
  let last=seal,ok=seal.g===c;last.ok=ok;reader.see(c);n++;k+=+ok;dots.push(ok)
  stopTimers();studio.screen={text:last.g?'→':'←',start:performance.now()};pose(last.g?38:-38,4,ok?1:5);beep(ok?820:240)
  wait(520,()=>{studio.screen=null;pose(0,2,9)})
  lock();board(last)
  if(n===12)$('#hint').textContent='I’m starting to see how you think. Try to be random.'
  if(n===30)$('#hint').textContent='Keep going. The more you try to be random, the more you show me.'
  if(n%10===0)store()
  if(n===GO)wait(600,verdict)
 }
 function verdict(){
  studio.screen=null;active='verdict';store();$('#arena .seal')?.remove();pad.classList.remove('read');let p=k/n,h=reader.habit(),win=p>=.56
  pose(0,win?14:-6,win?29:p>.5?6:15);xray(true)
  panel(win?'I know you a little too well.':p>.5?'You’re hard to read.':'You beat me.',
   'I called '+k+' of '+n+' before you made them.'+(h&&h.r>.56?' Your tell: after '+[...h.k].map(c=>+c?'right':'left').join(', ')+' you went '+(h.to?'right':'left')+' '+Math.round(h.r*100)+'% of the time.':''),
   {'Play 50 more':readMind,'Sleep on it':dream,'Compare with a coin':()=>coinTest(true),'Back to my mind':open})
  speak(win?'I know you a little too well.':'You are hard to read.')
 }
 function coinTest(end){
  let r=new Reader(),h=0,a=crypto.getRandomValues(new Uint8Array(500));a.forEach((v,i)=>{let ok=r.see(v&1);if(i>=10)h+=+ok})
  coin='<p class="coin"><b>'+(h/4.9).toFixed(0)+'%</b> against a fair coin over 490 flips. A coin has no habits, so there’s nothing for me to learn. You’re not a coin.</p>'
  if(end)$('#arena .oracle').insertAdjacentHTML('beforeend',coin);else board()
 }
 lock();board()
 panel('Pick a side. Fast.','Left or right, 50 times. I lock in my guess before you touch anything.',{'← Left':()=>choose(0),'Right →':()=>choose(1),'Test me on a coin':()=>coinTest(),'Back to my mind':()=>{store();open()}})
 $('#choices').classList.add('pair');pad.classList.add('read');pose(0,2,9);studio.mindKey=choose
}
function odds(k,n){let p=luck(k,n);return p>.2?'very possible':'1 in '+Math.round(1/p).toLocaleString()}
addEventListener('keydown',e=>{if(active==='read'&&play.open&&(e.key==='ArrowLeft'||e.key==='ArrowRight')&&!e.repeat){e.preventDefault();studio.mindKey(+(e.key==='ArrowRight'))}})

// ---------- 2. where you'll be next ----------
let cur=null,down=false,movedAt=0,acc=0,ghost=null,trail=[],echo=null,echoTrail=[],lastText=0
function seeFuture(){
 enter('future');xray(true);cur=null;stepFuture.last=null;ghost=null;trail=[];echo=null;echoTrail=[];future.cut();fireNet(future.net.A?future.net:(future.net.run(new Float32Array(22)),future.net))
 arena('<div class="oracle"><div class="score"><b id="fa">–</b><span id="fb">my average miss,<br>450 ms ahead</span><em id="fc">Straight-line guess: –</em></div></div>')
 panel('I’ll go where you’re going.','Draw loops on the desk without stopping. The orange line is where I think you’ll be in half a second. Then let go.',{'Start over':()=>{future=new Future();seeFuture()},'Back to my mind':()=>{keepPath();store();open()}})
 pose(0,0,2)
}
function keepPath(){if(future.p.length>45){paths.push(future.p.slice(-700));paths=paths.slice(-4)}}
function point(X,Y){
 if(active==='future'){
  if(cur&&Math.hypot(cur[0]-X,cur[1]-Y)<.0015)return
  if(echo){echo=null;echoTrail=[];trail=[];$('#hint').textContent='You’re back. Keep drawing.';face(2)}
  cur=[clampV(X,0,1),clampV(Y,0,1)];movedAt=performance.now()
 }else if(['home','talk','verdict'].includes(active)&&!queue)gaze(X,Y)
}
function up(e){if(active==='future'&&e?.pointerType!=='mouse')movedAt=performance.now()-900}
function stepFuture(now,dt){
 let idle=now-movedAt,from=stepFuture.last||cur
 if(cur&&idle<260){
  acc=Math.min(acc+dt,STEP*9);let count=Math.floor(acc/STEP),i=0
  while(acc>=STEP){acc-=STEP;i++;let c=[0,1].map(k=>from[k]+(cur[k]-from[k])*i/count),q=future.add(c);stepFuture.last=c;trail.push(c);if(trail.length>26)trail.shift();if(q){ghost=ghost?ghost.map((g,i)=>[g[0]+(q[i][0]-g[0])*.45,g[1]+(q[i][1]-g[1])*.45]):q}}
  if(ghost&&future.buf.length>30)gaze(...ghost[2]);else gaze(...cur)
 }else if(cur&&!echo&&idle>1000){
  keepPath();let tail=future.p.slice(-12);future.cut();stepFuture.last=null;ghost=null
  let e=new Echo(paths);if(tail.length>9&&e.n>160){echo=e.start(tail);echoTrail=[];face(29);store();$('#hint').textContent='You let go. This is me carrying on as you, from how you moved. Touch the desk to take over.'}
  else if(tail.length>9){cur=null;$('#hint').textContent='I need a little more. Keep drawing loops for about ten seconds.'}
 }
 if(echo){acc=Math.min(acc+dt,STEP*4);while(acc>=STEP){acc-=STEP;let q=echo.step();echoTrail.push(q);if(echoTrail.length>85)echoTrail.shift();gaze(...q)}}
 if(now-lastText>240){lastText=now
  if(future.err[2]>40){let w=floorV.clientWidth;$('#fa').innerHTML=Math.round(future.err[0]*w)+'<i>px</i>';$('#fc').textContent='Straight-line guess: '+Math.round(future.err[1]*w)+' px'}
  if(cur&&idle<260&&future.net.A)fireNet(future.net)}
 let W=aura.width,H=aura.height,d=W/floorV.clientWidth;ac.clearRect(0,0,W,H)
 const line=(pts,col,w,fade)=>{ac.lineCap='round';for(let i=1;i<pts.length;i++){ac.globalAlpha=fade?i/pts.length:1;ac.strokeStyle=col;ac.lineWidth=w*d;ac.beginPath();ac.moveTo(pts[i-1][0]*W,pts[i-1][1]*H);ac.lineTo(pts[i][0]*W,pts[i][1]*H);ac.stroke()}ac.globalAlpha=1}
 const blob=(q,r,s)=>ac.drawImage(s,q[0]*W-r*d,q[1]*H-r*d,2*r*d,2*r*d)
 line(trail,'#ffffffb0',2.5,true);line(echoTrail,'#6fd0ff',4,true)
 if(echo&&echoTrail.length)blob(echoTrail[echoTrail.length-1],22,cold)
 if(ghost&&cur&&idle<600&&future.buf.length>30){
  let P=[cur,...ghost],c=[];for(let t=0;t<=1.001;t+=.1){let u=t*3,i=Math.min(2,Math.floor(u)),f=u-i,a=P[Math.max(0,i-1)],b=P[i],g=P[i+1],h=P[Math.min(3,i+2)];c.push([0,1].map(k=>.5*(2*b[k]+(g[k]-a[k])*f+(2*a[k]-5*b[k]+4*g[k]-h[k])*f*f+(3*b[k]-a[k]-3*g[k]+h[k])*f*f*f)))}
  line(c,'#ff7a35',4);blob(ghost[2],24,hot)}
}

// ---------- 3. language ----------
const words=(()=>{const V=window.VixWords,u=([s,t])=>Float32Array.from(atob(t),c=>((c.charCodeAt(0)<<24>>24)*s));return {...V,W:u(V.W),V:u(V.V),b:u(V.b),c:u(V.c)}})()
function understand(text,show){
 let x=feats(text),{D,H,W,V,b,c,labels}=words,K=labels.length,h=Float32Array.from(b),o=new Float32Array(K)
 for(let [i,a] of x)for(let j=0;j<H;j++)h[j]+=a*W[i*H+j]
 h=h.map(Math.tanh);let z=0;for(let k=0;k<K;k++){let s=c[k];for(let j=0;j<H;j++)s+=h[j]*V[j*K+k];o[k]=s}
 let m=Math.max(...o);for(let k=0;k<K;k++)z+=o[k]=Math.exp(o[k]-m);o=o.map(v=>v/z)
 if(show){let ids=x.map(v=>v[0]);fire([Float32Array.from(x,v=>v[1]),h,o],(l,i,j)=>l?V[i*K+j]:W[ids[i]*H+j])}
 let i=o.indexOf(Math.max(...o));return {id:labels[i],p:o[i],x}
}
const big=(list,ms)=>n=>{let t=0;for(let r=0;r<n;r++)list.forEach(q=>{wait(t,()=>pose(...q));t+=ms});return t}
const once=(f,ms=1300,b=4)=>()=>{pose(0,b,f);return ms}
const drive=(x,z)=>()=>{destination(clampV(studio.X*(x?0:1)+x,-.23,.23),z,()=>{});return 1500}
const press=(id,on)=>()=>{let b=$(id);if((b.getAttribute('aria-pressed')==='true')!==on)b.click();return 900}
const ACT={
 hello:big([[-22,6,2],[0,15,1],[0,-7,6],[0,9,1]],330),bye:big([[-24,6,1],[24,6,1],[0,-6,6]],380),yes:big([[0,15,1],[0,-13,1],[0,15,1],[0,0,1]],270),no:big([[-32,2,8],[32,2,8],[-32,2,8],[0,2,0]],300),
 dance:big([[-34,12,24],[0,-10,18],[34,10,24],[0,-10,18],[-32,14,24],[32,5,24]],360),
 spin:n=>{studio.turnTo=studio.heading+360*n;pose(0,4,18);let ms=n*2130+350;wait(ms,()=>{studio.heading-=360*n;studio.turnTo=null;face(13)});return ms+500},
 sleep:()=>{pose(0,-15,3);wait(700,()=>face(4));return 2300},wake:big([[0,-10,3],[0,14,5],[0,3,1]],480),
 left:(n,d)=>{pose(-(d||48),2,2);return 1000},right:(n,d)=>{pose(d||48,2,2);return 1000},up:(n,d)=>{pose(goalA,Math.min(20,d||20),2);return 1000},down:(n,d)=>{pose(goalA,-Math.min(15,d||15),2);return 1000},centre:()=>{pose(0,2,0);return 700},
 come:drive(0,.14),back:drive(0,-.12),driveleft:drive(-.23,.04),driveright:drive(.23,.04),
 love:once(11,1700),angry:()=>{pose(0,-8,7);return 1500},laugh:big([[-6,12,16],[6,4,16]],200),sad:()=>{pose(-8,-14,15);return 1600},happy:once(1),surprise:once(5,1100,17),think:()=>{pose(24,14,23);return 1600},party:once(24,2000),wink:once(6,1300),dizzy:big([[-20,8,13],[0,-8,13],[20,8,13],[0,0,13]],260),
 night:press('#lamp',true),day:press('#lamp',false),close:press('#zoomV',true),wide:press('#zoomV',false),xray:()=>{xray(true);pose(0,4,9);return 900},solid:()=>{xray(false);return 700}}
const JOKES=['I asked for a tighter tolerance. They said I was being difficult to within 0.01 mm.','Why did the engineer break up with the sketch? It was under-constrained.','My neck has 0.20 mm of clearance. Please don’t make me laugh.','I don’t have a gut feeling. I have a load path.','Two datums walk into a bar. The third one had no degrees of freedom left.']
const hash=h=>()=>{play.close();location.hash='';location.hash=h},link=u=>()=>window.open(u,'_blank','noopener')
const SAY={
 howare:['All joints within limits, and you’re here. So, good.',1],whoami:['I’m VIX, a desk robot Vikas designed. This is me running as a simulation, with a small brain that learns in your browser.',1],
 cando:['Try stacking things: “look left, spin twice, then fall in love”. Teach me: “when I say pizza, dance”. Or ask about Vikas and his work.',2],
 thanks:['Any time.',17],praise:['Stop it. My display is blushing.',17],insult:['Noted. In my tiny, permanent memory.',7],
 smart:['My language brain has '+(words.W.length+words.V.length+words.b.length+words.c.length).toLocaleString()+' connections, trained on phrases written for this site. No chatbot and no server, so I do get things wrong. Correct me and I’ll remember.',23],
 who_vikas:['Vikas Budda is a mechanical design engineer in Bengaluru. He works mainly in Siemens NX, and he designed me.',1,'Email him','mailto'],
 experience:['3+ years. Source Engineering Services and Technology since December 2025, and TAAL Tech from June 2023 to September 2025.',9,'Open résumé','cv'],
 current:['He’s a mechanical engineer at Source Engineering Services and Technology in Bengaluru, since December 2025: parametric NX models, PMI, drawings and a special-purpose machine layout.',9,'Open résumé','cv'],
 previous:['TAAL Tech, June 2023 to September 2025. He designed aircraft interior parts in CATIA V5 and SolidWorks.',9,'Open résumé','cv'],
 aircraft:['Yes. At TAAL Tech he designed aircraft interior parts, checked fit and wrote material and fire-containment reports against FAA flammability requirements.',25],
 skills:['Siemens NX first. Also SolidWorks, CATIA V5, AutoCAD and Blender, plus GD&T, PMI, sheet metal, BOM and change control, and ANSYS Structural.',25,'Open résumé','cv'],
 nx:['It’s his main tool: parametric parts, assemblies, drafting and PMI for model-based definition. He also rebuilds customer STEP files as native NX models.',25],
 othercad:['SolidWorks, where he’s a Certified Associate, CATIA V5 with Generative Sheet Metal, AutoCAD and Blender.',1],
 gdt:['Yes, to ASME Y14.5. He prepares manufacturing drawings with GD&T, and there are lessons on datums and position tolerance on this site.',9,'See the lessons','notes'],
 plm:['Teamcenter, Enovia SmarTeam and 3DEXPERIENCE. He’s handled BOMs, ECRs, ECNs and revision control.',9],
 analysis:['He lists ANSYS Structural and design for manufacturing on his résumé.',9,'Open résumé','cv'],
 printing:['Yes, on a Bambu Lab A1. He printed several prototypes of the Hydration Puck to check fit and feel.',1,'See the puck','work'],
 automation:['NX macros, CATIA VBA and Excel VBA. His Excel automation at TAAL Tech cut manual processing time by 30%.',29],
 education:['B.Tech in Mechanical Engineering from Nadimpalli Satyanarayana Raju Institute of Technology, 2020 to 2023, after a diploma in mechanical engineering.',9],
 certs:['Certified SolidWorks Associate, from Dassault Systèmes, November 2025.',29,'See the certificate','assets/certified-solidworks-associate-cswa.pdf'],
 puck:['A smart coaster that weighs your bottle to track how much you drink. He designed it in NX, printed it, wired the load cell and ESP32, and tested it.',2,'See the puck','work'],
 vixdesign:['My head is 70 mm tall. He cut it down from 78 by moving the display and camera board and tucking the pivot inside. At full tilt the tightest gap there is 0.886 mm.',9,'Take me apart','build'],
 motors:['Four motors drive my wheels and move my head. I turn 90° either way, look up 20° and down 15°.',19,'Take me apart','build'],
 exists:['Not yet, so there’s no price. I’m a CAD design and this simulation. Vikas still has to test cable movement, collar flex and mounting on a physical prototype.',15],
 contact:['Email is best: vickyvikasbuddha2002@gmail.com. He’s on LinkedIn too.',1,'Write to him','mailto'],
 resume:['Here it is.',1,'Open résumé','cv'],location:['Bengaluru, India.',2],
 hire:['I’m biased, he made me. The facts: 3+ years in design, NX as his main tool, aircraft interiors, and he builds and tests what he draws. Ask him about availability.',25,'Write to him','mailto']}
const OPEN={mindread:readMind,future:seeFuture,dream,camera:()=>show()}
const goTo=t=>t==='cv'?link('Vikas-Budda.pdf'):t==='mailto'?()=>{location.href='mailto:vickyvikasbuddha2002@gmail.com'}:t.includes('/')?link(t):hash(t)
let queue=0
const NUM={once:1,one:1,twice:2,two:2,thrice:3,three:3,four:4,five:5}
function one(text){
 let known=recall(text);if(known)return known.plan.map(s=>({...s,learnt:true}))
 let w=clean(text),n=1,d=0,m
 if(m=w.match(/^(?:wait|pause)(?: for)?(?: (?:a |an )?)?(\d+)?/))return [{id:'wait',n:Math.min(10,+m[1]||1),text:w}]
 w=w.replace(/\b(\d+)\s*(degrees?|deg)\b/,(_,v)=>{d=+v;return ''}).replace(/\b(once|twice|thrice)\b|\b(\d+|one|two|three|four|five) times?\b/,(_,a,b)=>{n=NUM[a||b]||+b||1;return ''})
 let r=understand(w,true);return [{id:r.id,p:r.p,n:clampV(n,1,5),d,text:text.trim()}]
}
function recall(text){let a=new Map(feats(text)),best=null;for(let t of mem.taught||[]){let s=0;for(let [i,v] of feats(t.text))s+=v*(a.get(i)||0);s/=4;if(s>.8&&(!best||s>best.s))best={s,plan:t.plan}}return best}
function plan(text){
 let hard=text.split(/\s*(?:[,;!?]|\.(?=\s|$)|\band then\b|\bthen\b|\bafter that\b|\bfollowed by\b)\s*/i).map(s=>s.replace(/^and\s+/i,'').trim()).filter(Boolean),out=[]
 for(let h of hard){let bits=h.split(/\s+and\s+/i)
  if(bits.length>1&&!recall(h)){let r=bits.map(b=>one(b)[0]);if(r.every(q=>q.learnt||q.id==='wait'||ACT[q.id]&&q.p>.5||bits.length>1&&SAY[q.id]&&q.p>.75)){bits.forEach(b=>out.push(...one(b)));continue}}
  out.push(...one(h))}
 return out.slice(0,12)
}
const NAME={centre:'look at you',driveleft:'drive left',driveright:'drive right',left:'look left',right:'look right',up:'look up',down:'look down',come:'come closer',back:'back up',close:'close-up',wide:'wide shot',solid:'solid head',other:'?',night:'lights off',day:'lights on'}
const label=s=>s.id==='wait'?'wait '+s.n+' s':(NAME[s.id]||(ACT[s.id]?s.id:s.id==='other'?'?':'answer'))+(s.n>1?' ×'+s.n:'')+(s.d?' '+s.d+'°':'')
function reply(text,f,act,where){$('#line').textContent=text;if(f!=null)face(f);let c=$('#choices');c.replaceChildren();if(act){let b=document.createElement('button');b.textContent=act;b.onclick=goTo(where);c.append(b)}tail();speak(text)}
function tail(list=[]){let c=$('#choices');list.concat([['Back to my mind',()=>{store();open()}]]).forEach(([t,f])=>{let b=document.createElement('button');b.textContent=t;b.onclick=f;c.append(b)})}
function talk(first){
 enter('talk');xray(true);pad.classList.add('chat');const Rec=window.SpeechRecognition||window.webkitSpeechRecognition
 arena('<form class="talk"><input aria-label="Talk to VIX" maxlength="180" autocomplete="off" enterkeyhint="send" placeholder="Tell me what to do, or ask about Vikas">'+(Rec?'<button type="button" class="mic" aria-label="Speak">'+MIC+'</button>':'')+'<button aria-label="Send">'+SEND+'</button></form><div class="plan"></div>')
 panel('Say anything. String it together.','',{})
 let form=$('#arena form'),input=form.querySelector('input'),chip=(t)=>[t,()=>{input.value=t;form.requestSubmit()}]
 tail(['Look left, spin twice, then fall in love','When I say pizza, dance','Why should I hire Vikas?','Drive to the mug and take a nap'].map(chip))
 form.onsubmit=e=>{e.preventDefault();let t=input.value.trim();if(!t)return;input.value='';if(matchMedia('(pointer:coarse)').matches)input.blur();hear(t)}
 if(Rec)form.querySelector('.mic').onclick=()=>listen(Rec,input,form)
 pose(0,3,22);wait(900,()=>face(0))
}
const MIC='<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',SEND='<svg viewBox="0 0 24 24" width="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 19V5M6 11l6-6 6 6"/></svg>'
function listen(Rec,input,form){
 if(mic){stopMic();return}
 mic=new Rec();mic.lang='en-IN';mic.interimResults=true;spokeMic=true;let b=form.querySelector('.mic');b.classList.add('on');face(22)
 statusV('Listening. Your browser’s speech service may process this audio online. Typing stays here.')
 mic.onresult=e=>{let r=e.results[e.results.length-1];input.value=r[0].transcript;if(r.isFinal){stopMic();form.requestSubmit()}}
 mic.onerror=e=>{statusV(e.error==='not-allowed'?'The microphone is blocked. You can type instead.':'I didn’t catch that. Try again or type it.');face(14)}
 mic.onend=()=>{mic=null;b.classList.remove('on')}
 try{mic.start()}catch{mic=null;b.classList.remove('on')}
}
function stopMic(){let m=mic;mic=null;$('#arena .mic')?.classList.remove('on');try{m?.stop()}catch{}}
function hear(text){
 stopTimers();clearTrip();studio.turnTo=null;studio.heading=((studio.heading+180)%360+360)%360-180;queue=0;statusV('');$('#choices').replaceChildren()
 let m=text.match(/^(?:vix,?\s+)?(?:when|whenever|if)\s+i\s+say\s+["“']?(.+?)["”']?\s*(?:,|\bthen\b|\byou\b|\bi want you to\b)\s*(?:then\s+|you\s+(?:should\s+|must\s+)?)?(.+)$/i)||text.match(/^["“']?(.+?)["”']?\s+means\s+(?:you\s+)?(.+)$/i)||text.match(/^(?:when|whenever|if)\s+i\s+say\s+(\S+)\s+(.+)$/i)
 if(m){let p=plan(m[2]).filter(s=>ACT[s.id]||s.id==='wait'||SAY[s.id]);if(p.length&&p.every(s=>s.learnt||s.id==='wait'||s.p>.4)){teach(m[1],p);return}}
 let p=plan(text),box=$('#arena .plan')
 box.replaceChildren(...p.map(s=>{let i=document.createElement('span');i.textContent=label(s);if(s.learnt)i.className='learnt';return i}))
 let bad=p.find(s=>!s.learnt&&s.id!=='wait'&&(s.id==='other'||s.p<.42))
 if(bad){unsure(bad.text);return}
 $('#line').textContent=p.length>1?p.length+' steps. Watch.':p[0].learnt?'You taught me this one.':'“'+text.slice(0,60)+'”'
 go(p,0)
}
function go(p,i){
 let box=$('#arena .plan');[...(box?.children||[])].forEach((e,j)=>e.classList.toggle('now',j===i))
 if(i>=p.length){queue=0;tail();wait(500,()=>{if(active==='talk'&&mood!==4&&mood!==11)pose(0,2,0)});return}
 queue=1;let s=p[i],ms
 if(s.id==='wait')ms=s.n*1000
 else if(ACT[s.id])ms=ACT[s.id](s.n||1,s.d)
 else if(OPEN[s.id]){wait(500,OPEN[s.id]);return}
 else if(s.id==='forget'){forget();return}
 else if(s.id==='stop'){queue=0;reply('Stopped.',0);return}
 else if(s.id==='joke'){let q=JOKES[mem.joke=((mem.joke??-1)+1)%JOKES.length];reply(q,6);wait(1500,()=>pose(0,8,16));ms=2600}
 else{let q=SAY[s.id];reply(q[0],q[1],q[2],q[3]);pose(0,5);ms=p.length>1?3200:900;if(p.length===1){queue=0;return}}
 wait(ms,()=>go(p,i+1))
}
function teach(phrase,p){
 mem.taught=(mem.taught||[]).filter(t=>clean(t.text)!==clean(phrase)).concat({text:phrase.slice(0,60),plan:p.map(({id,n,d})=>({id,n,d}))}).slice(-30);store()
 $('#arena .plan').replaceChildren();understand(phrase,true);pose(0,14,29);$('#line').textContent='Learned it. Say “'+phrase.slice(0,40)+'”.';speak('Learned it.')
 let input=$('#arena input');tail([[phrase.slice(0,40),()=>hear(phrase)],['What have I taught you?',()=>{$('#line').textContent=mem.taught.map(t=>'“'+t.text+'” → '+t.plan.map(label).join(', ')).join('. ');$('#choices').replaceChildren();tail()}]])
}
function unsure(t){
 let s=t.slice(0,40);pose(-10,6,14);$('#line').textContent='“'+s+'” isn’t in my brain. What should I do when you say it?';speak('I don’t know that one. Teach me?')
 tail([['Dance','dance'],['Spin','spin'],['Fall in love','love'],['Get angry','angry'],['Party','party']].map(([n,id])=>[n,()=>teach(t,[{id,n:1}])]))
}

// ---------- 4. sight ----------
const CW=16,CH=12,CLASS=[['Nothing',0],['Love it',11],['Scared of it',5],['Dance for it',24]]
async function show(){
 enter('see');xray(true);panel('Show me something.','Teach me with your camera. The picture stays in this page and is never saved.',{'Turn on the camera':start,'Back to my mind':open});pose(0,2,2)
 async function start(){
  $('#hint').textContent='Waiting for permission…';$('#choices').replaceChildren()
  let s;try{if(!navigator.mediaDevices?.getUserMedia)throw {name:'none'};s=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:320,height:240}})}
  catch(e){face(15);panel('I can’t see.',e.name==='NotAllowedError'?'The camera is blocked. Allow it in your browser’s site settings, then try again.':e.name==='none'?'Cameras only work when this site is opened over https.':'I couldn’t open a camera on this device.',{'Try again':start,'Back to my mind':open});return}
  if(active!=='see'){s.getTracks().forEach(t=>t.stop());return}
  let v=document.createElement('video');v.muted=true;v.playsInline=true;v.srcObject=s;await v.play().catch(()=>{})
  arena('<div class="sight"><canvas width="64" height="48"></canvas><div class="bars">'+CLASS.map(c=>'<label><span>'+c[0]+'</span><i><b></b></i></label>').join('')+'</div></div>')
  let small=document.createElement('canvas');small.width=CW;small.height=CH
  cam={s,v,view:$('#arena .sight canvas').getContext('2d'),g:small.getContext('2d',{willReadFrequently:true}),data:[[],[],[],[]],net:new Net([CW*CH+48,18,4],'softmax',.006),rec:-1,until:0,last:0,win:0,winAt:0}
  capture(0,'Stay in frame for a second. I’m learning what normal looks like.')
 }
}
function capture(i,msg){
 cam.rec=i;cam.until=performance.now()+(i?1900:1500);$('#line').textContent=i?'Hold it up…':'Hold still…';$('#hint').textContent=msg||'Move it around a little while I look.';$('#choices').replaceChildren();face(19);pose(0,2)
}
function camMenu(){
 let any=cam.data.slice(1).some(d=>d.length)
 panel(any?'Now try to fool me.':'Pick a reaction, then hold something up.',any?'Put it down, then bring it back. Teach me another, or show it again to sharpen me.':'A hand, a mug, a funny face. You get two seconds.',Object.fromEntries(CLASS.slice(1).map((c,i)=>[c[0]+(cam.data[i+1].length?' ✓':''),()=>capture(i+1)]).concat([['Back to my mind',open]])))
 face(0)
}
function seen(){
 let g=cam.g,v=cam.v;g.save();g.scale(-1,1);g.drawImage(v,-CW,0,CW,CH);g.restore();let d=g.getImageData(0,0,CW,CH).data,x=new Float32Array(CW*CH+48),m=0,s=0
 for(let i=0;i<CW*CH;i++){let l=(d[4*i]*.3+d[4*i+1]*.59+d[4*i+2]*.11)/255;x[i]=l;m+=l}m/=CW*CH;for(let i=0;i<CW*CH;i++)s+=(x[i]-m)**2;s=Math.sqrt(s/CW/CH)+.05
 let raw=x.slice(0,CW*CH);for(let i=0;i<CW*CH;i++)x[i]=(x[i]-m)/s*.6
 for(let Y=0;Y<4;Y++)for(let X=0;X<6;X++){let a=0,b=0,n=0;for(let y=Y*3;y<Y*3+3;y++)for(let q=Math.floor(X*CW/6);q<Math.floor((X+1)*CW/6);q++){let i=4*(y*CW+q);a+=d[i]-d[i+1];b+=d[i+2]-d[i+1];n++}x[CW*CH+2*(Y*6+X)]=a/n/60;x[CW*CH+2*(Y*6+X)+1]=b/n/60}
 return {x,raw}
}
function stepCam(now){
 if(!cam||now-cam.last<66||!cam.v.videoWidth)return
 cam.last=now;let {x,raw}=seen(),D=cam.data
 cam.view.save();cam.view.imageSmoothingEnabled=false;cam.view.drawImage(cam.g.canvas,0,0,64,48);cam.view.restore()
 if(cam.prev){let mx=0,my=0,z=0;for(let i=0;i<raw.length;i++){let q=Math.abs(raw[i]-cam.prev[i]);if(q>.06){z+=q;mx+=q*(i%CW);my+=q*Math.floor(i/CW)}}if(z>.4&&cam.rec<0)gaze(studio.X+.5+(mx/z/(CW-1)-.5)*.8,.2+my/z/CH*.4)}
 cam.prev=raw
 if(cam.rec>=0){D[cam.rec].push(x);if(D[cam.rec].length>90)D[cam.rec].shift();if(now>cam.until){let i=cam.rec;cam.rec=-1;beep(700);if(i)for(let j=0;j<260;j++)fit();camMenu()}return}
 let ready=D.slice(1).some(d=>d.length)
 if(!ready)return
 for(let j=0;j<6;j++)fit()
 let o=cam.net.run(x);if(!(cam.k=(cam.k||0)+1&3))fireNet(cam.net)
 all('#arena .bars b').forEach((e,i)=>e.style.width=(D[i].length?o[i]*100:0)+'%')
 let i=o.indexOf(Math.max(...o));if(o[i]<.75)i=0
 if(i!==cam.win){cam.win=i;cam.winAt=now;cam.done=false}
 if(!cam.done&&now-cam.winAt>320){cam.done=true;face(CLASS[i][1]);beep(300+i*150);if(i===3)moves([[-30,10,24],[30,4,24],[-30,10,24],[0,6,24]],330);if(i===2){destination(0,-.12,()=>{});}else if(studio.Z<-.05)destination(0,0,()=>{})}
 function fit(){let c;do c=Math.floor(Math.random()*4);while(!D[c].length);let q=D[c][Math.floor(Math.random()*D[c].length)].slice(),y=[0,0,0,0],k=.8+Math.random()*.4;y[c]=1;for(let i=0;i<q.length;i++)q[i]=q[i]*k+(Math.random()-.5)*.12;cam.net.learn(q,y,.0006)}
}
function stopCam(){if(!cam)return;cam.s.getTracks().forEach(t=>t.stop());cam.v.srcObject=null;cam=null}

// ---------- 5. dreams ----------
let motes=[],dreaming=0
function dream(){
 enter('dream');xray(true);let n=reader.past.length,ok=n>=24,has=ok||paths.length||mem.taught?.length
 if(!has){panel('I have nothing to dream about.','Dreams are made of memories. Give me some first.',{'Read my mind':readMind,'See my future':seeFuture,'Talk to me':talk,'Back to my mind':open});pose(0,-6,3);return}
 let steps=0,cut=Math.floor(n*.75),before=reader.nh.slice(cut).reduce((a,b)=>a+b,0);reader.net0=null
 floorV.classList.add('sleeping');pose(0,-15,3);wait(700,()=>face(4));motes=[];dreaming=performance.now()
 panel('Shh.','I’m replaying what you did'+(ok?' and training on it.':'.'),{'Wake me':done});$('#line').classList.add('hush')
 arena('<div class="oracle"><div class="score"><b id="ds">0</b><span>memories<br>replayed</span><em>'+(ok?'Tested on '+(n-cut)+' moves I hide from myself':'Replaying drawings and words')+'</em></div></div>')
 function tick(){if(active!=='dream')return;if(ok){reader.dream(55);steps+=55;fireNet(reader.net0)}else steps++;$('#ds').textContent=steps.toLocaleString();if(performance.now()-dreaming>9000)done();else wait(110,tick)}
 wait(900,tick)
 function done(){
  if(active!=='dream')return
  active='woke';dreaming=0;stopTimers();floorV.classList.remove('sleeping');$('#line').classList.remove('hush');ac.clearRect(0,0,aura.width,aura.height)
  moves([[0,-6,3],[0,14,5],[0,3,1]],420)
  let next={'Test me now':readMind,'Dream again':dream,'Back to my mind':open}
  if(!ok||steps<200){arena();panel('Morning.',ok?'That was too short to learn anything.':'I dreamt about you. Play 24 rounds of Read my mind and I can learn in my sleep too.',next);return}
  let after=reader.score(reader.net0)[0],t=n-cut,better=after>before
  arena('<div class="night"><div><b>'+Math.round(before/t*100)+'%</b><span>before sleep</span></div><i>→</i><div class="'+(better?'up':'')+'"><b>'+Math.round(after/t*100)+'%</b><span>after</span></div></div>')
  if(better){reader.net=reader.net0;reader.net0=null;for(let i=0;i<200;i++){let q=Math.floor(Math.random()*n);reader.net.learn(reader.input(reader.past.slice(0,q),reader.hits.slice(0,q)),[reader.past[q]],.002)}store()}
  panel(better?'I woke up smarter.':'That dream didn’t help.',better?'I called '+after+' of '+t+' moves I’d kept hidden from myself, up from '+before+'. Keeping the new brain.':'It scored '+after+' of '+t+' on hidden moves, against '+before+' before. I threw it away and kept my old brain.',next)
 }
}
function stepDream(now){
 let W=aura.width,H=aura.height,d=W/floorV.clientWidth,cx=(.5+studio.X)*W,cy=.36*H;ac.clearRect(0,0,W,H)
 if(motes.length<13&&now-(motes.t||0)>420){motes.t=now
  let bag=[];if(reader.past.length)bag.push('c','c');if(paths.length)bag.push('p','p');if(mem.taught?.length)bag.push('w')
  let k=bag[Math.floor(Math.random()*bag.length)],side=motes.n=-(motes.n||1),m={k,t:now,a:side*(.5+Math.random()*.9),s:.7+Math.random()*.7}
  if(k==='c'){let i=Math.floor(Math.random()*Math.max(1,reader.past.length-4));m.text=reader.past.slice(i,i+4).map(v=>v?'→':'←').join(' ');m.hot=reader.hits[i]}
  if(k==='p'){let p=paths[Math.floor(Math.random()*paths.length)],i=Math.floor(Math.random()*Math.max(1,p.length-90));m.p=p.slice(i,i+90)}
  if(k==='w')m.text=mem.taught[Math.floor(Math.random()*mem.taught.length)].text
  motes.push(m)}
 for(let m of motes.slice()){let u=(now-m.t)/5200;if(u>1){motes.splice(motes.indexOf(m),1);continue}
  let r=(.08+.42*u)*Math.min(W,H*1.3),x=clampV(cx+Math.sin(m.a)*r*1.35,.12*W,.88*W),y=clampV(cy-Math.cos(m.a)*r*.8+Math.sin(u*7+m.a)*6*d,.1*H,.8*H),al=Math.min(1,u*5)*(1-u)*1.3
  ac.save();ac.globalAlpha=Math.min(1,al);ac.translate(x,y);ac.rotate(Math.sin(u*4+m.a)*.12);ac.shadowBlur=14*d;ac.shadowColor=m.hot?'#ff7a35':'#59c8ff';ac.fillStyle=ac.strokeStyle=m.hot?'#ffc7a6':'#d3f1ff'
  if(m.text){ac.font='600 '+18*m.s*d+'px I,sans-serif';ac.textAlign='center';ac.fillText(m.text,0,0)}
  if(m.p){let q=m.p,ax=q.reduce((a,v)=>a+v[0],0)/q.length,ay=q.reduce((a,v)=>a+v[1],0)/q.length,e=Math.floor(q.length*Math.min(1,u*2.2));ac.lineWidth=2.4*d;ac.lineCap=ac.lineJoin='round';ac.beginPath();for(let i=0;i<e;i++)ac.lineTo((q[i][0]-ax)*W*.36*m.s,(q[i][1]-ay)*H*.36*m.s);ac.stroke()}
  ac.restore()}
}

// ---------- frame ----------
function frame(now){
 let dt=Math.min(270,now-lastF);lastF=now
 let k=studio.xray+(xrTarget-studio.xray)*(still?1:1-Math.exp(-dt/140));studio.xray=Math.abs(k-xrTarget)<.004?xrTarget:k
 if(!studio.gpu)bot.style.opacity=1-.5*studio.xray
 glass.style.opacity=1-.35*studio.xray
 let w=Math.round(floorV.clientWidth*Math.min(2,devicePixelRatio||1)),h=Math.round(floorV.clientHeight*Math.min(2,devicePixelRatio||1));if(aura.width!==w||aura.height!==h){aura.width=w;aura.height=h}
 if(active==='future')stepFuture(now,dt)
 if(active==='see')stepCam(now)
 if(active==='dream')stepDream(now)
 if(graph&&xrTarget&&!still&&now-pulse>2600&&active!=='future')pulse=now
 drawBrain(now)
}
function leave(){
 if(active)store();stopCam();stopMic();window.speechSynthesis?.cancel();active='';queue=0;spokeMic=false;dreaming=0;studio.turnTo=null;studio.heading=((studio.heading+180)%360+360)%360-180
 pad.classList.remove('chat','read');floorV.classList.remove('near');$('#line').classList.remove('hush');xray(false);ac.clearRect(0,0,aura.width,aura.height)
}
reader.predict()
studio.mind={open,leave,frame,point,up,hear,get active(){return active},understand,plan}
fireNet(reader.net)
$('#mindLink').onclick=()=>{meet();tab(5)}
if(location.hash==='#mind'){meet();tab(5)}
})()

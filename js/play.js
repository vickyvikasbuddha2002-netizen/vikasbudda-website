const doc=document
function el(t,c,v){let a=doc.createElement(t);if(c)a.className=c;if(v)a.textContent=v;return a}
  function fig(key) { var f = (window.FIGS || {})[key]; if (!f) return null; var e = el('figure', 'fig'), s = el('div', 'fig-scroll'); s.innerHTML = f.svg; e.appendChild(s); var c = el('figcaption'); c.appendChild(el('b', '', f.caption[0])); c.appendChild(doc.createTextNode(f.caption[1] || '')); e.appendChild(c); return e; }
  function inl(t, n) { String(t).split(/(`[^`]+`|[*][*].+?[*][*])/).forEach(function (p) { if (p.length > 2 && p[0] === '`' && p[p.length - 1] === '`') n.appendChild(el('code', '', p.slice(1, -1))); else if(p.startsWith('**')) n.appendChild(el('strong','',p.slice(2,-2))); else if (p) n.appendChild(doc.createTextNode(p)); }); }
  function renderBody(text, T) {
    String(text || '').replace(/\r\n/g, '\n').split(/\n{2,}/).forEach(function (blk) {
      var L = blk.split('\n').filter(function (l) { return l.trim(); }); if (!L.length) return;
      var fm = L.length === 1 && L[0].trim().match(/^\[fig:([a-z0-9-]+)\]$/); if (fm) { var f = fig(fm[1]); if (f) T.appendChild(f); return; }
      if (L.length > 1 && L.every(function (l) { return l.trim()[0] === '|'; })) {
        var rows = L.map(function (l) { return l.trim().replace(/^\|/, '').replace(/\|$/, '').split('|').map(function (c) { return c.trim(); }); }).filter(function (c) { return !c.every(function (x) { return /^:?-{2,}:?$/.test(x); }); });
        var w = el('div', 'table-wrap'), tb = el('table', 'data-table'), th = el('thead'), hr = el('tr'); rows[0].forEach(function (c) { var h = el('th'); inl(c, h); hr.appendChild(h); }); th.appendChild(hr); tb.appendChild(th);
        var bd = el('tbody'); rows.slice(1).forEach(function (r) { var tr = el('tr'); r.forEach(function (c) { var td = el('td'); inl(c, td); tr.appendChild(td); }); bd.appendChild(tr); }); tb.appendChild(bd); w.appendChild(tb); T.appendChild(w); return;
      }
      if (L.every(function (l) { return /^\s*[-*]\s+/.test(l); })) { var ul = el('ul'); L.forEach(function (l) { var li = el('li'); inl(l.replace(/^\s*[-*]\s+/, ''), li); ul.appendChild(li); }); T.appendChild(ul); return; }
      if (/^\s*#{2,3}\s+/.test(L[0])) { T.appendChild(el('h3', '', L[0].replace(/^\s*#{2,3}\s+/, ''))); L.slice(1).forEach(function (l) { var p = el('p'); inl(l, p); T.appendChild(p); }); return; }
      var p = el('p'); inl(L.join(' '), p); T.appendChild(p);
    });
  }
  var y = $('#year'); if (y) y.textContent = new Date().getFullYear();
let expanded=false
function filterNotes(){
 let q=$('#search').value.trim().toLowerCase(),count=0
 all('.note').forEach((b,i)=>{let n=notes[i];b.hidden=![n.title,n.topic,n.summary,n.body].join(' ').toLowerCase().includes(q)||(++count>4&&!expanded&&!q)})
 $('#more').hidden=!!q;$('#more').textContent=expanded?'Show fewer notes':'Show all '+notes.length+' notes';$('#empty').hidden=!!count
}
$('#search').oninput=filterNotes;$('#more').onclick=()=>{expanded=!expanded;filterNotes()};filterNotes()
const mm=x=>x.toFixed(3)+' mm'
function check(){
 let d=+$('#diameter').value,r=+$('#offset').value,a=.1+d-10,valid=d>=10&&d<=10.2
 $('#dv').textContent=mm(d);$('#ov').textContent=mm(r);$('#zone').setAttribute('r',valid?a*230:0);$('#measured').setAttribute('cx',150+r*460)
 $('#verdict').textContent=!valid?'Fail · hole size':2*r<=a+1e-8?'Pass · inside the zone':'Fail · outside the zone'
 $('#math').textContent=valid?'Position error = 2 × radial offset = '+mm(2*r)+'. Allowed diameter = 0.100 mm + '+mm(d-10)+' bonus = '+mm(a)+'.':'Check size first. Bonus tolerance cannot rescue an out-of-size hole.'
}
$('#diameter').oninput=$('#offset').oninput=check;$('#challenge').onclick=()=>{$('#diameter').value=10.02;$('#offset').value=.075;check()};check()
all('[data-topic]').forEach(b=>b.onclick=()=>{
 const mode=b.dataset.topic,fit=mode==='fit',bend=mode==='bend',box=$('#other')
 let close=b.ariaExpanded==='true';all('[data-topic]').forEach(a=>a.ariaExpanded=String(!close&&a===b))
 $('#fit').hidden=!fit||close;box.hidden=fit||close;if(close)return
 if(!fit){
 box.innerHTML=bend?'<h3>Follow the neutral axis.</h3><p>Two straight sections measure 40 and 25 mm to their bend tangencies. Add the arc length along the neutral axis. The K-factor locates that axis as a fraction of thickness from the inside face.</p>':'<h3>Check the tightest assembly.</h3><p>Two 10 mm blocks share a slot. The smallest gap combines the smallest slot with both blocks at their largest. Assume independent limits and perfectly flat, parallel faces.</p>'
 let fields=bend?[['Bend angle from flat (°)',15,150,5,90],['Inside radius (mm)',1,8,.25,2],['Thickness (mm)',.5,4,.1,1.5],['K-factor',.25,.5,.01,.4]]:[['Slot width (mm)',20,21,.01,20.3],['Slot ± (mm)',0,.3,.01,.1],['Each block ± (mm)',0,.2,.01,.12]]
 fields.forEach(([n,l,h,s,v])=>box.insertAdjacentHTML('beforeend','<label>'+n+' <b></b><input type="range" min="'+l+'" max="'+h+'" step="'+s+'" value="'+v+'"></label>'))
 box.insertAdjacentHTML('beforeend','<h3></h3><p></p>')
 box.oninput=()=>{let [a,r,t,k]=all('#other input').map(i=>{i.previousElementSibling.textContent=i.value;return +i.value}),x=bend?a*Math.PI/180*(r+k*t):a-r-20-2*t
 box.querySelector('h3:last-of-type').textContent=bend?'Blank length · '+mm(65+x):'Minimum gap · '+mm(Math.abs(x)<1e-8?0:x)
 box.lastChild.textContent=bend?'Bend allowance = angle in radians × (radius + K × thickness) = '+mm(x)+'. Add 65 mm of straight length. Verify K with a test bend using the intended tooling.':'Minimum gap = '+a+' − '+r+' − 2 × (10 + '+t+'). '+(x>1e-8?'Positive clearance throughout the tolerance range.':x< -1e-8?'Interference is possible. Try increasing slot width or tightening the block tolerance.':'Line-to-line contact is possible.')}
 box.oninput()}
 ;(fit?$('#fit'):box).scrollIntoView({block:'nearest'})
})
const play=$('#play'),unit=$('#unit'),screen2=$('#lcd'),ctx=screen2.getContext('2d'),faces='Awake|Happy|Curious|Sleepy|Asleep|Surprised|Wink|Grumpy|Suspicious|Focused|Delighted|Love|Starstruck|Dizzy|Confused|Sad|Laughing|Shy|Excited|Scanning|Low power|Charging|Listening|Thinking|Party|Determined|Peekaboo|Chilly|Overheated|Victory'.split('|')
let mood=0,x=0,z=0,fx=0,fz=0,born=0,raf,mode=0,timers=[],audio,muted=true,lastTouch=0
function beep(p=560){if(!audio||muted)return;let osc=audio.createOscillator(),g=audio.createGain();osc.connect(g);g.connect(audio.destination);osc.frequency.value=p;let now=audio.currentTime;g.gain.setValueAtTime(.04,now);g.gain.exponentialRampToValueAtTime(.0001,now+.21);osc.start();osc.stop(now+.23)}
$('#sound').onclick=()=>{audio??=new AudioContext();audio.resume();muted=!muted;$('#sound').textContent=muted?'Sound off':'Sound on';beep()}
const still=matchMedia('(prefers-reduced-motion:reduce)').matches
function face(i){
 if(!still&&(i===11||i===29||i===10)&&floorV.dataset.signal!=='go')burst(i)
 floorV.classList.toggle('sleeping',i===4);mood=i;born=performance.now();$('#state').textContent=faces[i];beep(330+i*21);all('#choices button').forEach(b=>b.classList.toggle('on',b.textContent===faces[i]))}
function paint(now){
 if(!play.open)return
 raf=requestAnimationFrame(paint);tickRig(now)
 let i=mood,t=still?.45:(now-born)/1000,w=Math.sin(t*6),dance=i===24,sl=i===4
 let X=sl?0:fx*18+(i===19?21*Math.sin(t*3):0),Y=fz*25
 ctx.clearRect(0,0,640,300)
 let color=[7,20,28].includes(i)?'#ff683e':[11,17].includes(i)?'#ff8dbd':[21,29].includes(i)?'#71ffbe':[12,14].includes(i)?'#ffce67':dance?'hsl('+t*142+' 95% 74%)':'#cbebff'
 for(let side of [-1,1]){
 ctx.save();ctx.translate(320+side*200.784314+X*.55,150+Y);ctx.scale(side,1)
 ctx.strokeStyle=ctx.fillStyle=ctx.shadowColor=color;ctx.shadowBlur=15;ctx.lineWidth=23;ctx.lineCap='round';ctx.lineJoin='round'
 const rect=(a,b,r=23)=>{ctx.beginPath();ctx.roundRect(-a/2,-b/2,a,b,r);ctx.fill()},path=(...p)=>{ctx.beginPath();for(let j=0;j<p.length;j+=2)ctx.lineTo(p[j],p[j+1]);ctx.stroke()}
 let phase=t%5.6,blink=still?1:1-.96*Math.pow(Math.max(0,Math.cos((phase-2.4)*11)),2)*(Math.abs(phase-2.4)<.15?1:0)
 let breathe=still?0:Math.sin(t*2.8+side*.19)
 ctx.translate(0,(i===0?0:breathe*3)+(i===3?Math.sin(t*3)*12:0))
 ctx.scale(1+.025*breathe,1-.02*breathe)
 if(i===6&&side===1&&t>.52)ctx.scale(1,Math.min(8,1+32*(t-.52)))
 let enter=Math.min(1,t*5)
 ctx.scale(1,blink*(still?1:.16+.84*(1-Math.pow(1-enter,3))+.1*Math.sin(enter*Math.PI)))
 if([1,10,15,16,17].includes(i)){
 ctx.beginPath();ctx.moveTo(-51,12);ctx.quadraticCurveTo(0,i===15?83:i===16?-96:-59,51,12);ctx.stroke()
 if(i===17)path(42,49,66,39);if(i===10)path(-35,49,35,49)
 }else if(i===11||i===12){
 const pulse=1+.085*Math.sin(t*6);ctx.scale(pulse,pulse)
 ctx.beginPath()
 if(i===11){ctx.moveTo(0,91);ctx.bezierCurveTo(-164,-20,-58,-132,0,-62);ctx.bezierCurveTo(58,-132,164,-20,0,91)}
 else{ctx.rotate(Math.sin(t*2)*.23);for(let j=0;j<10;j++){let a=j*Math.PI/5-Math.PI/2,r=j%2?49:98;ctx.lineTo(r*Math.cos(a),r*Math.sin(a))}}
 ctx.fill();ctx.shadowBlur=0;ctx.fillStyle='#ffffffb0';ctx.beginPath();ctx.ellipse(-35,-30,11,18,.6,0,7);ctx.fill()}
 else if(i===13){ctx.beginPath();for(let j=0;j<15;j+=.1)ctx.lineTo(j*4*Math.cos(j+t*4),j*4*Math.sin(j+t*4));ctx.stroke()}
 else if(i===29||i===18){path(37,-54,-28,0,37,54);if(i===29)path(85,-43,34,0,85,43)}
 else if(i===14&&side===1){ctx.font='bold 148px sans-serif';ctx.textAlign='center';ctx.fillText('?',0,52)}
 else if(i===21||i===20){ctx.lineWidth=11;ctx.strokeRect(-66,-34,132,68);ctx.fillRect(-55,-23,i===20?16:10+100*(t%2)/2,46)}
 else if(i===23){for(let k=-1;k<=1;k++){ctx.save();ctx.translate(k*46,17*Math.sin(t*7+k));rect(24,24);ctx.restore()}}
 else if(i===28)path(-63,16,-35,-24,-5,16,24,-24,57,16)
 else if(i===24||i===22){for(let k=-2;k<=2;k++){ctx.save();ctx.translate(27*k,0);rect(17,75+55*Math.sin(t*10+k*2));ctx.restore()}}
 else if(i===27){path(-52,-32,52,32);path(-52,32,52,-32)}
 else if(i===5){ctx.beginPath();ctx.arc(0,0,61,0,7);ctx.stroke()}
 else{
 if(i===7||i===25)ctx.rotate(-.39);if(i===8)ctx.rotate(.18)
 let h=sl||i===6&&side===1?14:i===3?38+18*w:i===26?14+90*Math.max(0,still?0:w):i===8?side===1?26:57:i===9?35:i===7?54:i===25?24:i===19?121:i===2?137+side*22:164.7541
 let ww=i===19?36:i===9?184:210.19608
 let grad=ctx.createLinearGradient(0,-h*.5,0,h*.5)
 grad.addColorStop(0,'#f3ffff');grad.addColorStop(.46,color);grad.addColorStop(1,i===7?'#ff5030':'#7acaed')
 ctx.fillStyle=grad;rect(ww,h,Math.min(32,h*.42))
 if(h>80&&i!==19){ctx.save();ctx.clip();ctx.shadowBlur=0;ctx.fillStyle='#ffffff42';ctx.rotate(-.26);ctx.fillRect((t*145)%680-340,-115,24,230);ctx.restore()}
 }
 ctx.restore()
 }
 drawFeature(now);drawEyes();studio.mind?.frame(now)
}
function stopTimers(){timers.forEach(clearTimeout);timers=[]}
function later(fn,delay){timers.push(setTimeout(fn,delay))}
function panel(title,hint,actions){
 $('#line').textContent=title;$('#hint').textContent=hint;$('#choices').replaceChildren()
 for(let [name,fn] of Object.entries(actions)){let b=el('button','',name);b.onclick=fn;$('#choices').append(b)}
}
function sequence(a,ms=700){stopTimers();face(a[0]);a.slice(1).forEach((v,j)=>later(()=>face(v),ms*(j+1)))}
function again(title,hint,fn){stopTimers();studio.screen=null;panel(title,hint,{'Play again':fn,'All activities':()=>tab(1)})}
function memory(){
 let a=[];x=z=0
 function round(){
 a.push(Math.floor(Math.random()*3));panel('Round '+a.length,'Watch where I look. Repeat the order.',{});face(9)
 a.forEach((v,j)=>{later(()=>{x=(v-1)*1.14;z=v===1?-1:0;say(['← Left','↑ Up','Right →'][v]);lastTouch=performance.now();beep(300+v*170)},500+950*j);later(()=>{x=z=0;say("")},1150+950*j)})
 later(()=>{let k=0;face(2);panel('Your turn','Repeat the sequence.',Object.fromEntries(['← Left','↑ Up','Right →'].map((n,v)=>[n,()=>{beep(300+v*170);if(a[k++]!==v){face(13);again('Almost!','It was '+a.map(q=>['left','up','right'][q]).join(' · '),memory)}else if(k===a.length){face(29);again('You got it!','Completed '+a.length+' moves.',memory);$('#choices button').textContent='Next round';$('#choices button').onclick=round}}])))},500+950*a.length)}
 round()
}
function peek(){face(26);panel('Where did you go?','Wait until my eyes close, then reveal yourself.',{'Here I am':()=>{let hit=still||Math.sin((performance.now()-born)*.006)<0;face(hit?5:6);again(hit?'You surprised me!':'I saw you!','Try catching me mid-blink.',peek)}})}
function focusTime(){face(9);panel('Focus together','Keep this window open. I’ll celebrate when time is up.',Object.fromEntries([1,5,25].map(n=>[n+' min',()=>{let end=Date.now()+n*60000;panel('Ready','Focus session',{'Stop':()=>tab(1)});function tick(){let left=Math.ceil((end-Date.now())/1000);if(left<=0){face(29);again('Time’s up!','Take a short break.',focusTime);return}$('#line').textContent=Math.floor(left/60)+':'+String(left%60).padStart(2,'0');studio.screen={timer:true,text:$('#line').textContent,start:0};later(tick,250)}tick()}])))}
const floorV=$('#floor'),aim=$('#target'),bot=$('#cadBot'),glass=$('#glass'),bc=bot.getContext('2d'),gc=glass.getContext('2d'),feedback=$('#feedback')
const clampV=(a,l,h)=>Math.max(l,Math.min(a,h)),N=innerWidth<700?480:680
for(const canvas of [bot,glass])canvas.width=canvas.height=N
let engine,busy=false,projected,pan=0,pitch=0,goalA=0,goalB=0,lastFrame=0,lastSend=0,action='',tapGame=null,pointer=null,hold,gesture=0,showcase=[],record=[],best=0,session=0
function statusV(message){feedback.textContent=message}
async function loadRig(){
 if(engine||studio.gpu||studio.loading)return
 studio.loading=true
 try{if(await gpuRig())return}catch{studio.gpu=null;$('#gpu').hidden=true}
 finally{studio.loading=false}
 const failed=()=>{$('#angles').textContent='Model unavailable';statusV('Reopen VIX to retry the model.');engine?.terminate();engine=null;busy=false}
 try{
 engine=new Worker('js/rig.js')
 engine.onerror=failed
 engine.onmessage=({data})=>{
 busy=false;if(data.failed)return failed()
 projected=data
 bc.putImageData(new ImageData(data.pixels,N,N),0,0)
 $('#angles').textContent='PAN '+Math.round(data.a)+'°   TILT '+Math.round(data.b)+'°'
 drawEyes()
 }
 busy=true;engine.postMessage({w:N,a:pan,b:pitch})
 }catch{failed()}
}
function drawEyes(){
 if(!projected)return
 gc.setTransform(1,0,0,1,0,0);gc.clearRect(0,0,N,N)
 if(Math.abs(projected.a+(projected.yaw||0))>83)return
 gc.setTransform(...projected.matrix)
 gc.globalAlpha=clampV((83-Math.abs(projected.a+(projected.yaw||0)))/12,0,1)
 gc.drawImage(screen2,-20.4,-12.2,40.8,24.4)
 gc.globalAlpha=1
}
function tickRig(now){
 const dt=Math.min(.15,(now-lastFrame)/1000);lastFrame=now;driveStep(dt,now)
 let t=(now-born)/1000,manual=mode===2,active=now-lastTouch<2100
 if(!active&&!manual&&!pointer){x=z=0;aim.hidden=true}
 let A=manual?goalA:x*48,B=manual?goalB:-z*(z>0?15:20)
 if(!manual&&mode===0){
 if(mood===4){A=0;B=-15}
 else if(!active&&!pointer&&!still){
 if(mood===24){A=31*Math.sin(4.7*t);B=4+11*Math.sin(9.4*t)}
 else if(mood===19){A=59*Math.sin(2.5*t);B=4}
 else if([1,6,29,16].includes(mood)&&t<1.45){B=4+11*Math.sin(t*9);A=0}
 else if(t>7){A=13*Math.sin(t*.86);B=4+3*Math.sin(t*1.3)}
 }
 }
 if(mode===1&&!still&&mood===24){A=30*Math.sin(t*5);B=5+10*Math.sin(10*t)}
 if(mode===1&&mood===19)A=50*Math.sin(t*4)
 if(action==='trick'||action==='routine'||mode===5){A=goalA;B=goalB}
 if(studio.move){A=-studio.heading*.62;B=-8}
 if(studio.screen?.text&&!studio.screen.timer)B=-9+21*Math.sin(Math.min(1,(now-studio.screen.start)/460)*Math.PI)
 if(mode===1&&mood===26)B=-4+6*Math.cos(t*6)
 if(mode===3&&mood===4)B=-13
 if(mode===0&&t>18&&!active&&!pointer&&!action&&mood===0&&!still){face(3);later(()=>{if(!pointer&&performance.now()-lastTouch>2000&&mode===0&&mood===3)face(4)},2800)}
 A=clampV(A,-90,90);B=clampV(B,-15,20)
 let step=(v,d,s)=>Math.abs(d-v)<.1?d:v+clampV((d-v)*(1-Math.exp(-dt*13)),-dt*s,dt*s)
 pan=step(pan,A,170);pitch=step(pitch,B,100)
 fx=clampV((A-pan)/24+pan/110,-1,1);fz=clampV((pitch-B)/16-pitch/50,-1,1)
 if(studio.gpu){
 studio.gpu(pan,pitch,studio.heading)
 let angles='PAN '+Math.round(pan)+'°   TILT '+Math.round(pitch)+'°'
 if($('#angles').textContent!==angles)$('#angles').textContent=angles
 }
 if(engine&&!busy&&(!projected||Math.abs(studio.heading-projected.yaw)>.1||Math.abs(pan-projected.a)>.08||Math.abs(pitch-projected.b)>.08)){
 busy=true;lastSend=now;engine.postMessage({a:pan,b:pitch,yaw:studio.heading})
 }
}
function resetStage(){
 floorV.classList.remove('dueling','sleeping');
 clearTrip();studio.screen=null;arena();$('#choices').classList.remove('hands')
 stopTimers();clearTimeout(hold);tapGame=null;action='';x=z=goalA=goalB=lastTouch=0;pointer=null;aim.hidden=true;floorV.dataset.signal='';statusV('')
}
function trick(name,steps,ms=650){
 resetStage();action='trick';statusV(name)
 steps.forEach(([a,b,f],j)=>later(()=>{goalA=a;goalB=b;face(f)},ms*j))
 later(()=>{action='';statusV('');face(0)},ms*steps.length)
}
function pat(head){
 if(mood===4){resetStage();sequence([3,5,1],550);statusV('I’m awake.');return}
 if(head)trick('That got my attention.',[[0,14,5],[10,3,6],[0,8,11]],520)
 else trick('Hey, that tickles!',[[-14,-9,5],[16,6,16],[-10,-8,16],[0,3,10]],350)
}
function nap(){resetStage();sequence([3,4],750);statusV('Tap my face to wake me.')}
function tab(i){
 session++;studio.mind?.leave();resetStage();mode=i;floorV.dataset.mode=i;$('#pilot').hidden=i!==2
 all('#tabs button').forEach((b,j)=>{let active=[0,5,1,4,2,3][j]===i;b.classList.toggle('on',active);b.setAttribute('aria-pressed',active)})
 $('#choices').className=i===3?'faces':''
 if(i===0){
 panel('Hey, I’m VIX.','Tap the desk to call me over. Pat my head, tickle my chest or hold my head for a nap.',{
 'Say hello':()=>trick('Hello there.',[[-22,6,2],[0,15,5],[0,-7,6],[0,9,1]],450),
 'Yes or no?':()=>Math.random()<.5?trick('Yes.',[[0,15,1],[0,-13,1],[0,15,1],[0,-12,1],[0,5,10]],320):trick('No.',[[-32,2,8],[32,2,8],[-32,2,8],[0,2,6]],440),
 'High five':()=>{resetStage();face(9);statusV('Tap my face for a high five.');tapGame=()=>trick('Nice one!',[[0,17,5],[0,-8,18],[0,8,29]],400)},
 'Dance':()=>trick('Follow the beat.',[[-34,12,24],[0,-10,18],[34,10,24],[0,-10,18],[-32,14,24],[32,5,24],[0,10,29]],440),
 'Nap time':nap,'Play a game':()=>tab(1)});face(0)
 }
 if(i===4)drive()
 if(i===5)studio.mind.open()
 if(i===1){panel('Your move.','Choose a challenge. Watch my eyes and my head for the cue.',{'Quick draw':reaction,'Copy my gaze':memory,'Rock, paper, scissors':handGame,'Play peekaboo':peek,'Power run':()=>{tab(4);powerRun()},'Dance studio':music,'Focus timer':focusTime});face(2)}
 if(i===2){
 panel('Direct my gaze.','Drag on VIX or use the sliders. Save up to eight poses, then play your own sequence.',{
 'Save pose':()=>{if(record.length===8)return statusV('Eight poses saved. Play or clear the sequence.');record.push([goalA,goalB]);beep(670);saved()},
 'Play sequence':routine,'Centre':()=>{stopTimers();action='';setPose(0,0);face(0);saved()},
 'Clear poses':()=>{stopTimers();action='';record=[];saved();face(0)}})
 setPose(0,0);saved();face(0)
 }
 if(i===3){panel('30 expressions.','Pick an expression, then drag across VIX to guide its gaze.',Object.fromEntries(faces.map((n,j)=>[n,()=>face(j)])));face(0)}
 $('#desk').scrollTop=0
}
function saved(){statusV(record.length?record.length+' / 8 saved  ·  '+record.map(([a,b])=>a+'°/'+b+'°').join('  '):'Pan ±90°   ·   Tilt −15° to +20°')}
function setPose(a,b){goalA=Math.round(clampV(a,-90,90));goalB=Math.round(clampV(b,-15,20));$('#pan').value=goalA;$('#pitch').value=goalB;all('#pilot output').forEach((el,j)=>el.textContent=(j?goalB:goalA)+'°')}
for(let input of all('#pilot input'))input.oninput=()=>{stopTimers();action='';setPose(+$('#pan').value,+$('#pitch').value);saved()}
function routine(){
 if(!record.length)return statusV('Move the head, then save a pose first.')
 stopTimers();action='routine'
 let list=record.slice()
 list.forEach(([a,b],j)=>later(()=>{setPose(a,b);face([2,6,9,1][j%4]);statusV('Playing pose '+(j+1)+' of '+list.length)},1550*j))
 later(()=>{action='';face(0);saved()},1550*list.length)
}
function reaction(){
 resetStage();let start=0,round=0,score=[]
 function ready(){
 start=0;floorV.dataset.signal='wait';face(9)
 panel('Wait for green.','When my eyes turn green, tap me as fast as you can. Three rounds.',{'Tap VIX':respond,'Exit game':()=>tab(1)})
 statusV('Round '+(round+1)+' / 3');tapGame=respond
 later(()=>{floorV.dataset.signal='go';face(29);$('#line').textContent='Tap now!';start=performance.now()},1300+Math.random()*2200)
 }
 function respond(){
 if(tapGame!==respond)return
 let ms=Math.round(performance.now()-start)
 tapGame=null;floorV.dataset.signal='';stopTimers()
 if(!start){face(8);again('Too soon!','Wait for the green eyes.',reaction);statusV('');return}
 score.push(ms);round++;face(10)
 if(round===3){
 let avg=Math.round(score.reduce((a,b)=>a+b)/3);best=best?Math.min(best,avg):avg
 again(avg+' ms average',score.join(' · ')+' ms',reaction);statusV('Session best · '+best+' ms')
 }else{panel(ms+' ms','Get ready for the next round.',{});later(ready,1100)}
 }
 ready()
}
all('#tabs button').forEach((b,i)=>b.onclick=()=>tab([0,5,1,4,2,3][i]))
function track(e){
 let r=floorV.getBoundingClientRect(),X=(e.clientX-r.left)/r.width,Y=(e.clientY-r.top)/r.height
 if(mode===5){studio.mind.point(X,Y);return}
 if(mode===4){if(pointer&&!studio.token&&performance.now()-studio.lastGo>70)go(X-.5,(Y-.68)/.62);return}
 if(mode===1||tapGame||mood===4&&mode===0)return
 if(mode===2&&!pointer)return
 if(pointer&&action){stopTimers();action=''}
 if(action)return
 x=clampV((X-.5)*2.4,-1,1);z=clampV((Y-.36)*2.9,-1,1);lastTouch=performance.now()
 if(mode===2)setPose(90*x,-z*(z>0?15:20))
 aim.hidden=false;aim.style.left=100*X+'%';aim.style.top=100*Y+'%'
}
floorV.onpointerdown=e=>{
 if(pointer||!e.isPrimary)return
 let r=unit.getBoundingClientRect(),h=(e.clientY-r.top)/r.height
 pointer={id:e.pointerId,x:e.clientX,y:e.clientY,head:h<.5,moved:false};floorV.setPointerCapture(e.pointerId)
 if(tapGame){let fn=tapGame;pointer.moved=true;fn(e);return}
 if(mode===5){pointer.moved=true;track(e);return}
 if(mode===4){pointer.moved=true;studio.lastGo=0;track(e);return}
 if(mode===0&&(e.clientX<r.left+r.width*.19||e.clientX>r.right-r.width*.19||h>.9)&&h>.45){
 let box=floorV.getBoundingClientRect();pointer.moved=true
 if(mood!==4){stopTimers();action='';face(2);destination((e.clientX-box.left)/box.width-.5,((e.clientY-box.top)/box.height-.68)/.62,()=>face(1))}
 return}
 if(mode===0&&pointer.head&&h>.06&&mood!==4)hold=setTimeout(()=>{if(pointer&&!pointer.moved)nap()},680)
 if(mode===2)track(e)
}
floorV.onpointermove=e=>{
 if(pointer&&pointer.id!==e.pointerId)return
 if(pointer&&Math.hypot(pointer.x-e.clientX,pointer.y-e.clientY)>7){pointer.moved=true;clearTimeout(hold)}
 if(pointer?.moved||!pointer&&e.pointerType==='mouse')track(e)
}
floorV.onpointerup=e=>{
 clearTimeout(hold);if(!pointer||e.pointerId!==pointer.id)return
 const p=pointer;pointer=null;aim.hidden=true
 if(mode===5)return studio.mind.up(e)
 if(!p.moved&&mode===0)pat(p.head)
}
floorV.onpointercancel=e=>{pointer=null;if(mode===5)studio.mind.up(e);clearTimeout(hold);aim.hidden=true}
floorV.onpointerleave=()=>{if(!pointer)aim.hidden=true}
function meet(){
 if(!play.open)play.showModal()
 tab(0);loadRig();cancelAnimationFrame(raf);lastFrame=performance.now();paint(lastFrame)
 if(!still)trick('Try dragging left and right.',[[-16,5,2],[0,10,6],[0,3,1]],480)
}
play.onclose=()=>{studio.mind?.leave();resetStage();cancelAnimationFrame(raf);pan=pitch=0}
if(location.hash==='#play')meet()
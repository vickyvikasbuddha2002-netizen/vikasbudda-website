;(()=>{
const q=s=>document.querySelector(s),block=q('#build'),frame=q('#assembly'),run=q('#run'),fx=q('#fx')
const shots=[
[0,'Anatomy of VIX','Scroll to assemble 96 parts, from the drive tray to the display.'],
[2,'Seat the inserts','A heated tip seats the brass inserts in the tray. Their threads hold the motor clamps.'],
[5,'Clamp the motors','Two N20 motors drop into their saddles. M2 screws tighten the bridges over them.'],
[10,'Power the drive','The cell, driver and sensors fit above the motors. Each wheel turns independently.'],
[14,'Close the base','M3 × 8 screws secure the deck from below. The floor follows with its own fasteners.'],
[18.8,'Stack the pivot','The lower servo turns the carrier. The wide collar keeps the joint low.'],
[21.6,'Build the head','The second servo nods the head. The camera and audio boards share the space behind the LCD.'],
[25,'Secure the display','Fasten the carrier, then cover the screws with the mask, smoked window and bezel.'],
[30,'First light','The two-inch LCD wakes up. Pan turns the head and tilt sets the gaze.']]
function sound(kind){
 if(muted||!audio)return
 const a=audio,start=a.currentTime
 function tone(h,k,d,t,g,type='sine'){
 let o=a.createOscillator(),v=a.createGain(),s=start+t;o.type=type;o.frequency.setValueAtTime(h,s);o.frequency.exponentialRampToValueAtTime(k,s+d)
 v.gain.setValueAtTime(.0001,s);v.gain.exponentialRampToValueAtTime(g,s+.006);v.gain.exponentialRampToValueAtTime(.0001,s+d)
 o.connect(v);v.connect(a.destination);o.start(s);o.stop(s+d+.02)}
 function noise(f,d,vol){let b=a.createBuffer(1,Math.ceil(a.sampleRate*d),a.sampleRate),arr=b.getChannelData(0);for(let i=0;i<arr.length;i++)arr[i]=(Math.random()-.5)*vol*Math.sin(Math.PI*i/arr.length);let o=a.createBufferSource(),filter=a.createBiquadFilter();filter.type='bandpass';filter.frequency.value=f;o.buffer=b;o.connect(filter);filter.connect(a.destination);o.start()}
 if(kind==='press'){noise(4100,.38,.14);tone(480,170,.22,.13,.028)}
 if(kind==='drive'){tone(240,520,.48,0,.03,'triangle');noise(1250,.43,.16);for(let i=0;i<6;i++)tone(1580,390,.043,i*.068,.024);tone(315,80,.12,.43,.11)}
 if(kind==='land'){tone(150,55,.18,0,.13);tone(920,370,.07,.009,.036);noise(280,.08,.32)}
 if(kind==='water'){for(let i=0;i<5;i++)tone(280+75*i,670+148*i,.13,.087*i,.043);noise(740,.41,.13)}
 if(kind==='ready'){tone(554,554,.34,0,.045);tone(831,831,.45,.1,.045)}
}
window.labFX=sound
document.addEventListener('click',e=>{if(e.target.closest('.sfx'))fx.click();document.querySelectorAll('.sfx').forEach(b=>{b.textContent=muted?'Sound off':'Sound on';b.setAttribute('aria-pressed',!muted)})})
let on=false,ready=false,auto=false,p=0,prev=0,ix=-1,last=0,raf=0
function stop(){auto=false;run.textContent=p>.998?'Replay':'Play build'}
function loop(ms){
 raf=0;if(!on&&!auto)return
 const r=block.getBoundingClientRect(),span=r.height-q('#bench').clientHeight,dt=Math.min(.08,(ms-last)/1000);last=ms
 if(auto&&ready){p=Math.min(1,p+dt/20);scrollBy({top:r.top+p*span,behavior:'instant'});if(p>=1)stop()}
 else{let target=Math.min(1,Math.max(0,-r.top/span));p+=(target-p)*(1-Math.exp(-Math.min(1,(ms-(loop.prev||ms-16))/1000)*13));loop.prev=ms;if(Math.abs(p-target)<.0003)p=target}
 let t=p*32,k=shots.findLastIndex(a=>t>=a[0])
 if(ix!==k){ix=k;q('#step').textContent='VIX   /   0'+(k+1)+' — 09';q('#buildTitle').textContent=shots[k][1];q('#buildCopy').textContent=shots[k][2]}
 q('#bench i').style.transform='scaleX('+p+')'
 if(ready&&t!==prev){frame.contentWindow.postMessage({build:p},'*')
 if(prev>=0&&t-prev<1.5)for(let [when,kind] of [[3.76,'press'],[6.36,'land'],[8.57,'drive'],[13.25,'land'],[16.03,'drive'],[17.89,'land'],[18,'drive'],[21.2,'land'],[23,'press'],[27.12,'drive'],[29.95,'land'],[30.9,'ready']])if(prev<when&&t>=when)sound(kind)
 prev=t}
 if(!auto&&run.textContent!==(p>.998?"Replay":"Play build"))stop();raf=requestAnimationFrame(loop)}
function wake(){if(!raf)raf=requestAnimationFrame(loop)}
addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data==='prepared'){ready=true;frame.classList.add('loaded');prev=-1;frame.contentWindow.postMessage(on?'wake':'sleep','*');wake()}})
new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on){if(!frame.hasAttribute('src'))frame.src='vix.html#build';prev=-1;wake()}else stop();if(ready)frame.contentWindow.postMessage(on?'wake':'sleep','*')},{rootMargin:'400px'}).observe(block)
run.onclick=()=>{if(auto)return stop();if(p>.995)p=0;auto=true;run.textContent='Pause';wake()}
for(let evt of ['wheel','touchstart','keydown'])addEventListener(evt,e=>{if(e.target!==run)stop()},{passive:true})
q('#explode').onclick=()=>block.scrollIntoView({behavior:'smooth'})
})()

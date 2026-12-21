;(()=>{
const q=s=>document.querySelector(s),block=q('#build'),frame=q('#assembly'),run=q('#run'),fx=q('#fx')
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
 if(kind==='pour'){
 noise(1150,1.22,.13);noise(340,1.38,.22)
 for(let i=0;i<23;i++){let f=170+Math.random()*440;tone(f,f*1.88,.07+Math.random()*.12,i*.052,.018+Math.random()*.022)}
 for(let t of [.12,.54,.93])tone(125,295,.24,t,.054)
 }
 if(kind==='water'){for(let i=0;i<5;i++)tone(280+75*i,670+148*i,.13,.087*i,.043);noise(740,.41,.13)}
 if(kind==='ready'){tone(554,554,.34,0,.045);tone(831,831,.45,.1,.045)}
}
window.labFX=sound
document.addEventListener('click',e=>{if(e.target.closest('.sfx'))fx.click();document.querySelectorAll('.sfx').forEach(b=>{b.textContent=muted?'Sound off':'Sound on';b.setAttribute('aria-pressed',!muted)})})
const S=window.buildGuide,N=S.length,bench=q('#bench')
bench.querySelector('header').innerHTML='<span id="step"></span><button class="sfx">Sound off</button><button id="wires">Wiring</button>'
bench.querySelector('footer').innerHTML='<div class="how"><span id="operation"></span><h2 id="buildTitle"></h2><p id="buildCopy"></p></div><div class="transport"><div><button id="backStep" aria-label="Previous step">←</button><button id="go">Play</button><button id="nextStep" aria-label="Next step">→</button><button id="repeat">Replay</button><button id="speed">1×</button></div><select id="jump" aria-label="Select assembly step"></select><div><button id="cutaway">Focus</button><button id="turn">Angle</button><a href="vix.html">All parts ↗</a></div></div>'
const jump=q('#jump'),play=q('#go')
let sectionGroup
const chapters={0:'Drive and pan servo',39:'Cell tray and casters',53:'Body and electronics',80:'Floor and edge sensors',98:'Wheels and shaft locks',110:'Neck and pan joint',118:'Head and speaker',126:'Microphones and tilt',133:'ESP32 and LCD',149:'Tilt joint and review',153:'Harness routing',180:'Review'}
S.forEach((s,i)=>{if(chapters[i]){sectionGroup=document.createElement('optgroup');sectionGroup.label=chapters[i];jump.appendChild(sectionGroup)}sectionGroup.appendChild(new Option(String(i+1).padStart(2,'0')+'   '+s.title+'   '+s.ref,i))})
const picks=document.createElement('optgroup');picks.label='Quick access'
for(let i of [153,154,176,179,45,58,62,84,100,116,123,126,131,133,135,152])picks.appendChild(new Option('↳ '+S[i].title,'jump'+i))
q('#wires').onclick=()=>{cut=0;q('#cutaway').textContent='Focus';go(153)};picks.appendChild(new Option('Hydration Puck ↓','puck'));jump.prepend(picks);jump.value=0
let on=false,ready=false,playing=false,t=0,previous=-1,ix=-1,last=0,raf=0,rate=1,cut=0,angle=0,goal=null,once=false
function stop(){playing=false;once=false;goal=null;play.textContent='Play'}
function mark(){previous=-1;wake()}
function loop(ms){
 raf=0;if(!on&&!playing&&goal===null)return
 let r=block.getBoundingClientRect(),span=r.height-bench.clientHeight,dt=Math.min(.18,(ms-last)/1000);last=ms
 if(goal!==null){let gap=goal-t;t+=gap*(1-Math.exp(-dt*9));if(Math.abs(gap)<.012){t=goal;goal=null;loop.manual=true}}
 else if(playing&&ready){t+=dt*rate/6;if(t>=N-.045||once&&ix>=0&&t>=ix+.96){t=once?ix+.96:N-.045;loop.manual=true;stop()}}
 else if(!playing){let target=Math.min(N-.045,Math.max(0,-r.top/span*(N-.045)));t+=(target-t)*(1-Math.exp(-dt*10));if(Math.abs(t-target)<.005)t=target}
 if(goal!==null||playing||loop.manual){scrollBy({top:r.top+span*t/(N-.045),behavior:'instant'});loop.manual=false}
 const k=Math.min(N-1,Math.floor(t)),s=S[k]
 if(k!==ix){if(cut===1){cut=0;q('#cutaway').textContent='Focus'}ix=k;jump.value=k;q('#step').textContent='VIX  /  '+String(k+1).padStart(2,'0')+' OF '+N;q('#operation').textContent=s.tag+(s.ref?'    /    '+s.ref:'');q('#buildTitle').textContent=s.title;q('#buildCopy').textContent=s.note;q('#backStep').disabled=k===0;q('#nextStep').disabled=k===N-1}
 if(ready&&previous!==t){
 frame.contentWindow.postMessage({build:t,section:cut,az:[0,.85,-.85,1.8,3.14][angle],elv:angle===1?.28:angle===2?-.31:0},'*')
 if(previous>=0&&t>previous&&t-previous<.15){let drive=s.tag.startsWith('Drive'),press=s.tag.startsWith('Heat')
 if(previous<k+.45&&t>=k+.45&&(drive||press))sound(press?'press':'drive')
 if(previous<k+.81&&t>=k+.81&&(s.move||k===N-1))sound(k===N-1?'ready':'land')}
 previous=t}
 q('#bench i').style.transform='scaleX('+(t/N)+')'
 raf=requestAnimationFrame(loop)
}
function wake(){if(!raf)raf=requestAnimationFrame(loop)}
function go(k){stop();angle=0;goal=Math.max(0,Math.min(N-1,k))+.9;if(Math.abs(goal-t)>2)t=goal;loop.manual=true;mark()}
function single(k){stop();angle=0;t=Math.min(N-1,Math.max(0,k))+.015;playing=once=true;play.textContent='Pause';loop.manual=true;ix=-1;mark()}
q('#nextStep').onclick=()=>single(ix+1);q('#backStep').onclick=()=>single(ix-1);jump.onchange=()=>jump.value==='puck'?(stop(),jump.value=ix,q('#work').scrollIntoView()):go(+jump.value.replace("jump",""))
q('#cutaway').onclick=e=>{cut=(cut+1)%3;e.target.textContent=['Focus','Section','Solid'][cut];mark()}
q('#turn').onclick=()=>{angle=(angle+1)%5;mark()}
q('#speed').onclick=e=>{rate=rate===1?.5:rate===.5?2:1;e.target.textContent=rate+'×'}
play.onclick=()=>{if(playing)return stop();goal=null;if(t>=N-.15)t=0;playing=true;play.textContent='Pause';wake()}
q('#repeat').onclick=()=>{stop();t=ix+.01;playing=once=true;play.textContent='Pause';wake()}
addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data==='prepared'){ready=true;frame.classList.add('loaded');frame.contentWindow.postMessage(on?'wake':'sleep','*');mark()}})
new IntersectionObserver(([e])=>{on=e.isIntersecting;if(on){if(!frame.hasAttribute('src'))frame.src='vix.html#build';mark()}else stop();if(ready)frame.contentWindow.postMessage(on?'wake':'sleep','*')},{rootMargin:'260px'}).observe(block)
for(let evt of ['wheel','touchmove','keydown'])addEventListener(evt,e=>{if(e.target!==jump)stop()},{passive:true})
q('#explode').onclick=()=>block.scrollIntoView({behavior:'smooth'})
})()

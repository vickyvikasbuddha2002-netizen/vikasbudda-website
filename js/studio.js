const chapters=[[["Free body", 0], ["First contact", 8.48], ["Still free", 17.93], ["Second face", 26.57], ["End stop", 35.45], ["Order matters", 44.95], ["Your check", 54.42]], [["Two limits", 0], ["Square zone", 9.01], ["Worst corner", 18.1], ["Same reach", 27.77], ["Compare area", 38.3], ["A test point", 47.63], ["Choose by fit", 57.66]], [["Start with size", 0], ["Most material", 10.55], ["Base allowance", 20.73], ["Measure the hole", 31.32], ["Add the bonus", 40.28], ["Check the axis", 50.79], ["Check both limits", 59.69]], [["The missing length", 0], ["What stretches?", 9.26], ["Find the layer", 19.7], ["Neutral radius", 29.15], ["Bend allowance", 38.28], ["Flat length", 49.06], ["Before release", 59.64]], [["The problem", 0], ["Raise a request", 10.04], ["Assess impact", 20.79], ["Approve a change", 30.13], ["Set effectivity", 42.14], ["Release together", 52.84], ["Prove closure", 62.77]], [["One product", 0], ["Design structure", 9.69], ["Engineering view", 19.15], ["Production view", 29.81], ["Extra inputs", 38.29], ["Find the error", 48.29], ["Keep the link", 58.41]], [["Two jobs", 0], ["Read the callout", 10.04], ["Before tapping", 20.73], ["Leave room", 31.84], ["Check alignment", 42.64], ["Blind hole", 52.77], ["Final check", 62.52]], [["Read the load", 0], ["Build the layers", 10.5], ["Pull across layers", 20.55], ["Rotate the build", 29.16], ["Follow the path", 37.67], ["Find the hot spot", 47.36], ["Test the decision", 56.28]], [["Start at the title", 0], ["Material and finish", 10.27], ["Explain the shape", 21.59], ["Define the function", 31.7], ["Make it measurable", 41.57], ["Check the output", 53.43], ["Independent review", 65.19]]]
function addFilm(id){
 const base='films/'+id,section=document.createElement('div')
 section.className='filmstrip'
 section.innerHTML='<video controls playsinline preload="metadata" poster="'+base+'.jpg" src="'+base+'.mp4"><track default kind="subtitles" srclang="en" label="English" src="'+base+'.vtt"></video><div><span>English · 7 chapters</span><a download href="'+base+'.mp4">Save video ↓</a></div>'
 $('#body').append(section)
 let v=section.firstChild
 let nav=document.createElement('div');nav.className='jump'
 for(let [i,[title,t]] of chapters[id].entries()){
 let b=document.createElement('button');b.textContent=(i+1)+'  '+title
 b.onclick=()=>{v.currentTime=t+.04;v.play().catch(()=>{})};nav.append(b)
 }
 section.append(nav)
 v.ontimeupdate=()=>{let i=chapters[id].findLastIndex(q=>q[1]<=v.currentTime)
 if(nav.dataset.chapter!==String(i)){nav.dataset.chapter=i;Array.from(nav.children).forEach((b,j)=>b.classList.toggle('now',j===i));if(i>=0)nav.scrollLeft=Math.max(0,nav.children[i].offsetLeft-nav.offsetLeft-14)}}
 v.addEventListener('play',()=>document.dispatchEvent(new Event('filmplay')))
 $('#reader').onclose=()=>{v.pause();v.removeAttribute('src');v.load()}
}
const studio={X:0,Z:0,heading:0,move:null,spin:0,auto:false,win:null,screen:null,beat:0,focus:0,token:null}
function destination(x,z,win){
 studio.move=[clampV(x,-.245,.245),clampV(z,-.12,.14)]
 studio.win=win;studio.auto=false
 let mark=$('#destination');mark.hidden=false;mark.style.left=(50+100*studio.move[0])+'%';mark.style.top=(68+62*studio.move[1])+'%'
}
function clearTrip(){studio.move=studio.win=studio.token=null;studio.auto=false;$('#destination').hidden=true;$('#destination').className='';$('#bubble').hidden=true}
function driveStep(dt,now){
 let d=studio,m=d.move,dx=m?m[0]-d.X:0,dz=m?m[1]-d.Z:0,distance=Math.hypot(dx,dz)
 let reverse=dz<0?-1:1,angle=m?Math.atan2(reverse*dx,reverse*dz)*180/Math.PI:0
 if(!m&&!still&&mode===0&&action==='trick')angle=goalA*.53
 if(!m&&!still&&mood===24)angle=25*Math.sin(now*.006)
 if(d.turnTo!=null)angle=d.turnTo
 let turn=clampV(angle-d.heading,-170*dt,170*dt)
 d.heading+=turn
 if(m&&Math.abs(d.heading-angle)<7){
 let amount=Math.min(distance,dt*.36)
 d.X+=amount*dx/(distance||1);d.Z+=amount*dz/(distance||1)
 d.spin+=amount*22*reverse
 if(distance<.008){d.X=m[0];d.Z=m[1];let win=d.win;clearTrip();if(win)win()}
 }
 let key=[d.X,d.Z].join(',')
 if(d.placed===key)return
 d.placed=key
 let zoom=1+d.Z*.95
 unit.style.transform='translate(-50%,-50%) scale('+zoom+')'
 unit.style.left=(50+d.X*100)+'%';unit.style.top=(46.5+44*d.Z)+'%'
}
async function gpuRig(){
 const T=window.Vix3,canvas=$('#gpu')
 if(!T||!canvas.getContext('webgl2',{alpha:true,antialias:true}))return false
 const renderer=new T.Renderer({canvas,alpha:true,antialias:true}),scene=new T.Scene(),camera=new T.Camera(-92.5,92.5,92.5,-92.5,1,1300)
 renderer.setSize(N,N,false);camera.position.set(0,72+138,481);camera.lookAt(0,72,0);camera.updateMatrixWorld()
 let env=new T.PMREM(renderer);scene.environment=env.fromScene(new T.Room(),.04).texture;env.dispose();scene.environmentIntensity=.74
 for(let [x,y,z,v,col] of [[-4,5,4,1.9,0xffe2c2],[4,3,0,1.1,0xd9eaff],[-3,2,-4,2.4,0xff9a5c]]){let light=new T.Light(col,v);light.position.set(x,y,z);scene.add(light)}
 let model=await T.model(),wheels=[],head=[];model.eyes.forEach(e=>e.visible=false)
 model.scene.traverse(e=>{
 if(!e.isMesh)return
 if(/Head_tub|Bezel|Smoked|Light_mask|Side_key|Key_print/.test(e.name))head.push([e,/Smoked/.test(e.name)?.3:.17])
 if(/Tyre|Wheel_cover|Index|Rim|Wheel_hub/.test(e.name))wheels.push([e,e.position.clone()])
 })
 scene.add(model.scene)
 const point=(x,y)=>new T.V(x,y-92.5,31.9).applyMatrix4(model.head.matrixWorld).project(camera)
 let rendered=''
 studio.gpu=(a,b,h)=>{
 h=((h+180)%360+360)%360-180
 let key=[a,b,h,studio.spin,studio.xray].join()
 if(key===rendered)return
 rendered=key
 model.scene.rotation.y=h*Math.PI/180;model.pose(a*Math.PI/180,b*Math.PI/180,0,1)
 for(let [o,pos] of wheels){let theta=studio.spin+(pos.x<0?1:-1)*h*Math.PI/90;o.rotation.x=theta;o.position.copy(pos);o.position.y-=22;o.position.applyAxisAngle(new T.V(1,0,0),theta);o.position.y+=22}
 for(let [e,o] of head){let m=e.material,k=studio.xray||0;if(m.transparent!==k>.01){m.transparent=k>.01;m.depthWrite=k<=.01;m.needsUpdate=true}m.opacity=1-k*(1-o)}
 (window.portfolioFinish?window.portfolioFinish(renderer,scene,camera):renderer.render(scene,camera))
 let p=point(0,112),u=point(1,112).sub(p),v=point(0,111).sub(p)
 projected={a,b,yaw:h,matrix:[u.x,-u.y,v.x,-v.y,1+p.x,1-p.y].map(f=>f*N/2)}
 }
 studio.brainPoint=(x,y,z)=>{let p=new T.V(x,y,z).applyMatrix4(model.head.matrixWorld).project(camera);return [(1+p.x)/2,(1-p.y)/2,p.z]}
 studio.gpu(0,0,0);return true
}
const hands=['Rock','Paper','Scissors']
function glove(i){
 const outline=[
 'M38 108 C37 91 21 84 20 62 L18 43 Q18 29 31 31 Q33 16 48 21 Q59 10 71 21 Q85 13 93 29 L99 50 Q110 62 96 82 L84 107Z',
 'M41 109 Q38 92 22 76 L7 57 Q3 44 16 47 L34 62 L23 20 Q23 9 34 12 L48 48 L45 10 Q46 0 57 5 L63 46 L69 10 Q74 2 82 12 L78 50 L92 25 Q103 18 105 30 L94 69 Q94 85 81 104Z',
 'M35 106 Q30 89 23 76 L19 54 Q19 42 32 43 Q37 33 49 44 L35 12 Q35 2 46 4 L67 40 L86 8 Q96 0 101 13 L82 56 Q108 55 96 79 L81 107Z'][i]
 const fingers=['M31 31 L34 54 Q40 63 49 54 L48 21 M49 52 Q59 63 70 50 L71 21 M70 50 Q82 58 89 43 L89 30 M97 53 Q82 46 62 59 Q57 69 70 71 L81 70 Q68 74 66 84 M20 54 Q23 66 34 54','M35 62 Q58 59 68 84 M50 53 Q69 46 83 56 M48 48 L50 55 M63 46 L63 51 M78 50 L76 53','M32 43 L39 64 Q47 72 55 61 L49 44 M21 63 Q28 77 39 64 M86 56 Q72 49 54 64 Q49 74 62 76 L76 72 Q65 79 66 87'][i]
 return '<svg aria-hidden="true" viewBox="0 0 120 124"><path d="'+outline+'" fill="#ff995d" stroke="#401e19" stroke-width="4"/><path d="'+outline+'" transform="translate(3 1) scale(.94 .91)" fill="#ffe3b5"/><path d="'+fingers+'" stroke="#87391d" stroke-width="4" fill="none" stroke-linejoin="round" stroke-linecap="round"/><path d="M33 98 L86 96 L89 118 L35 120Z" fill="#ff652d" stroke="#431d19" stroke-width="4"/><path d="M44 105 L68 104" stroke="#ffcf98" stroke-width="4"/></svg>'
}
const handImgs=hands.map((_,i)=>{let im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(glove(i).replace('<svg','<svg xmlns="http://www.w3.org/2000/svg" width="360" height="372"'));return im})
function arena(html=''){let e=$('#arena');e.innerHTML=html;e.hidden=!html}
function say(word){let e=$('#bubble');e.textContent=word;e.hidden=!word}
function handGame(){
 resetStage();floorV.classList.add('dueling');let scores=[0,0],round=0
 function board(l=-1,r=-1){
 arena('<div class="duel"><div><strong>YOU · '+scores[0]+'</strong>'+(l<0?'?':glove(l)+hands[l])+'</div><b>VS</b><div><strong>VIX · '+scores[1]+'</strong>'+(r<0?'?':glove(r)+hands[r])+'</div></div>')
 }
 function choose(){
 studio.screen=null;say('');face(2);board()
 panel('First to three.','Pick your move. We reveal together on the last beat.',Object.fromEntries(hands.map((n,i)=>[n,()=>throwHand(i)])))
 $('#choices').classList.add('hands')
 all('#choices button').forEach((b,j)=>b.insertAdjacentHTML('afterbegin',glove(j)))
 }
 function throwHand(l){
 let r=Math.floor(Math.random()*3);round++
 $('#choices').classList.remove('hands');panel('Round '+round,'Watch my face.',{})
 for(let j=0;j<3;j++)later(()=>{studio.screen={text:3-j,start:performance.now()};say(['Rock…','Paper…','Scissors!'][j]);face(9);beep(360+90*j)},480*j)
 later(()=>{
 let result=(l-r+3)%3
 if(result)scores[result===1?0:1]++
 let over=Math.max(...scores)===3
 studio.screen={hand:r,start:performance.now()};say(hands[r]+'!');board(l,r)
 face([14,5,29][result])
 panel(over?(result===1?'You won the match!':'VIX wins the match!'):['Draw.','You take the point.','Point for VIX.'][result],hands[l]+' against '+hands[r].toLowerCase()+'.',over?{'New match':handGame,'All games':()=>tab(1)}:{'Next round':choose,'All games':()=>tab(1)})
 later(()=>{studio.screen=null;say('')},3800)
 },1440)
 }
 choose()
}
function music(){
 resetStage();let beats=[],playing=false
 function show(){arena('<div class="beats">'+Array.from({length:8},(_,j)=>'<i>'+(['Kick','Clap','Hat','Bass'][beats[j]]||'·')+'</i>').join('')+'</div>')}
 function sound(j){
 face([24,18,22,19][j]);beep([86,660,1150,165][j]);studio.screen={music:j,start:performance.now()}
 destination([-.12,0,.12,0][j],[.02,.11,.01,-.09][j]);say(['BOOM','CLAP','TSS','BASS'][j])
 }
 panel('Make a beat.','Tap up to eight beats. Replay your pattern and watch my wheels, head and display.',{})
 let keys=['Kick','Clap','Hi-hat','Bass']
 let add=(name,fn)=>{let b=el('button','',name);b.onclick=fn;$('#choices').append(b)}
 keys.forEach((name,j)=>add(name,()=>{if(playing)return;if(beats.length===8)beats=[];beats.push(j);sound(j);show()}))
 add('Replay',()=>{if(!beats.length||playing)return;playing=true;beats.forEach((j,k)=>later(()=>{sound(j);all('.beats i').forEach((e,a)=>e.classList.toggle('lit',a===k))},k*620));later(()=>{playing=false;studio.screen=null;say('');face(29);show()},beats.length*620)})
 add('Clear',()=>{stopTimers();clearTrip();playing=false;beats=[];show();studio.screen=null;face(0)})
 show();face(22)
}
function drive(){
 panel('Take the wheel.','Tap a spot on the desk or drag a path. I’ll turn, roll there and look back at you.',{
 'Left edge':()=>go(-.23,.04),'Right edge':()=>go(.23,.04),'Come closer':()=>go(0,.14),'Back up':()=>go(0,-.12),'Park':()=>go(0,0),'Power run':powerRun})
 face(0)
}
function go(x,z){
 if(mode!==4||studio.token)return
 studio.lastGo=performance.now();if(mood!==9)face(9);destination(x,z,()=>{face(6);say('Parked.');later(()=>say(''),1100)})
}
function powerRun(){
 resetStage();mode=4;let n=0
 panel('Power run','Tap each glowing cell on the desk. Collect three to recharge VIX.',{'Exit':()=>tab(4)})
 function next(){
 let [x,z]=[[-.23,-.09],[.23,.11],[-.13,.13]][n];studio.token=[x,z]
 let dot=$('#destination');dot.className='cell';dot.hidden=false;dot.style.left=(50+x*100)+'%';dot.style.top=(68+62*z)+'%'
 studio.screen={power:n/3,start:performance.now()};statusV(n+' / 3 collected');face(n?21:20)
 tapGame=e=>{
 let r=dot.getBoundingClientRect()
 if(e&&Math.hypot(e.clientX-r.left-r.width/2,e.clientY-r.top-r.height/2)>40)return
 tapGame=null;dot.className='';destination(x,z,()=>{beep(740);if(++n<3)next();else{studio.screen=null;statusV('3 / 3 collected');face(29);say('100%');panel('Fully charged!','All three energy cells collected.',{'Again':powerRun,'Drive':()=>tab(4)})}})
 }
 }
 next()
}
function drawFeature(now){
 let m=studio.screen
 if(!m)return
 let t=(now-m.start)*.001
 ctx.clearRect(0,0,640,300);ctx.save();ctx.translate(320,150)
 if(!still){let k=Math.min(1,t*6);ctx.scale(.64+.36*k,.64+.36*k);ctx.rotate(Math.sin(7*t)*.09*(1-k))}
 if(m.hand!=null){let im=handImgs[m.hand];if(im.naturalWidth)ctx.drawImage(im,-144,-148,288,296)}
 else if(m.power!=null){
 ctx.strokeStyle='#ddf7ff';ctx.lineWidth=14;ctx.beginPath();ctx.roundRect(-200,-86,390,172,34);ctx.stroke();ctx.fillStyle='#ddf7ff';ctx.fillRect(203,-31,24,62)
 for(let j=0;j<3;j++){ctx.fillStyle=j<m.power*3?'#85ffc4':'#363942';ctx.fillRect(-177+j*119,-63,107,126)}
 }else if(m.music!=null){
 for(let j=-7;j<=7;j++){let h=30+208*Math.abs(Math.sin(t*6+j*.52+m.music));ctx.fillStyle='hsl('+(j*9+t*85+170)+' 95% 71%)';ctx.beginPath();ctx.roundRect(j*37-13,-h/2,26,h,12);ctx.fill()}
 }else{
 ctx.font='bold '+(m.timer?150:236)+'px sans-serif';ctx.fillStyle='#bff7ff';ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillText(m.text,0,5)
 }
 ctx.restore()
}
for(let [key,style,normal,active] of [['lamp','night','Night','Day'],['zoomV','detail','Close-up','Wide']]){
 const b=document.getElementById(key)
 b.onpointerdown=e=>e.stopPropagation()
 b.onpointermove=e=>e.stopPropagation()
 b.onclick=()=>{let on=floorV.classList.toggle(style);b.setAttribute('aria-pressed',on);b.textContent=on?active:normal;beep(on?780:430)}
}
function burst(mood){
 for(let j=0;j<10;j++){
 let e=document.createElement('i'),a=(j-5)*.33
 e.className='spark7';e.style.left=(50+100*studio.X)+'%';e.style.top=(42+44*studio.Z)+'%';e.style.background=mood===11?'#ff9ec8':j%2?'#fff5c6':'#ff8049'
 floorV.append(e)
 let anim=e.animate([{opacity:0,transform:'translate(0,0) scale(0)'},{opacity:1,offset:.27},{opacity:0,transform:'translate('+Math.sin(a)*142+'px,'+(-Math.cos(a)*109-28)+'px) rotate('+(a*120)+'deg)'}],{duration:780+j%3*105,easing:'ease-out'})
 anim.onfinish=()=>e.remove()
 }
}

const decode=x=>{let s=atob(x),p=new Uint8Array(s.length);for(let k=0;k<s.length;k++)p[k]=s.charCodeAt(k);return p}
const host=el('stage'),$=el
async function main(){
const {shapes,items,names}=JSON.parse(strFromU8(gunzipSync(decode(payload))))
let renderer;try{renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
}catch{renderer=cpu()}
host.appendChild(renderer.domElement)
const scene=new T.Scene(),cam=new T.PerspectiveCamera(26,1,1,4000)
cam.up.set(0,0,1)
renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12
if(!renderer.software){const pm=new T.PMREMGenerator(renderer),room=new RoomEnvironment()
scene.environment=pm.fromScene(room,.045).texture;scene.environmentIntensity=.48;room.dispose();pm.dispose()}
function light(x,y,z,intensity,col){let l=new T.DirectionalLight(col,intensity);l.position.set(x,y,z);scene.add(l)}
light(-3,-4,6,2.1,0xffe6d1);light(4,-3,2,1.2,0xdce8ff);light(-3,4,3,3.5,0xffb98b);light(2,1,-3,.6,0xe1eafa)
const vec=(...x)=>new T.Vector3(...x),gcache={},objs=[],all=[],stage=new T.Group()
scene.add(stage)
function material(hex,o){
 let shine=['Smoked glass','Range glass'].includes(o.n),lit=/Status|Indicator/.test(o.n),metal=[14,15,16,17,18].includes(o.src)||/Rim|Caster|Bearing/.test(o.n)
 if(lit)return new T.MeshBasicMaterial({color:0xfff3eb,toneMapped:false})
 return new T.MeshStandardMaterial({color:'#'+(shine?'08080c':hex),metalness:shine?.36:metal?.64:.12,roughness:shine?.16:metal?.29:.43,envMapIntensity:shine?.32:.74,side:T.DoubleSide})
}
let cuff,baseCuff
items.forEach((o,j)=>{
 const g=new T.Group(),node=new T.Group(),key=o.src||o.n
 stage.add(g);g.add(node);objs.push(g)
 let r=o.R;node.applyMatrix4(new T.Matrix4().set(...r[0],o.p[0],...r[1],o.p[1],...r[2],o.p[2],0,0,0,1))
 if(!gcache[key])gcache[key]=shapes[key].map(([color,points,indices])=>{
  let geo=new T.BufferGeometry(),pts=Float32Array.from(new Int16Array(decode(points).buffer),p=>p/100)
  geo.setAttribute('position',new T.BufferAttribute(pts,3))
  geo.setIndex(new T.BufferAttribute(new Uint32Array(decode(indices).buffer),1));geo.computeVertexNormals()
  return [geo,color]
 })
 for(let [geo,color] of gcache[key]){
  let m=new T.Mesh(geo,material(color,o));m.userData.id=j;node.add(m);all.push(m)
  if(o.n==='Neck cuff'){cuff=geo;baseCuff=geo.attributes.position.array.slice()}
 }
 $('part').add(new Option(o.n.replace(/([a-z])(-?1)$/,'$1 $2'),j))
})
let faceTex=new T.CanvasTexture(L);faceTex.colorSpace=T.SRGBColorSpace;faceTex.minFilter=T.LinearFilter;faceTex.generateMipmaps=false
const eye=new T.Mesh(new T.PlaneGeometry(40.8,30.6),new T.MeshBasicMaterial({map:faceTex,toneMapped:false,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
eye.rotation.x=PI/2;eye.position.set(0,-30.98,104);objs[items.findIndex(o=>o.n==='Smoked glass')].add(eye)
const shadow=document.createElement('canvas');shadow.width=shadow.height=256;let ctx=shadow.getContext('2d'),grad=ctx.createRadialGradient(128,128,0,128,128,128)
grad.addColorStop(0,'#000f');grad.addColorStop(.52,'#0009');grad.addColorStop(1,'#0000');ctx.fillStyle=grad;ctx.fillRect(0,0,256,256)
let floor=new T.Mesh(new T.PlaneGeometry(202,156),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}));floor.position.z=-.3;scene.add(floor)
names.forEach((n,i)=>$('scene').add(new Option(n,i)));$('scene').value=9
let time=0,playing=false,auto=false,manual=false,mode='home',solo=false,selected=-1,t0=performance.now(),last=t0,pan=0,tilt=0,zoom=1,yaw=-.48,alt=.145,ex=0,amt=0,dist=205,aim=vec(0,0,76),idle=true
const clips=[[0,-.48,.145,205,0,76],[3,-.14,.045,160,0,92],[5,.32,.17,118,0,114],[8,.9,.35,242,.38,108],[11,1.27,.46,338,.68,96],[15,2.57,.5,476,1,100],[19,3.92,.22,476,1,98],[22,4.51,-.19,330,.87,41],[25,5.05,.25,272,.52,67],[28,5.57,.12,216,.12,97],[32,2*PI-.48,.145,205,0,76]]
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>x*x*(3-2*x),smooth=(a,b,x)=>ease(clamp((x-a)/(b-a)))
function film(){let i=0;while(i<clips.length-2&&time>clips[i+1][0])i++
 let v=clips[i],w=clips[i+1],f=ease((time-v[0])/(w[0]-v[0]))
 let [,a,b,d,e,z]=v.map((p,j)=>p+(w[j]-p)*f)
 yaw=a;alt=b;ex=amt=e;dist=d;aim.set(0,0,z)
 let j=time<5?0:time<10?1:time<20?2:time<26?3:4
 title(['Exterior','Display','Assembly','Drive','Exterior'][j],['First light','Behind the glass','Separated','From below','Together'][j],j+1)
}
function title(k,n,i){$('unit').textContent='0'+i+'  /  '+k;$('title').textContent=n}
function stop(){playing=false;$('play').textContent='▶  Play film'}
function cancel(){stop();if(mode==='film'){mode='free';ex=amt}idle=false}
function pick(j){
 selected=j;$('part').value=j;let o=items[j];$('read').textContent=o?o.g+'  /  '+(o.src?'Imported STEP':'R06 design or reference')+' · '+o.size.join(' × ')+' mm':'97 assembly items · select a part to inspect'
 $('solo').disabled=j<0
 for(let m of all)if(m.material.emissive)m.material.emissive.setHex(m.userData.id===j&&!solo?0x61301b:0)
 if(j>=0){$('tip').hidden=false;$('tip').textContent=o.n+'  ·  '+o.size.join(' × ')+' mm'}else $('tip').hidden=true
}
function state(m){
 stop();mode=m;manual=false;idle=true;solo=false;pick(-1);zoom=1;time=0;ex=m==='explode'?1:0;alt=m==='face'?0:m==='explode'?.345:.145;yaw=m==='face'?0:m==='explode'?-.92:-.48
 let i=['home','cut','explode','face'].indexOf(m)
 document.querySelectorAll('nav button').forEach(b=>b.classList.toggle('on',b.id===m))
 title(['Exterior','Electronics','Assembly','Display'][i],['At rest','Inside VIX','Exploded view','Expression lab'][i],i+1)
 if(m==='face')$('panel').hidden=false
}
for(let id of ['home','cut','explode','face'])$(id).onclick=()=>{state(id);if(id!=='face')$('panel').hidden=true}
$('reset').onclick=()=>{state('home');$('scene').value=9;t0=performance.now();auto=false;$('cycle').textContent='Play all';$('panel').hidden=true}
$('open').onclick=()=>$('panel').hidden=!$('panel').hidden
$('close').onclick=()=>$('panel').hidden=true
function start(){mode='film';solo=false;zoom=1;manual=false;pick(-1);$('panel').hidden=true;document.querySelectorAll('nav button').forEach(b=>b.classList.remove('on'))}
$('play').onclick=()=>{if(playing){stop();return}start();if(time>=31.99)time=0;playing=true;$('play').textContent='Ⅱ  Pause'}
$('track').oninput=()=>{start();time=+$('track').value;film()}
$('part').onchange=()=>{cancel();if(mode==='cut')mode='free';pick(+$('part').value);if(selected<0)solo=false}
$('all').onclick=()=>{state('home')}
$('solo').onclick=()=>{cancel();solo=!solo;mode='free';zoom=1;pick(selected)}
$('spread').oninput=()=>{cancel();solo=false;mode='free';ex=+$('spread').value/100;title('Assembly','Exploded view',3)}
$('scene').onchange=()=>{t0=performance.now();if(mode==='cut'||ex>.1||solo)state('home')}
$('next').onclick=()=>{$('scene').value=(+$('scene').value+1)%names.length;$('scene').onchange()}
$('cycle').onclick=()=>{auto=!auto;$('cycle').textContent=auto?'Stop':'Play all';$('scene').onchange()}
$('pa').oninput=$('ti').oninput=()=>{cancel();manual=true;if(mode==='face')mode='home'}
$('zoom').oninput=()=>{cancel();zoom=+$('zoom').value}
let pointers=new Map(),drag,ray=new T.Raycaster(),pinch=0
function sep(){let [a,b]=pointers.values();return Math.hypot(a.x-b.x,a.y-b.y)}
host.onpointerdown=e=>{host.setPointerCapture(e.pointerId);pointers.set(e.pointerId,e);drag=[e.x,e.y,yaw,alt];if(pointers.size===2)pinch=sep()*1/zoom}
host.onpointermove=e=>{
 if(!pointers.has(e.pointerId))return
 pointers.set(e.pointerId,e);cancel()
 if(pointers.size>1){zoom=clamp(sep()/pinch,.45,5);drag=null;return}
 if(!drag)return
 yaw=drag[2]-(e.x-drag[0])*.009;alt=clamp(drag[3]+(e.y-drag[1])*.009,-1.55,1.55)
}
host.onpointerup=e=>{
 if(drag&&Math.hypot(e.x-drag[0],e.y-drag[1])<5){
 let r=host.getBoundingClientRect();ray.setFromCamera({x:2*(e.x-r.left)/r.width-1,y:1-2*(e.y-r.top)/r.height},cam)
 let hit=ray.intersectObjects(all.filter(m=>objs[m.userData.id].visible),false)[0]
 if(hit){cancel();pick(hit.object.userData.id);$('panel').hidden=false}
 else if(!solo){pick(-1);$('panel').hidden=true}
 }
 pointers.delete(e.pointerId);drag=null
}
host.onpointercancel=e=>{pointers.delete(e.pointerId);drag=null}
host.onwheel=e=>{e.preventDefault();cancel();zoom=clamp(zoom*exp(-e.deltaY*.001),.45,5)}
function resize(){let w=host.clientWidth,h=host.clientHeight;renderer.setPixelRatio(min(2,devicePixelRatio));renderer.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,0,h*(mini?0:w<780?.025:.05),w,h);cam.updateProjectionMatrix()}
window.addEventListener('resize',resize);resize()
const up=vec(0,0,1),right=vec(1,0,0),pivot=vec(0,0,92.5),cutNames=/^(Monocoque|Lower shell|Head tub|Bezel$|Smoked glass|Display carrier|Light mask|Side key|Status|Indicator|Range glass|Wheel cover|Tyre|Rim|Index|Neck cuff|Bezel\d)/
let sleeping=false;function frame(ms){if(sleeping){requestAnimationFrame(frame);return}
 let dt=min(.4,(ms-last)/1000);last=ms
 if(playing){time=min(32,time+dt);if(time===32){stop();mode='home';idle=true;title('Exterior','At rest',1)}}
 if(mode==='film')film()
 else{
  amt+=(ex-amt)*(1-exp(-dt*6));let o=items[selected],target=vec(0,0,mode==='face'?104:76+21*amt)
  let d=mode==='face'?70:217+amt*260
  if(solo&&o){target.set(...o.center);d=max(...o.size)*1.8}
  aim.lerp(target,1-exp(-dt*8));dist+=(d-dist)*(1-exp(-dt*7))
 }
 let i=+$('scene').value,t=(ms-t0)*.001
 if(t>5.4&&auto){$('next').onclick();t=0;i=+$('scene').value}
 let a=sin(t),b=sin(2*t),u=smooth(0,1.2,t)
 let A=({10:23,11:-28,17:43,18:16*b,20:16*sin(t*11)*exp(-t),29:-49,30:49,47:-90,48:90,50:22*sin(5*t)*exp(-t*.5),51:41*a,52:-21}[i]??(i>=43?0:5*a))*u
 let B=({3:19,10:9,13:-11,15:6*sin(t*6)*exp(-t),16:-11,27:-10*sin(t*4)*exp(-t),33:17,34:-15,35:-12,43:-14,44:-14+17*u,45:20,46:-15,49:12*sin(4*t)*exp(-t*.45),51:2+13*b}[i]??2*a)
 if(manual){A=+$('pa').value;B=+$('ti').value}
 if(mode==='film'){A=-11*sin(time*1.2);B=6*sin(time*.85)}
 let k=solo||mode==='face'?0:1-smooth(0,.16,amt)
 pan+=(A*k-pan)*(1-exp(-dt*6));tilt+=(B*k-tilt)*(1-exp(-dt*6))
 if(!manual){$('pa').value=pan;$('ti').value=tilt}
 let q=new T.Quaternion().setFromAxisAngle(up,pan*R),qt=new T.Quaternion().setFromAxisAngle(right,-tilt*R),qh=q.clone().multiply(qt),p=pivot.clone().sub(pivot.clone().applyQuaternion(qh))
 const pos=cuff.attributes.position
 for(let j=0;j<pos.count;j++){let v=vec().fromArray(baseCuff,j*3),w=clamp((v.z-65.88)/11.12),upper=vec(v.x,v.y,77)
 v.addScaledVector(upper.clone().sub(pivot).applyQuaternion(qt).add(pivot).sub(upper),w);pos.setXYZ(j,v.x,v.y,v.z)}
 pos.needsUpdate=true;cuff.computeVertexNormals()
 objs.forEach((g,j)=>{
  let o=items[j],head=o.g==='Face'||o.g==='Head',joint=/^(Pan horn|Pan carrier|Neck cuff|Tilt horn)/.test(o.n)
  g.visible=solo?j===selected:mode!=='cut'||!cutNames.test(o.n)
  g.position.set(0,0,0);g.quaternion.identity()
  if(head){g.position.copy(p);g.quaternion.copy(qh)}else if(joint)g.quaternion.copy(q)
  if(!solo){
   let split=smooth(.07,.82,amt)
   if(head)g.position.z+=58*split
   if(o.g==='Base'||o.g==='Drive'||o.g==='Wheels'||o.g==='Shell'||o.g==='Power')g.position.z-=23*split
   let f=o.g==='Face'?smooth(0,.68,amt):o.g==='Shell'?smooth(.02,.75,amt):o.g==='Wheels'?smooth(.12,.83,amt):smooth(.26,1,amt)
   g.position.addScaledVector(vec(...o.e),f)
   if(o.g==='Wheels'&&!/Caster|Axle/.test(o.n)){let dx=({52:Math.sign(o.center[0]),53:1}[i]||0)*sin(t*1.35)*1.6;g.rotateX(dx);g.position.y+=22*sin(dx);g.position.z+=22*(1-cos(dx))}
  }
 })
 draw(i,t%5.4);faceTex.needsUpdate=true
 floor.visible=!solo&&amt<.18&&alt>0;floor.material.opacity=.8*(1-smooth(0,.18,amt))
 const mobile=cam.aspect<.82
 let depth=(dist/(zoom*2*Math.tan(cam.fov*R/2)))*max(1,(solo?1:mode==='face'?.74:.83)/cam.aspect)
 let y=yaw+(idle&&mode==='home'?.034*sin(ms*.00045):0)
 cam.position.set(sin(y)*cos(alt),-cos(y)*cos(alt),sin(alt)).multiplyScalar(depth).add(aim);cam.lookAt(aim)
 $('meter').innerHTML='PAN '+Math.round(pan)+'°<br>TILT '+Math.round(tilt)+'°'
 $('track').value=time;$('time').textContent='00:'+String(Math.floor(time)).padStart(2,'0')
 $('spread').value=ex*100;$('percent').textContent=Math.round(ex*100)+'%';$('zoom').value=zoom
 $('solo').textContent=solo?'Restore':'Isolate'
 renderer.render(scene,cam);$('poster').style.opacity=0;requestAnimationFrame(frame)
}
if(mini){
 let greet=()=>{state('home');$('scene').value=49;t0=performance.now();setTimeout(()=>{if(mode==='home')$('scene').value=9},1800)}
 host.onwheel=null
 const upHandler=host.onpointerup
 host.onpointerup=e=>{if(drag&&Math.hypot(e.x-drag[0],e.y-drag[1])<5){pointers.delete(e.pointerId);drag=null;greet();parent.postMessage('assembled','*')}else upHandler(e)}
 addEventListener('message',e=>{if(e.source!==parent)return
 if(e.data==='greet')greet()
 if(e.data==='explode'||e.data==='home')state(e.data)
 if(e.data==='sleep')sleeping=true
 if(e.data==='wake')sleeping=false
 })
}
if(location.hash==='#film')$('play').click()

pick(-1);frame(last)
}
main().catch(e=>{console.error(e);$('error').hidden=false;$('error').textContent='Open index.html in a browser with WebGL 2 enabled.';document.querySelector('footer').hidden=true})

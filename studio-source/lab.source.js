import * as T from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OrbitControls} from 'three/addons/controls/OrbitControls.js'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
const q=s=>document.querySelector(s),dlg=q('#viewer'),viewport=q('.viewport'),caps=q('#viewer output'),V=T.Vector3
const desc=['Watch the small pinion drive each larger gear. Each stage slows the next shaft.','The lever turns the ball through 90°. Use Section cut to look inside.','A load cell weighs the bottle before and after a sip.','Bent terminals connect the mating face to a perpendicular circuit board.','The housing holds two contacts apart. Section the body to inspect the cavities.','Follow the twelve contact cavities through the housing with Section cut.']
const load=new GLTFLoader(),cache=[],tiles=[],puck=q('.puck'),old=window.inspectModel
let renderer,env,active=null,controls,spin=false,paused=false,wire=false,anim=null,motion=0,then=0,water=500,busy=false
function init(){
 if(renderer)return
 renderer=new T.WebGLRenderer({antialias:true,alpha:true});renderer.toneMapping=T.ACESFilmicToneMapping;renderer.toneMappingExposure=.95;renderer.localClippingEnabled=true
 const gen=new T.PMREMGenerator(renderer),room=new RoomEnvironment();env=gen.fromScene(room,.04).texture;gen.dispose();room.dispose()
}
function finish(color,metalness=.35,roughness=.3,extra={}){return new T.MeshStandardMaterial({color,metalness,roughness,...extra})}
async function model(id){
 init()
 const data=await load.loadAsync(location.protocol==='file:'?window.v7Local.models[id]:'m'+id+'.glb')
 let root=data.scene;root.updateMatrixWorld(true)
 let box=new T.Box3().setFromObject(root,true),size=box.getSize(new V),center=box.getCenter(new V),scene=new T.Scene(),group=new T.Group(),parts=[],cam=new T.PerspectiveCamera(30,1,.01,60)
 scene.environment=env;scene.environmentIntensity=.8;scene.add(group)
 for(let [x,y,z,c,f] of [[3,6,3,0xffeee3,2.5],[-4,1,-3,0xbbdfff,3],[-2,1,3,0xe7eeff,.7]]){let l=new T.DirectionalLight(c,f);l.position.set(x,y,z);scene.add(l)}
 let clip=new T.Plane(new V(-1,0,0),1.4),pivot=new T.Group();group.add(pivot)
 let length=Math.max(...size)
 pivot.position.copy(center).negate()
 root.traverse(m=>{
 if(!m.isMesh)return
 let j=parts.length,geo=m.geometry.clone().applyMatrix4(m.matrixWorld),mat=finish(0xa7b2be,.8,.28),r=0,axis=new V
 if(!geo.attributes.normal)geo.computeVertexNormals()
 if(id===0){
 let k=[1,1,1,2,2,3,3,3,2,0,0,-1][j]
 if(k>=0){r=4.1*(-14/45)**k;axis.set(0,.035,k%2?-.0945:-.0555)}
 if(j===7||j===10)mat=finish(0xf34c16,.52,.24)
 if(j===11)mat=finish(0x505e6c,.68,.38)
 }else if(id===1)mat=j===1?finish(0xe54a15,.38):j===3?finish(0x475361,.74):finish(0xb9c3cf,.83)
 else if(id===2)mat=j===0?finish(0xe65421,.14,.46):j===1?finish(0x33363a):m.material.clone()
 else mat=finish(id===3&&j?0xc39d55:[0,0,0,0xefe5ce,0xd9dfe2,0x99a4af][id],.15,.34)
 geo.translate(...axis.clone().negate());let obj=new T.Mesh(geo,mat);obj.position.copy(axis);obj.userData.r=r;pivot.add(obj);parts.push(obj)
 })
 let bottle,liquid,top
 if(id===2){
 bottle=new T.Group();pivot.add(bottle);bottle.position.set(center.x,box.max.y+.15,center.z)
 function cyl(r,h,y,m,r2=r){let o=new T.Mesh(new T.CylinderGeometry(r,r2,h,64),m);o.position.y=y;bottle.add(o);return o}
 let glass=finish(0xdef3ff,.23,.13,{transparent:true,opacity:.21,depthWrite:false,side:T.DoubleSide})
 cyl(33,146,73,glass);cyl(18,17,154.5,glass,33);cyl(18,9,167,glass);cyl(20,15,176,finish(0x24272b,.67,.22));cyl(20.2,1.5,170,finish(0xe26634))
 for(let h of [2,145,164])cyl(h===164?18.3:33.1,1.5,h,finish(0xc8e1f6,.33,.14,{transparent:true,opacity:.52}))
 liquid=cyl(31.7,1,0,finish(0x2e91c4,.24,.15,{transparent:true,opacity:.81}));top=cyl(31.7,1,0,finish(0x92deef,.2,.14))
 for(let i=1;i<=5;i++){let n=new T.Mesh(new T.BoxGeometry(.7,.84,i===5?12:7),finish(0xffffff));n.position.set(33,3+26*i,0);bottle.add(n)}
 length=275;pivot.position.y-=90
 }
 group.scale.setScalar(2/length)
 return {id,cam,scene,parts,clip,group,bottle,liquid,top}
}
const get=id=>cache[id]??=model(id)
const ease=t=>(t=Math.min(1,Math.max(t,0)),t*t*(3-2*t))
puck.insertAdjacentHTML('afterbegin','<div class="readout" aria-live="polite">500 ml · Bottle on scale</div><div class="demo"><button id="sipSmall">Sip 50 ml</button><button id="fillSmall">Refill</button><button class="sfx">Sound off</button></div>')
q('#viewer .controls').insertAdjacentHTML('afterbegin','<button id="sipNow">Sip 50 ml</button><button id="pauseLab">Pause</button>')
const buttons=['#sipSmall','#sipNow','#drink','#fill','#clear','#fillSmall']
function update(text){q('.readout').textContent=text;if(active?.id===2)caps.textContent=text}
function simulate(mode){
 if(busy)return
 if(!mode){change(0);water=500;update('500 ml · Bottle on scale');refresh();return}
 if(!ml&&mode===1)mode=2
 busy=true;anim={start:performance.now(),from:ml,to:mode===1?ml-50:500,mode,phase:0};refresh();update('Bottle lifted · Waiting for a stable reading')
}
function refresh(){
 for(let k of buttons){q(k).disabled=busy||(k==='#drink'&&!ml);if(k.startsWith('#sip'))q(k).textContent=ml?'Sip 50 ml':'Refill'}
}
buttons.forEach((b,i)=>q(b).onclick=()=>simulate([1,1,1,2,0,2][i]))
function animate(ms){
 if(!anim)return 0
 let t=(ms-anim.start)/1000
 if(t>.44&&!anim.phase){anim.phase=1;window.labFX('water');update(anim.mode===1?'Taking a sip · Scale unloaded':'Refilling · Scale unloaded')}
 water=anim.from+(anim.to-anim.from)*ease((t-.47)/.75)
 if(t>1.73&&anim.phase===1){anim.phase=2;window.labFX('land');update('Bottle returned · Settling…')}
 if(t>2.16){water=anim.to;change(anim.mode);update((anim.mode===1?'−50 g  →  +50 ml':'Refill excluded')+'  ·  '+total+' ml today');window.labFX('ready');busy=false;anim=null;refresh();return 0}
 return ease(t/.43)-ease((t-1.29)/.44)
}
function pose(m,t,h,modal){
 const {id,parts,bottle,top,liquid,clip,scene,group}=m
 if(id===0)parts.forEach(p=>p.rotation.x=t*p.userData.r)
 if(id===1)for(let j of [1,5])parts[j].rotation.y=1.571*ease(.5-.72*Math.cos(t*1.4))
 if(bottle){bottle.position.y=21.99+h*39;bottle.position.x=-1.928+h*12;liquid.scale.y=Math.max(.02,water*.26);liquid.position.y=3+water*.13;top.position.y=3+water*.26;liquid.visible=top.visible=!!water}
 clip.constant=modal?(+q('#slice').value/100*2.44-1.22):2
 scene.traverse(o=>{if(o.isMesh){o.material.wireframe=modal&&wire;o.material.clippingPlanes=modal&&q('#slice').value<100?[clip]:null}})
}
function camera(m,t,aspect,detail=false){
 const id=m.id,a=[-.84,.85,1.05,.72,.83,.67][id]+(detail?0:id>=3?t*.55:Math.sin(t*.85)*.38),b=[.79,.4,.22,.49,.39,.46][id],d=(id===2?4.58:id===1?5.6:4.88)*Math.max(1,(id===2?.56:1)/aspect)
 m.cam.position.set(Math.sin(a)*Math.cos(b)*d,Math.sin(b)*d,Math.cos(a)*Math.cos(b)*d);m.cam.lookAt(0,0,0)
}
function render(m,w,h){
 m.cam.aspect=w/h;m.cam.updateProjectionMatrix()
 if(renderer.domElement.width!==w||renderer.domElement.height!==h)renderer.setSize(w,h,false)
 renderer.render(m.scene,m.cam)
}
const watch=new IntersectionObserver(rows=>rows.forEach(e=>{
 let a=tiles.find(t=>t.host===e.target);a.visible=e.isIntersecting
 if(a.visible&&!a.m)get(a.id).then(m=>{a.m=m}).catch(e=>console.warn(e))
}))
for(let [i,host] of [...document.querySelectorAll('.gallery button.tile'),puck].entries()){
 let id=[0,1,3,4,5,2][i],canvas=document.createElement('canvas'),img=host.querySelector('img');canvas.style.display='none'
 if(id===2)host.prepend(canvas);else img.before(canvas)
 tiles.push({id,host,img,canvas,visible:false});watch.observe(host)
}
function reset(){
 if(!active)return
 q('#slice').value=100;wire=false;spin=false;paused=false;motion=0
 controls.target.set(0,0,0);camera(active,0,viewport.clientWidth/viewport.clientHeight,true);controls.update();labels()
}
function labels(){
 q('#pauseLab').textContent=paused?'Resume':'Pause';q('#wire').setAttribute('aria-pressed',wire);q('#spin').setAttribute('aria-pressed',spin)
}
q('#reset').onclick=reset;q('#spin').onclick=()=>{spin=!spin;labels()};q('#wire').onclick=()=>{wire=!wire;labels()};q('#pauseLab').onclick=()=>{paused=!paused;labels()}
dlg.addEventListener('close',()=>{if(dlg.open)return;active=null;controls?.dispose();renderer?.domElement.remove()})
window.inspectModel=async(id,name)=>{
 if(id>5)return old(id,name)
 q('#viewer h3').textContent=name;caps.hidden=false;caps.textContent='Preparing model…';dlg.showModal()
 try{
 const m=await get(id);if(!dlg.open||q('#viewer h3').textContent!==name)return
 controls?.dispose();active=m;q('#sipNow').hidden=id!==2;q('#pauseLab').hidden=id>1;caps.textContent=desc[id]
 viewport.querySelector('canvas')?.remove();viewport.prepend(renderer.domElement)
 controls=new OrbitControls(m.cam,renderer.domElement);controls.enableDamping=true;controls.enablePan=false;controls.minDistance=1.35;controls.maxDistance=20
 reset();spin=id>=3;labels()
 }catch(e){console.warn(e);caps.textContent='3D unavailable. Showing the CAD study.';viewport.style.background='center/contain no-repeat url(r'+id+'.webp)'}
}
let lastTile=0
function loop(ms){
 requestAnimationFrame(loop)
 const dt=Math.min(.08,(ms-then)/1000);then=ms
 let h=animate(ms);if(!renderer)return
 if(active&&dlg.open){
 if(!paused)motion+=dt;controls.autoRotate=spin;controls.autoRotateSpeed=2;controls.update(dt);pose(active,motion,h,true)
 let scale=Math.min(2,devicePixelRatio);render(active,Math.round(viewport.clientWidth*scale),Math.round(viewport.clientHeight*scale));return
 }
 if(ms-lastTile<32||dlg.open)return;lastTile=ms
 for(let {m,canvas,img,host,id,visible} of tiles){
 if(!visible||!m||!host.offsetWidth)continue
 let w=id===2?620:420,H=id===2?645:w
 if(canvas.width!==w){canvas.width=w;canvas.height=H;canvas.style.display='block';img.style.display='none'}
 camera(m,ms/1000,w/H);pose(m,ms/1000,h,false);render(m,w,H)
 let ctx=canvas.getContext('2d');ctx.clearRect(0,0,w,H);ctx.drawImage(renderer.domElement,0,0)
 }
}
requestAnimationFrame(loop)

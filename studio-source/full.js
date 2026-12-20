import * as T from 'three'
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js'
import {gunzipSync,strFromU8} from 'fflate'
const el=id=>document.getElementById(id),{sin,cos,PI,abs,min,max,exp}=Math,R=PI/180
const L=document.createElement('canvas');L.width=320;L.height=240;const c=L.getContext('2d');
const mini=location.hash==='#hero'||location.hash==='#build'
if(mini)document.documentElement.classList.add('mini')
function dot(x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,7);c.fill()}
function draw(i,t){
c.fillStyle='#000';c.fillRect(0,0,320,240);let step=(a,b=.4)=>min(1,max(0,(t-a)/b)),hit=(a,w=.14)=>exp(-(((t-a)/w)**2)),b=1-.96*hit(3.1,.08);
for(let d of [-1,1]){c.save();let x=160+d*53+([18,19,22,51].includes(i)?16*sin(2*t):i===29?-18:i===30?18:(i===9?0:5)*sin(t)),y=(i===9?59.607843:62)+(i===21&&d>0?27*(step(.4)-step(2)):[34,35,46].includes(i)?15:i===45?-14:0);
c.translate(x,y);if(i===9){c.translate(d*47.392157,0);c.scale(1.876751,1.876751)}if(i!==9&&![24,36].includes(i)){c.translate(d*14,0);c.scale(1.28,1.28)}let h=56*b;
if(i===10)h+=d*9;if(i===11)h=30+d*7;if(i===12)h=13;if(i===13)h=t<.6?50*(1-step(.1,.5)):d<0&&t>2&&t<4?10:0;
if(i===14&&d>0)h*=1-.97*hit(.8);if(i===17){h=28;c.rotate(-d*.2)}if(i===27)h*=1-.8*hit(.4);
if(i===28)h*=1-.55*step(0,2)-.38*hit(1);if(i===43)h=4;if(i===44)h*=.07+.93*step(d<0?.2:1);
if(i===15){c.beginPath();c.arc(0,12,24,3.48,5.95);c.lineWidth=10;c.lineCap='round';c.strokeStyle='#e5fff9';c.stroke();c.restore();continue}
if(i===24||i===36){for(let j=0;j<144;j++){let q=sin(j*48.2)*.5+.5;if(i===36&&q>t/2)continue;let a=i===24?sin(min(1,t/4)*PI):0,X=d*53+j%12*4.5-25,Y=Math.floor(j/12)*4.5-25;c.fillStyle='#dceaff';c.fillRect((X*cos(a*4)-Y*sin(a*4))*(1-a*.95)-d*53,(Y*cos(a*4)+X*sin(a*4))*(1-a*.95),4,4)}c.restore();continue}
if(h<.5){c.restore();continue}
c.beginPath();c.roundRect(-28,-h/2,56,h,9);c.shadowColor='#c4ddff88';c.shadowBlur=10;c.fillStyle='#deebff';c.fill();c.clip();c.shadowBlur=0;
let grad=c.createLinearGradient(0,-30,0,30);let cols=i<9?['#18304a','#719bbc']:i===16?['#fff','#ffbba8']:i===38?['#fff','#78e7c9']:[17,34].includes(i)?['#fff5da','#ffbc70']:i===43?['#a391d2','#8879ae']:['#fcffff','#c4d4f6'];grad.addColorStop(0,cols[0]);grad.addColorStop(1,cols[1]);c.fillStyle=grad;c.fillRect(-30,-45,60,90);
if([0,3,4,6,7,26].includes(i)){for(let j=0;j<32;j++){let X=26*sin(j*73+d),Y=(j*11.83+t*([3,26].includes(i)?0:i===6?9:31))%72-36;if(i===0){c.fillStyle='#e6faff88';c.fillRect(X,Y-8,1,8)}if(i===4){X=24*sin(t+j);Y=24*cos(t*.72+j*3)}dot(X,Y,i===4?1.7:1,i===4||i===7?'#ffc16d':'#f0faff')}}
if([1,2,23,37,39].includes(i)){for(let j=0;j<3;j++){c.fillStyle=i===39?'#f1a04c':i===2?['#aa95ff','#6ef3c5','#173149'][j]:['#b1f5f1','#54bad5','#277ea6'][j];for(let X=-28;X<=28;X++){let Y=(i===37?25-55*step(0,4):i===39?16:i===2?-15:0)+j*5+4*sin(X*.1+t*2+d+j)+(i===23?X*.55*sin(t):0);c.fillRect(X,Y,1,90)}}}
if(i===5){c.fillStyle='#efac7e';c.fillRect(-30,-30,60,60);dot(8,22-35*step(0,4),10,'#fff0bd');c.fillStyle='#59475f';c.fillRect(-30,12,60,22)}
if(i===8&&t%4>1&&t%4<1.3){c.fillStyle='white';c.fillRect(-30,-30,60,60)}
if([25,31,32,41].includes(i)){c.fillStyle='#12324b';c.fillRect(-30,-30,60,60);for(let X=-28;X<29;X++){let Y=sin(t*(i===32?10:5)+X*.17+d*(1-step(0,3)))*16*cos(X*.05);dot(X,Y,1.5,'#aff4ff')}}
if(i===40){c.fillStyle='#274868';c.fillRect(-30,-30,60,60);c.beginPath();c.roundRect(-24,-24,48,48,7);c.strokeStyle='white';c.lineWidth=3;c.setLineDash([27,157]);c.lineDashOffset=-t*77;c.stroke()}
if(i===42){c.fillStyle='#25374b';c.fillRect(-30,24*sin(t*14+d),60,3)}
if(i===38){c.beginPath();c.arc(0,0,t%2*30,0,7);c.lineWidth=3;c.strokeStyle='white';c.stroke()}
c.fillStyle='#12182a18';for(let x=-30;x<31;x+=3)c.fillRect(x,-44,.6,90);c.restore()}
if(i===18)dot(160+126*sin(2*t),120+70*cos(3*t),2,'#fff');
if(i===19)dot(108+100*sin(min(1,t/4)*PI),120-69*sin(t*1.57),2,'#fff');
if(i===20&&t<2)dot(108+10*sin(t*15),120+20*sin(8*t),2,'#ff9d55');
if(i===22)dot(160+22*sin(t*4),120+18*sin(t*8),3,'white');
if(i===26)for(let j=0;j<6;j++)dot(106+j*22,55+10*sin(j*3.4),1.7,'white');
}
function cpu(){
 const domElement=document.createElement('canvas'),ctx=domElement.getContext('2d'),matrix=new T.Matrix4(),proj=new T.Matrix4(),p=new T.Vector3()
 let W,H,img,z,buf,pts=new Float64Array(0)
 function setSize(w,h){let s=min(1.5,1250/max(w,h));W=domElement.width=Math.round(w*s);H=domElement.height=Math.round(h*s);img=ctx.createImageData(W,H);buf=new Uint32Array(img.data.buffer);z=new Float32Array(W*H)}
 function render(scene,cam){
 scene.updateMatrixWorld();cam.updateMatrixWorld();proj.multiplyMatrices(cam.projectionMatrix,cam.matrixWorldInverse)
 buf.fill(0);z.fill(-1e8)
 let tex=new Uint32Array(c.getImageData(0,0,320,240).data.buffer)
 scene.traverseVisible(m=>{
 if(!m.isMesh||m.material.map&&m.material.map.image!==L)return
 let eye=!!m.material.map,g=m.geometry,v=g.attributes.position.array,f=g.index.array,mat=m.material,hex=mat.color.getHex(),red=hex>>16,gr=hex>>8&255,bl=hex&255
 if(pts.length<v.length)pts=new Float64Array(v.length)
 matrix.multiplyMatrices(proj,m.matrixWorld)
 for(let i=0;i<v.length;i+=3){p.fromArray(v,i).applyMatrix4(matrix);pts[i]=(1+p.x)*W/2;pts[i+1]=(1-p.y)*H/2;pts[i+2]=(1-p.z)*100000}
 for(let i=0;i<f.length;i+=3){
 let a=3*f[i],b=3*f[i+1],d=3*f[i+2],x=pts[a],y=pts[a+1],u=pts[b]-x,r=pts[b+1]-y,h=pts[d]-x,k=pts[d+1]-y,det=u*k-r*h
 if(det>=-.03||pts[a+2]<=0)continue
 let x0=max(0,Math.ceil(x+min(0,u,h))),x1=min(W-1,Math.floor(x+max(0,u,h))),y0=max(0,Math.ceil(y+min(0,r,k))),y1=min(H-1,Math.floor(y+max(0,r,k)))
 if(x0>x1||y0>y1)continue
 let dz=pts[b+2]-pts[a+2],ez=pts[d+2]-pts[a+2],nx=(dz*k-ez*r)/det*W*.25/pts[a+2],ny=(ez*u-dz*h)/det*W*.25/pts[a+2]
 let glow=mat.emissive?.r?45:0,lit=mat.isMeshBasicMaterial?1:.57+.56*max(0,(.72+nx*.45+ny*.68)/Math.hypot(1,nx,ny)),spec=28/(1+18*((nx-.26)**2+(ny-.44)**2))
 let color=0xff000000|min(255,red*lit+spec+glow)|(min(255,gr*lit+spec+glow*.5)<<8)|(min(255,bl*lit+spec)<<16)
 for(let Y=y0;Y<=y1;Y++)for(let X=x0;X<=x1;X++){
 let l=((X-x)*k-(Y-y)*h)/det,n=((Y-y)*u-(X-x)*r)/det
 if(l<0||n<0||l+n>1)continue
 let j=Y*W+X,Z=pts[a+2]+l*dz+n*ez
 if(Z<=z[j])continue
 z[j]=Z;buf[j]=color
 if(eye){let U=(v[a]+l*(v[b]-v[a])+n*(v[d]-v[a]))/40.8+.5,V=.5-(v[a+1]+l*(v[b+1]-v[a+1])+n*(v[d+1]-v[a+1]))/30.6;let pixel=tex[min(239,V*240|0)*320+min(319,U*320|0)];if(pixel&0xffffff)buf[j]=pixel}
 }
 }
 })
 ctx.putImageData(img,0,0)
 let ground=scene.children.find(m=>m.isMesh&&m.visible&&m.material.map);if(ground){p.set(0,0,0).applyMatrix4(proj);ctx.save();ctx.globalCompositeOperation='destination-over';let radius=H*2.16*100/cam.position.length();ctx.translate((1+p.x)*W/2,(1-p.y)*H/2);ctx.scale(1,max(.09,cam.position.z/cam.position.length()*.45));ctx.globalAlpha=ground.material.opacity;ctx.drawImage(ground.material.map.image,-radius,-radius,radius*2,radius*2);ctx.restore()}
 }
 return {domElement,setSize,setPixelRatio(){},render,software:true}
}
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
 let shine=['Smoked glass','Range glass'].includes(o.n),lit=false,metal=[14,15,16,17,18].includes(o.src)||/Rim|Caster|Bearing/.test(o.n)
 if(lit)return new T.MeshBasicMaterial({color:0xfff3eb,toneMapped:false})
 return new T.MeshStandardMaterial({color:'#'+(shine?'08080c':hex),metalness:shine?.36:metal?.64:.12,roughness:shine?.16:metal?.29:.43,envMapIntensity:shine?.32:.74,side:T.DoubleSide})
}
let cuff,baseCuff
items.forEach((o,j)=>{
 const g=new T.Group(),node=new T.Group(),key=o.src||o.n
 stage.add(g);g.add(node);objs.push(g)
 let r=o.R;node.applyMatrix4(new T.Matrix4().set(...r[0],o.p[0],...r[1],o.p[1],...r[2],o.p[2],0,0,0,1))
 if(!gcache[key])gcache[key]=shapes[key].map(([color,points,indices])=>{
  let geo=new T.BufferGeometry(),pts=new Float32Array(decode(points).buffer)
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
eye.rotation.x=PI/2;eye.position.set(0,-31.9,104.3);objs[items.findIndex(o=>o.n==='Smoked glass')].add(eye)
const shadow=document.createElement('canvas');shadow.width=shadow.height=256;let ctx=shadow.getContext('2d'),grad=ctx.createRadialGradient(128,128,0,128,128,128)
grad.addColorStop(0,'#000f');grad.addColorStop(.52,'#0009');grad.addColorStop(1,'#0000');ctx.fillStyle=grad;ctx.fillRect(0,0,256,256)
let floor=new T.Mesh(new T.PlaneGeometry(202,156),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}));floor.position.z=-.3;scene.add(floor)
names.forEach((n,i)=>$('scene').add(new Option(n,i)));$('scene').value=9
let time=0,playing=false,auto=false,manual=false,mode='home',solo=false,selected=-1,t0=performance.now(),last=t0,pan=0,tilt=0,zoom=1,yaw=-.55,alt=.045,ex=0,amt=0,dist=205,aim=vec(0,0,76),idle=true
const clips=[[0,-.85,.38,560,0,0,75],[1,-.64,.33,530,0,0,75],[3,-.41,.88,39,-29,-9,30],[4.6,-.24,1,34,-29,-10,30],[5.8,-.45,.92,125,0,0,25],[7,-.55,.7,99,-9,0,24],[8,-.68,.55,32,-29,-10,29],[9.5,-.43,.7,31,-29,-10,28],[11,-.64,.82,156,0,0,34],[13,-1.05,.22,171,0,0,35],[14.6,-.43,-.86,142,0,0,25],[15.6,-.4,-.89,45,-30,-33,13],[16.9,-.22,-1.04,43,-30,-33,14],[18,-.62,-.65,155,0,0,20],[19.6,-.84,.42,148,0,0,48],[21,-.32,.29,95,0,0,70],[22.5,.57,.29,178,0,0,142],[24,.23,.14,135,0,-5,146],[25.5,-.58,.08,152,0,-7,148],[26.6,-.67,.22,46,-36,-26,125],[27.9,-.3,.08,35,-37,-26,125],[29,.66,.25,165,0,-10,145],[30.3,.25,.13,240,0,0,88],[32,-.55,.055,200,0,0,74]]
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>x*x*(3-2*x),smooth=(a,b,x)=>ease(clamp((x-a)/(b-a)))
function film(){
 let i=0;while(i<clips.length-2&&time>clips[i+1][0])i++
 let v=clips[i],w=clips[i+1],f=ease((time-v[0])/(w[0]-v[0]))
 let [,a,b,d,x,y,z]=v.map((p,j)=>p+(w[j]-p)*f)
 yaw=a;alt=b;ex=amt=1-smooth(30,32,time);dist=d;aim.set(x,y,z)
 let ix=[2,5,10,14,18.8,21.6,25,30].filter(t=>time>=t).length
 title('Assembly',['96 parts','Heat-set inserts','Drive & clamps','Power & sensors','Deck & floor','Pan joint','Head & tilt','Display stack','First light'][ix],ix+1)
}
const tracks=items.map((o,j)=>{
 let insert=/insert$/.test(o.n),bolt=/screw$/.test(o.n),axis=vec(...o.R.map(r=>r[2])).multiplyScalar(insert?-1:1)
 let a=0,b=0,v=vec(...o.e),head=j>=70
 if(j===52)v.set(0,0,0)
 else if(insert||bolt){
 let pair=j-(insert?1:0)
 ;[a,b]=pair<9?(insert?[10.6,11.8]:[15.3,16.85]):pair<41?(insert?[3.1,4.55]:[7.6,9.48]):pair<49?(insert?[13.8,14.7]:[17.9,18.75]):(insert?[22.7,23.8]:[26.3,27.94])
 }else if(j===19||j===35){a=5;b=6.36;v.set(0,0,42)}
 else if(j===24||j===40){a=6.34;b=7.57;v.set(0,0,31)}
 else if(j>=9&&j<=40){a=12.6;b=14;if([15,31,16,32].includes(j)){a=16.9;b=17.6;v.set(0,0,-32)}else v.set(Math.sign(o.center[0])*52,0,0)}
 else if(j===51){a=17.2;b=17.95;v.set(0,0,-46)}
 else if(j===53||!j){a=11.8;b=13.25;v.set(0,0,84)}
 else if(j<65){a=j===54?10.65:9.74+(j%5)*.12;b=a+1.12;v.set(0,0,56)}
 else if(j<70){a=19+(j===65?0:j===67?.25:j===68?.48:j===66?.68:1.12);b=a+1.14;v.set(0,0,44)}
 else if(j===91){a=21.3;b=22.7;v.set(0,57,0)}
 else if(j===85||j>=92){a=({85:24.25,92:25.24,93:28,94:28.65,95:29.25})[j];b=a+.87;v.set(0,-53,0)}
 else {a=22.48+(j%5)*.24;b=a+1.12;v.set(0,-45,0)}
 let start=vec(...o.e);start.z+=head?82:['Base','Drive','Wheels','Shell','Power'].includes(o.g)?-32:0
 return {a,b,v,head,axis,p:vec(...o.p),start,insert,bolt}
})
// Presentation tools, separate from the 96 CAD items. Local +Z faces away from the work.
const hotTool=new T.Group(),bit=new T.Group()
stage.add(hotTool,bit)
function metalPart(parent,z,h,r,s,color,n=36){
 const m=new T.Mesh(new T.CylinderGeometry(s,r,h,n),new T.MeshStandardMaterial({color,metalness:.78,roughness:.29}))
 m.rotation.x=PI/2;m.position.z=z+h/2;parent.add(m);return m
}
metalPart(hotTool,-1,1,.69,.78,0xa45b33);metalPart(hotTool,0,3,1.55,1.56,0xd68c52)
metalPart(hotTool,3,4,1.56,2.7,0xce8355);metalPart(hotTool,7,11,2.7,2.7,0x8c919c)
metalPart(hotTool,18,33,3.5,3.5,0x2d3036)
for(let k=0;k<2;k++){let head=new T.Mesh(new T.BoxGeometry(.32,1.67,.75),material('999ba8',{n:'Rim'}));head.position.z=-.23;head.rotation.z=k*PI/2;bit.add(head)}
metalPart(bit,0,2,.63,1.48,0x8893a0);metalPart(bit,2,12,1.48,1.48,0x8893a0,6);metalPart(bit,14,1,1.48,2.64,0x43474c)
metalPart(bit,15,23,2.64,2.64,0x242931);metalPart(bit,16,.8,2.68,2.68,0xd39252)
function toolsPose(){
 hotTool.visible=bit.visible=false
 if(mode!=='film'||renderer.software)return
 for(let j of [21,20,1,70]){
 const {a,b,axis,p,insert}=tracks[j]
 if(time<a-.27||time>b+.48)continue
 const tool=insert?hotTool:bit,target=objs[j]
 tool.visible=true;tool.scale.setScalar(j===1?1.44:1)
 tool.quaternion.setFromUnitVectors(up,axis).premultiply(target.quaternion)
 let h=insert?0:j===1?5.06:3.65
 tool.position.copy(p).applyQuaternion(target.quaternion).add(target.position).addScaledVector(axis,h+55*(1-smooth(a-.27,a+.15,time)+smooth(b,b+.48,time)))
 }
}

function assembly(g,j){
 g.userData.film=true;const {a,b,v,head,axis,p,start,insert,bolt}=tracks[j],f=b?1-smooth(a,b,time):0
 const initial=1-smooth(.84,1.82,time),show=j===52?1:smooth(a-.48,a+.07,time),opacity=max(initial,show)
 g.visible=opacity>.004
 if(time>13.6&&![0,51,52,53,66,67,68,69,91,94,95].includes(j)&&j<65&&((j>=49&&j<=64)||[19,35,20,21,22,23,24,36,37,38,39,40].includes(j)))g.visible=false
 if(time>18.8&&j<49&&/insert|screw/.test(items[j].n))g.visible=false
 if(time>30.2&&j>=70&&j<=90&&!(j>=81&&j<=84))g.visible=false
 if(!g.visible)return
 g.children[0].children.forEach(m=>{m.material.forceSinglePass=true;m.material.transparent=opacity<.999;m.material.opacity=opacity})
 g.quaternion.identity();g.position.copy(v).multiplyScalar(f)
 if(insert||bolt){
 let m3=items[j].src===15,travel=m3?5.5:3.8
 let engaged=1-smooth(a+.26*(b-a),b,time)
 let lift=bolt?travel*engaged+10*(1-smooth(a,a+.26*(b-a),time)):12*f
 if(bolt)g.quaternion.setFromAxisAngle(axis,2*PI*travel/(m3?.5:.4)*engaged*(1-initial))
 g.position.copy(p).sub(p.clone().applyQuaternion(g.quaternion)).addScaledVector(axis,lift)
 }
 if(head)g.position.z+=36*(1-smooth(30,31.6,time))
 g.position.lerp(start,initial)
}
function title(k,n,i){$('unit').textContent='0'+i+'  /  '+k;$('title').textContent=n}
function stop(){playing=false;$('play').textContent='▶  Assemble'}
function cancel(){stop();if(mode==='film'){mode='free';ex=amt}idle=false}
function pick(j){
 selected=j;$('part').value=j;let o=items[j];$('read').textContent=o?o.g+'  /  '+(o.src===15?'M3 × 8 mm deck screw':o.src?'Imported STEP':'R09 design or reference')+' · '+o.size.join(' × ')+' mm':'96 assembly items · select a part to inspect'
 $('solo').disabled=j<0
 for(let m of all)if(m.material.emissive)m.material.emissive.setHex(m.userData.id===j&&!solo?0x61301b:0)
 if(j>=0){$('tip').hidden=false;$('tip').textContent=o.n+'  ·  '+o.size.join(' × ')+' mm'}else $('tip').hidden=true
}
function state(m){
 stop();mode=m;manual=false;idle=true;solo=false;pick(-1);zoom=1;time=0;ex=m==='explode'?1:0;alt=m==='face'?0:m==='explode'?.345:.038;yaw=m==='face'?0:m==='explode'?-.92:-.56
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
function resize(){let w=host.clientWidth,h=host.clientHeight;renderer.setPixelRatio(min(mini?1.55:2,devicePixelRatio));renderer.setSize(w,h,false);cam.aspect=w/h;cam.setViewOffset(w,h,0,h*(mini?0:w<780?.025:.05),w,h);cam.updateProjectionMatrix()}
window.addEventListener('resize',resize);resize()
const up=vec(0,0,1),right=vec(1,0,0),pivot=vec(0,0,92.5),cutNames=/^(Monocoque|Lower shell|Head tub|Bezel$|Smoked glass|Display carrier|Light mask|Side key|Key print|Range glass|Wheel cover|Tyre|Rim|Index|Neck cuff|Bezel\d)/
let sleeping=false,previous=-1,build=location.hash==='#build'
window.addEventListener('resize',()=>previous=-1)
function frame(ms){if(sleeping||build&&time===previous){requestAnimationFrame(frame);return}
 previous=time;let dt=min(.4,(ms-last)/1000);last=ms
 if(playing){time=min(32,time+dt);if(time===32){stop();mode='home';idle=true;title('Exterior','At rest',1)}}
 if(mode==='film')film()
 else{
  amt+=(ex-amt)*(1-exp(-dt*6));let o=items[selected],target=vec(0,0,mode==='face'?112:73.5+21*amt)
  let d=mode==='face'?70:203+amt*350
  if(solo&&o){target.set(...o.center);d=max(...o.size)*1.8}
  aim.lerp(target,1-exp(-dt*8));dist+=(d-dist)*(1-exp(-dt*7))
 }
 let i=+$('scene').value,t=(ms-t0)*.001
 if(t>5.4&&auto){$('next').onclick();t=0;i=+$('scene').value}
 let a=sin(t),b=sin(2*t),u=smooth(0,1.2,t)
 let A=({10:23,11:-28,17:43,18:16*b,20:16*sin(t*11)*exp(-t),29:-49,30:49,47:-90,48:90,50:22*sin(5*t)*exp(-t*.5),51:41*a,52:-21}[i]??(i>=43?0:5*a))*u
 let B=({3:19,10:9,13:-11,15:6*sin(t*6)*exp(-t),16:-11,27:-10*sin(t*4)*exp(-t),33:17,34:-15,35:-12,43:-14,44:-14+17*u,45:20,46:-15,49:12*sin(4*t)*exp(-t*.45),51:2+13*b}[i]??2*a)
 if(manual){A=+$('pa').value;B=+$('ti').value}
 if(mode==='film'){A=B=pan=tilt=0}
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
  if(mode==='film'){assembly(g,j);return}
  if(g.userData.film){g.children[0].children.forEach(m=>{m.material.transparent=false;m.material.opacity=1});g.userData.film=false}
  if(location.hash!=='#hero'&&!solo&&mode==='home'&&amt<.001&&selected<0&&j!==91&&j!==94&&j!==95&&!cutNames.test(o.n)&&![67,68,66].includes(j))g.visible=false
  if(head){g.position.copy(p);g.quaternion.copy(qh)}else if(joint)g.quaternion.copy(q)
  if(!solo){
   let split=smooth(.07,.82,amt)
   if(head)g.position.z+=82*split
   if(o.g==='Base'||o.g==='Drive'||o.g==='Wheels'||o.g==='Shell'||o.g==='Power')g.position.z-=32*split
   let f=o.g==='Face'?smooth(0,.68,amt):o.g==='Shell'?smooth(.02,.75,amt):o.g==='Wheels'?smooth(.12,.83,amt):smooth(.26,1,amt)
   g.position.addScaledVector(vec(...o.e),f)
   if(o.g==='Wheels'&&!/Caster|Axle/.test(o.n)){let dx=({52:Math.sign(o.center[0]),53:1}[i]||0)*sin(t*1.35)*1.6;g.rotateX(dx);g.position.y+=22*sin(dx);g.position.z+=22*(1-cos(dx))}
  }
 })
 toolsPose();eye.visible=mode!=='film'||time>30.8||time<.8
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
 if(typeof e.data?.build==='number'){mode='film';playing=idle=false;time=32*clamp(e.data.build);sleeping=false}
 if(e.data==='greet')greet()
 if(e.data==='explode'||e.data==='home')state(e.data)
 if(e.data==='sleep')sleeping=true
 if(e.data==='wake')sleeping=false
 })
}
if(location.hash==='#film')$('play').click()

if(location.hash==='#build'){mode='film';idle=false;sleeping=true;parent.postMessage('prepared','*')}
pick(-1);frame(last)
}
main().catch(e=>{console.error(e);$('error').hidden=false;$('error').textContent='Open index.html in a browser with WebGL 2 enabled.';document.querySelector('footer').hidden=true})

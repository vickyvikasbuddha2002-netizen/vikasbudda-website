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
 $('part').add(new Option('P'+String(j).padStart(3,'0')+' · '+o.n.replace(/([a-z])(-?1)$/,'$1 $2'),j))
})
let faceTex=new T.CanvasTexture(L);faceTex.colorSpace=T.SRGBColorSpace;faceTex.minFilter=T.LinearFilter;faceTex.generateMipmaps=false
const eye=new T.Mesh(new T.PlaneGeometry(40.8,30.6),new T.MeshBasicMaterial({map:faceTex,toneMapped:false,transparent:true,blending:T.AdditiveBlending,depthWrite:false}))
eye.rotation.x=PI/2;eye.position.set(0,-31.9,104.3);objs[items.findIndex(o=>o.n==='Smoked glass')].add(eye)
const shadow=document.createElement('canvas');shadow.width=shadow.height=256;let ctx=shadow.getContext('2d'),grad=ctx.createRadialGradient(128,128,0,128,128,128)
grad.addColorStop(0,'#000f');grad.addColorStop(.52,'#0009');grad.addColorStop(1,'#0000');ctx.fillStyle=grad;ctx.fillRect(0,0,256,256)
let floor=new T.Mesh(new T.PlaneGeometry(202,156),new T.MeshBasicMaterial({map:new T.CanvasTexture(shadow),transparent:true,depthWrite:false}));floor.position.z=-.3;scene.add(floor)
names.forEach((n,i)=>$('scene').add(new Option(n,i)));$('scene').value=9
let time=0,playing=false,auto=false,manual=false,mode='home',solo=false,selected=-1,t0=performance.now(),last=t0,pan=0,tilt=0,zoom=1,yaw=-.55,alt=.045,ex=0,amt=0,dist=205,aim=vec(0,0,76),idle=true
const steps=[{"title": "Inside VIX", "ids": [], "note": "Select a part or scroll to build. Teal shows proposed supports. Fit reviews show unresolved joints in place.", "view": [-0.82, 0.36, 525, 0, 0, 78], "move": null, "tag": "Exploded", "present": [], "ref": ""}, {"title": "Drive tray", "ids": [52], "note": "Start with the shallow motor pockets facing up. Check both saddles and the encoder reliefs.", "view": [-0.6, 0.94, 118, 0, 0, 21], "move": null, "tag": "Fit", "present": [52], "ref": "P052"}, {"title": "Motor inserts", "ids": [21], "note": "Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.", "view": [-0.43, 0.8, 32, -29.0, -10.6, 28.0], "move": [0.0, 0.0, 10.0], "tag": "Heat set \u00b7 1 / 4", "present": [52, 21], "ref": "P021"}, {"title": "Motor inserts", "ids": [23], "note": "Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.", "view": [-0.43, 0.8, 32, -29.0, 10.6, 28.0], "move": [0.0, 0.0, 10.0], "tag": "Heat set \u00b7 2 / 4", "present": [52, 21, 23], "ref": "P023"}, {"title": "Motor inserts", "ids": [37], "note": "Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.", "view": [-0.43, 0.8, 32, 29.0, -10.6, 28.0], "move": [0.0, 0.0, 10.0], "tag": "Heat set \u00b7 3 / 4", "present": [52, 21, 23, 37], "ref": "P037"}, {"title": "Motor inserts", "ids": [39], "note": "Press one M2 insert straight into the tray boss. Stop flush and let it cool before loading the thread.", "view": [-0.43, 0.8, 32, 29.0, 10.6, 28.0], "move": [0.0, 0.0, 10.0], "tag": "Heat set \u00b7 4 / 4", "present": [52, 21, 23, 37, 39], "ref": "P039"}, {"title": "Floor inserts", "ids": [42], "note": "Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.", "view": [-0.38, -0.81, 32, -28, 19, 6], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 1 / 4", "present": [52, 21, 23, 37, 39, 42], "ref": "P042"}, {"title": "Floor inserts", "ids": [44], "note": "Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.", "view": [-0.38, -0.81, 32, 28, 19, 6], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 2 / 4", "present": [52, 21, 23, 37, 39, 42, 44], "ref": "P044"}, {"title": "Floor inserts", "ids": [46], "note": "Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.", "view": [-0.38, -0.81, 32, -7, -9, 6], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 3 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46], "ref": "P046"}, {"title": "Floor inserts", "ids": [48], "note": "Flip the tray. Seat the M2 insert from below. Keep the post clear of the sensor channel.", "view": [-0.38, -0.81, 32, 7, -9, 6], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 4 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48], "ref": "P048"}, {"title": "Left gearmotor", "ids": [19], "note": "Lay the N20 in the saddle, shaft out. Keep the encoder and leads clear of the bridge.", "view": [-0.68, 0.72, 70, -22, 0, 23], "move": [0, 0, 18], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19], "ref": "P019"}, {"title": "Left bridge", "ids": [24], "note": "Straddle the gearbox. Align both clearance holes with the cooled inserts.", "view": [-0.65, 0.66, 55, -29, 0, 26], "move": [0, 0, 18], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24], "ref": "P024"}, {"title": "Left clamp", "ids": [20], "note": "Start the M2 \u00d7 6 through the bridge. Alternate sides for final seating. Check shaft freedom.", "view": [-0.55, 0.6, 32, -29.0, -10.6, 27.85], "move": [0.0, 0.0, 12.0], "tag": "Drive \u00b7 1 / 2", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20], "ref": "P020"}, {"title": "Left clamp", "ids": [22], "note": "Start the M2 \u00d7 6 through the bridge. Alternate sides for final seating. Check shaft freedom.", "view": [-0.55, 0.6, 32, -29.0, 10.6, 27.85], "move": [0.0, 0.0, 12.0], "tag": "Drive \u00b7 2 / 2", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22], "ref": "P022"}, {"title": "Right gearmotor", "ids": [35], "note": "Lay the N20 in the saddle, shaft out. Keep the encoder and leads clear of the bridge.", "view": [0.68, 0.72, 70, 22, 0, 23], "move": [0, 0, 18], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35], "ref": "P035"}, {"title": "Right bridge", "ids": [40], "note": "Straddle the gearbox. Align both clearance holes with the cooled inserts.", "view": [0.65, 0.66, 55, 29, 0, 26], "move": [0, 0, 18], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40], "ref": "P040"}, {"title": "Right clamp", "ids": [36], "note": "Start the M2 \u00d7 6 through the bridge. Alternate sides for final seating. Check shaft freedom.", "view": [0.55, 0.6, 32, 29.0, -10.6, 27.85], "move": [0.0, 0.0, 12.0], "tag": "Drive \u00b7 1 / 2", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36], "ref": "P036"}, {"title": "Right clamp", "ids": [38], "note": "Start the M2 \u00d7 6 through the bridge. Alternate sides for final seating. Check shaft freedom.", "view": [0.55, 0.6, 32, 29.0, 10.6, 27.85], "move": [0.0, 0.0, 12.0], "tag": "Drive \u00b7 2 / 2", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38], "ref": "P038"}, {"title": "Pan shelf", "ids": [114], "tag": "Revised tray", "note": "After both clamps are seated, bond the separate shelf to the two tray posts. Verify the joint under servo load.", "view": [-0.5, 0.66, 59, -4, 0, 30], "move": [0, 0, 14], "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114], "ref": "P114"}, {"title": "Pan servo", "ids": [64, 112], "note": "Locate the MG90S between the two proposed stops. Check spline alignment. A positive hold-down still needs design.", "view": [-0.74, 0.55, 73, -5, 0, 41], "move": [0, 0, 18], "tag": "Review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 112], "ref": "P064 \u00b7 P112"}, {"title": "Battery cradle", "ids": [55, 113], "note": "Seat the cradle on both raised ribs, against the proposed fences. Verify retention before fitting a cell. Apply the teal support after positioning.", "view": [0.65, 0.61, 112, 24, 0, 36], "move": [0, 0, 18], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 112, 113], "blocked": [113], "post": true, "ref": "P055 \u00b7 P113"}, {"title": "Cell fit", "ids": [54], "note": "Check the 18650 envelope in its cradle. Contacts, restraint and service access need validation.", "view": [0.7, 0.58, 106, 24, 0, 46], "move": [0, 0, 18], "tag": "Review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 112, 113], "ref": "P054"}, {"title": "Front caster", "ids": [15], "note": "Seat the flange in the underside recess. Verify its hole pattern before choosing hardware. The tray holes alone do not secure it.", "view": [-0.61, -0.71, 51, 0.0, -22.0, 7.79], "move": [0, 0, -16], "tag": "Review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 112, 113], "ref": "P015"}, {"title": "Rear caster", "ids": [31], "note": "Seat the flange in the underside recess. Verify its hole pattern before choosing hardware. The tray holes alone do not secure it.", "view": [-0.61, -0.71, 51, 0.0, 22.0, 7.79], "move": [0, 0, -16], "tag": "Review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 112, 113], "ref": "P031"}, {"title": "Upper body", "ids": [53], "note": "Switch to the orange shell. Look up through its open base at the deck bosses and board ledges.", "view": [0.59, -0.78, 155, 0, 0, 36], "move": null, "tag": "New station", "present": [53], "ref": "P053"}, {"title": "Deck inserts", "ids": [2], "note": "Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.", "view": [-0.35, -0.73, 39, -30.0, -33.0, 18.16], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 1 / 4", "present": [53, 2], "ref": "P002"}, {"title": "Deck inserts", "ids": [4], "note": "Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.", "view": [-0.35, -0.73, 39, -30.0, 33.0, 18.16], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 2 / 4", "present": [53, 2, 4], "ref": "P004"}, {"title": "Deck inserts", "ids": [6], "note": "Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.", "view": [-0.35, -0.73, 39, 8.0, 35.0, 18.16], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 3 / 4", "present": [53, 2, 4, 6], "ref": "P006"}, {"title": "Deck inserts", "ids": [8], "note": "Heat-set the M3 insert from the open underside. Keep the brass flush with the boss face.", "view": [-0.35, -0.73, 39, 8.0, -35.0, 18.16], "move": [-0.0, -0.0, -10.0], "tag": "Heat set \u00b7 4 / 4", "present": [53, 2, 4, 6, 8], "ref": "P008"}, {"title": "Motion sensor", "ids": [59, 99], "note": "Locate the MPU6050 on the upper rear rails. Fill both gaps with dielectric film. Confirm axis orientation.", "view": [-0.52, 0.82, 79, -4.0, 23.0, 56.3], "move": [0, 0, 2], "tag": "Seat detail", "present": [53, 2, 4, 6, 8, 59, 99], "ref": "P059 \u00b7 P099"}, {"title": "Charge controller", "ids": [60], "note": "The rear port stops a straight slide. Check the USB opening with a real plug before fixing this shelf.", "view": [-0.52, 0.82, 79, -2.0, 22.75, 42.27], "move": null, "tag": "Fit review", "present": [53, 2, 4, 6, 8, 59, 60, 99], "blocked": [53], "ref": "P060"}, {"title": "Auxiliary controller", "ids": [56, 98], "note": "Seat the RP2040 Zero on the two proposed lower spacers. Check header and plug access.", "view": [-0.52, 0.82, 79, -5.0, 25.0, 29.9], "move": [0, 0, 3], "tag": "Seat detail", "present": [53, 2, 4, 6, 8, 59, 60, 56, 98, 99], "ref": "P056 \u00b7 P098"}, {"title": "Upper converter", "ids": [50, 97], "note": "Support both short edges on insulating spacers. Confirm adjustment access before installing the second board.", "view": [-0.52, 0.82, 79, -26.5, 0.0, 45.8], "move": [0, 0, 5], "tag": "Seat detail", "present": [53, 2, 4, 6, 8, 59, 60, 56, 50, 97, 98, 99], "ref": "P050 \u00b7 P097"}, {"title": "Lower converter", "ids": [49, 96], "note": "Only the last 0.46 mm is shown. The upper converter blocks a top-down installation. Use a removable rail for access.", "view": [-0.52, 0.82, 79, -26.5, 0.0, 38.55], "move": [0, 0, 0.46], "tag": "Seat detail", "present": [53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 96, 97, 98, 99], "ref": "P049 \u00b7 P096"}, {"title": "Power switch", "ids": [61], "note": "The converter blocks the switch body. A removable rear switch panel is needed. Check lever travel.", "view": [-0.52, 0.82, 79, -23.0, 31.5, 47.0], "move": null, "tag": "Fit review", "present": [53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 96, 97, 98, 99], "blocked": [50, 53, 97], "ref": "P061"}, {"title": "Range sensor", "ids": [62, 63], "note": "The range module catches the front wall. Check a removable locating bracket before bonding.", "view": [-0.52, 0.31, 79, 0.0, -31.0, 43.5], "move": null, "tag": "Fit review", "present": [53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 96, 97, 98, 99], "blocked": [53], "ref": "P062 \u00b7 P063"}, {"title": "Range window", "ids": [0], "note": "The optical window has a line-to-line fit. Verify a perimeter clearance and the sensor response before bonding.", "view": [-0.52, 0.82, 54, 0.0, -36.7, 42.0], "move": null, "tag": "Fit review", "present": [53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 96, 97, 98, 99], "ref": "P000"}, {"title": "Motor driver", "ids": [57, 58], "note": "Seat the DRV8833 on the front rails. Route motor leads away from the gearboxes. The chip belongs to the board.", "view": [-0.52, 0.82, 79, -5.0, -24.0, 30.0], "move": [0, 0, 5], "tag": "Seat detail", "present": [53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 96, 97, 98, 99], "ref": "P057 \u00b7 P058"}, {"title": "Deck alignment", "ids": [], "note": "Compare shaft slots, servo spline and deck bosses before joining the two subassemblies. Check the wire route separately.", "view": [-0.83, 0.22, 166, 0, 0, 35], "move": null, "tag": "Join check", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 96, 97, 98, 99, 112, 113], "ref": ""}, {"title": "Deck screws", "ids": [1], "note": "Feed an M3 \u00d7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.", "view": [-0.45, -0.8, 39, -30.0, -33.0, 16.91], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 1 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 96, 97, 98, 99, 112, 113], "ref": "P001"}, {"title": "Deck screws", "ids": [5], "note": "Feed an M3 \u00d7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.", "view": [-0.45, -0.8, 39, 8.0, 35.0, 16.91], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 2 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 96, 97, 98, 99, 112, 113], "ref": "P005"}, {"title": "Deck screws", "ids": [3], "note": "Feed an M3 \u00d7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.", "view": [-0.45, -0.8, 39, -30.0, 33.0, 16.91], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 3 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 96, 97, 98, 99, 112, 113], "ref": "P003"}, {"title": "Deck screws", "ids": [7], "note": "Feed an M3 \u00d7 8 from below. Start the diagonal pair first and finish evenly. Check seating on all four bosses.", "view": [-0.45, -0.8, 39, 8.0, -35.0, 16.91], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 4 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 96, 97, 98, 99, 112, 113], "ref": "P007"}, {"title": "Lower shell", "ids": [51], "note": "Start a separate floor assembly. Turn the sensor channels upward. Keep the caster windows clear.", "view": [-0.81, 1.04, 139, 0, 0, 7], "move": null, "tag": "New station", "present": [51], "ref": "P051"}, {"title": "Edge sensor", "ids": [16, 100], "note": "Place the TCRT5000 face down on the saddle. Align the optics with the underside slots. Bond only on the clear edges. Apply the teal support after positioning.", "view": [-0.46, 1, 77, -20, -14, 9], "move": [0, 0, 18], "tag": "Fit", "present": [51, 16, 100], "blocked": [100], "post": true, "ref": "P016 \u00b7 P100"}, {"title": "Optical baffle", "ids": [17, 101], "note": "Check both apertures from below. Seal the baffle perimeter without coating the sensor lenses. Apply the teal support after positioning.", "view": [-0.51, -0.83, 74, -20, -14, 5], "move": [0, 0, -16], "tag": "Fit", "present": [51, 16, 17, 100, 101], "blocked": [101], "post": true, "ref": "P017 \u00b7 P101"}, {"title": "Edge sensor", "ids": [32, 102], "note": "Place the TCRT5000 face down on the saddle. Align the optics with the underside slots. Bond only on the clear edges. Apply the teal support after positioning.", "view": [0.46, 1, 77, 20, -14, 9], "move": [0, 0, 18], "tag": "Fit", "present": [51, 16, 17, 32, 100, 101, 102], "blocked": [102], "post": true, "ref": "P032 \u00b7 P102"}, {"title": "Optical baffle", "ids": [33, 103], "note": "Check both apertures from below. Seal the baffle perimeter without coating the sensor lenses. Apply the teal support after positioning.", "view": [0.51, -0.83, 74, 20, -14, 5], "move": [0, 0, -16], "tag": "Fit", "present": [51, 16, 17, 32, 33, 100, 101, 102, 103], "blocked": [103], "post": true, "ref": "P033 \u00b7 P103"}, {"title": "Floor alignment", "ids": [], "note": "Check both caster cutouts, the IR channels and all four screw holes. The ball surfaces must reach the desk.", "view": [-0.77, -0.75, 155, 0, 0, 12], "move": null, "tag": "Join check", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": ""}, {"title": "Floor screws", "ids": [41], "note": "Pass the M2 \u00d7 6 through the floor into the tray insert. Confirm that neither board is pinched.", "view": [-0.42, -0.69, 32, -28.0, 19.0, 6.15], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 1 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P041"}, {"title": "Floor screws", "ids": [47], "note": "Pass the M2 \u00d7 6 through the floor into the tray insert. Confirm that neither board is pinched.", "view": [-0.42, -0.69, 32, 7.0, -9.0, 6.15], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 2 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P047"}, {"title": "Floor screws", "ids": [43], "note": "Pass the M2 \u00d7 6 through the floor into the tray insert. Confirm that neither board is pinched.", "view": [-0.42, -0.69, 32, 28.0, 19.0, 6.15], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 3 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P043"}, {"title": "Floor screws", "ids": [45], "note": "Pass the M2 \u00d7 6 through the floor into the tray insert. Confirm that neither board is pinched.", "view": [-0.42, -0.69, 32, -7.0, -9.0, 6.15], "move": [-0.0, -0.0, -12.0], "tag": "Drive \u00b7 4 / 4", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P045"}, {"title": "Left axle seal", "ids": [18], "note": "Locate the seal on the arch wall. Keep it off the rotating shaft.", "view": [-1.13, 0.32, 77, -44, 0, 22], "move": [-15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P018"}, {"title": "Left drive hub", "ids": [10], "note": "Match the bore to the N20 shaft. Check axial retention and torque transfer before driving.", "view": [-1.13, 0.32, 77, -44, 0, 22], "move": [-15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P010"}, {"title": "Left tyre", "ids": [9], "note": "The tyre needs elastic stretch over the hub. Inspect the seated bead and arch clearance.", "view": [-1.13, 0.32, 77, -44, 0, 22], "move": null, "tag": "Fit review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "blocked": [10], "ref": "P009"}, {"title": "Left trim ring", "ids": [11], "note": "Centre the ring on the wheel face. Keep the running surface clear.", "view": [-1.13, 0.32, 77, -44, 0, 22], "move": [-15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P011"}, {"title": "Left wheel cover", "ids": [12, 13, 14], "note": "Align the index marks and bond the disc to the hub face. Check runout.", "view": [-1.13, 0.32, 77, -44, 0, 22], "move": [-15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P012 \u00b7 P013 \u00b7 P014"}, {"title": "Right axle seal", "ids": [34], "note": "Locate the seal on the arch wall. Keep it off the rotating shaft.", "view": [1.13, 0.32, 77, 44, 0, 22], "move": [15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P034"}, {"title": "Right drive hub", "ids": [26], "note": "Match the bore to the N20 shaft. Check axial retention and torque transfer before driving.", "view": [1.13, 0.32, 77, 44, 0, 22], "move": [15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P026"}, {"title": "Right tyre", "ids": [25], "note": "Check the second tyre bead and arch. The rubber fit needs a physical test.", "view": [1.13, 0.32, 77, 44, 0, 22], "move": null, "tag": "Fit review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "blocked": [26], "ref": "P025"}, {"title": "Right trim ring", "ids": [27], "note": "Centre the ring on the wheel face. Keep the running surface clear.", "view": [1.13, 0.32, 77, 44, 0, 22], "move": [15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P027"}, {"title": "Right wheel cover", "ids": [28, 29, 30], "note": "Align the index marks and bond the disc to the hub face. Check runout.", "view": [1.13, 0.32, 77, 44, 0, 22], "move": [15, 0, 0], "tag": "Fit", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P028 \u00b7 P029 \u00b7 P030"}, {"title": "Turntable", "ids": [67], "note": "Centre the ring around the servo opening. Verify free rotation and axial retention.", "view": [-0.58, 0.5, 107, 0, 0, 70], "move": [0, 0, 18], "tag": "Joint review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 67, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P067"}, {"title": "Bearing rim", "ids": [68], "note": "Seat the rim on the annulus. Check the thrust surface before loading the head.", "view": [-0.58, 0.5, 107, 0, 0, 70], "move": [0, 0, 18], "tag": "Joint review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 67, 68, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P068"}, {"title": "Pan horn", "ids": [65], "note": "Centre the servo, align the horn and verify the spline screw before covering it.", "view": [-0.58, 0.5, 107, 0, 0, 70], "move": [0, 0, 18], "tag": "Joint review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 67, 68, 65, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P065"}, {"title": "Pivot carrier", "ids": [66], "note": "Register the carrier holes with the horn. Confirm the horn fasteners and cable clearance.", "view": [-0.58, 0.5, 107, 0, 0, 70], "move": [0, 0, 18], "tag": "Joint review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 67, 68, 65, 66, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P066"}, {"title": "Neck cuff", "ids": [69], "note": "Fit the flexible lip around the rim. Leave slack for pan and pitch. Check the full sweep.", "view": [-0.58, 0.5, 107, 0, 0, 70], "move": [0, 0, 18], "tag": "Joint review", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 67, 68, 65, 66, 69, 96, 97, 98, 99, 100, 101, 102, 103, 112, 113], "ref": "P069"}, {"title": "Head tub", "ids": [91], "note": "Set the face opening toward you. Check the lower neck slot, side guides and four insert bosses.", "view": [-0.4, 0.25, 144, 0, 0, 112], "move": null, "tag": "New station", "present": [91], "ref": "P091"}, {"title": "Display inserts", "ids": [71], "note": "Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.", "view": [-0.54, 0.21, 32, -37.0, -26.3, 89.0], "move": [-0.0, -10.0, -0.0], "tag": "Heat set \u00b7 1 / 4", "present": [91, 71], "ref": "P071"}, {"title": "Display inserts", "ids": [73], "note": "Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.", "view": [-0.54, 0.21, 32, 37.0, -26.3, 89.0], "move": [-0.0, -10.0, -0.0], "tag": "Heat set \u00b7 2 / 4", "present": [91, 71, 73], "ref": "P073"}, {"title": "Display inserts", "ids": [75], "note": "Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.", "view": [-0.54, 0.21, 32, -34.0, -26.3, 113.0], "move": [-0.0, -10.0, -0.0], "tag": "Heat set \u00b7 3 / 4", "present": [91, 71, 73, 75], "ref": "P075"}, {"title": "Display inserts", "ids": [77], "note": "Press an M2 insert into the front of the head boss. Let the plastic cool before installing the display.", "view": [-0.54, 0.21, 32, 34.0, -26.3, 113.0], "move": [-0.0, -10.0, -0.0], "tag": "Heat set \u00b7 4 / 4", "present": [91, 71, 73, 75, 77], "ref": "P077"}, {"title": "Speaker", "ids": [80, 111], "note": "Seat the speaker against its rear pads within the circular recess. Leave the grille and diaphragm clear.", "view": [-0.45, 0.17, 64, -20.0, 16.5, 102.0], "move": [0, -20, 0], "tag": "Head section", "present": [91, 71, 73, 75, 77, 80, 111], "ref": "P080 \u00b7 P111"}, {"title": "Audio amplifier", "ids": [89, 104], "note": "Fit the MAX98357A to the two proposed rear standoffs. Check terminal clearance.", "view": [-0.45, 0.17, 64, 23.97, 16.0, 118.0], "move": [0, -20, 0], "tag": "Head section", "present": [91, 71, 73, 75, 77, 80, 89, 104, 111], "ref": "P089 \u00b7 P104"}, {"title": "Left microphone", "ids": [78, 106], "note": "Align the microphone port to the roof hole. Use the two offset seats and keep adhesive out of the port. Apply the teal support after positioning.", "view": [-0.45, 0.17, 64, -30.0, 13.0, 137.86], "move": [0, -20, 0], "tag": "Head section", "present": [91, 71, 73, 75, 77, 80, 89, 78, 104, 106, 111], "blocked": [106], "post": true, "ref": "P078 \u00b7 P106"}, {"title": "Right microphone", "ids": [79, 107], "note": "Repeat on the other roof port. Route the pair away from the speaker. Apply the teal support after positioning.", "view": [-0.45, 0.17, 64, 30.0, 13.0, 137.86], "move": [0, -20, 0], "tag": "Head section", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 104, 106, 107, 111], "blocked": [107], "post": true, "ref": "P079 \u00b7 P107"}, {"title": "Touch sensor", "ids": [90, 105], "note": "Support the board under the roof on insulated strips. Confirm sensitivity through the finished wall.", "view": [-0.45, 0.17, 64, 0.0, 8.0, 140.0], "move": [0, -20, 0], "tag": "Head section", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 104, 105, 106, 107, 111], "ref": "P090 \u00b7 P105"}, {"title": "Tilt servo", "ids": [87, 110], "note": "The front boss and shell obstruct the tilt servo. A removable side cheek and positive retainer are needed.", "view": [-0.45, 0.17, 64, 21.55, 0.09, 97.88], "move": null, "tag": "Fit review", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 104, 105, 106, 107, 110, 111], "blocked": [73, 91, 110], "ref": "P087 \u00b7 P110"}, {"title": "Camera board", "ids": [86, 109], "note": "Seat the Freenove board against its edge supports. Keep the lens centred on the opening and the antenna clear.", "view": [-0.45, 0.17, 89, -4.96, -16.68, 130.2], "move": [0, -20, 0], "tag": "Head section", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 104, 105, 106, 107, 109, 110, 111], "ref": "P086 \u00b7 P109"}, {"title": "LCD", "ids": [85, 108], "note": "Locate the LCD between both side rails. Support the PCB edges, never the glass. Check the flex exit.", "view": [-0.45, 0.17, 89, 0.0, -21.78, 104.3], "move": [0, -20, 0], "tag": "Head section", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P085 \u00b7 P108"}, {"title": "Side key", "ids": [81, 82], "note": "Align the key with the flat on the shell. The pale line is a surface marking.", "view": [-1.12, 0.21, 58, -47.0, 2.0, 112.0], "move": [-14, 0, 0], "tag": "Fit", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P081 \u00b7 P082"}, {"title": "Side key", "ids": [83, 84], "note": "Align the key with the flat on the shell. The pale line is a surface marking.", "view": [1.12, 0.21, 58, 47.0, 2.0, 112.0], "move": [14, 0, 0], "tag": "Fit", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P083 \u00b7 P084"}, {"title": "Display carrier", "ids": [92], "note": "Place the carrier over the screen. Align the four holes without trapping the ribbon.", "view": [-0.46, 0.15, 136, 0, -26, 112], "move": [0, -20, 0], "tag": "Fit", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P092"}, {"title": "Carrier screws", "ids": [70], "note": "Start an M2 \u00d7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.", "view": [-0.61, 0.19, 32, -37.0, -26.150000000000002, 89.0], "move": [-0.0, -12.0, -0.0], "tag": "Drive \u00b7 1 / 4", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P070"}, {"title": "Carrier screws", "ids": [76], "note": "Start an M2 \u00d7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.", "view": [-0.61, 0.19, 32, 34.0, -26.150000000000002, 113.0], "move": [-0.0, -12.0, -0.0], "tag": "Drive \u00b7 2 / 4", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P076"}, {"title": "Carrier screws", "ids": [72], "note": "Start an M2 \u00d7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.", "view": [-0.61, 0.19, 32, 37.0, -26.150000000000002, 89.0], "move": [-0.0, -12.0, -0.0], "tag": "Drive \u00b7 3 / 4", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 72, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P072"}, {"title": "Carrier screws", "ids": [74], "note": "Start an M2 \u00d7 6 through the carrier. Use a diagonal pattern. Keep the driver away from the display.", "view": [-0.61, 0.19, 32, -34.0, -26.150000000000002, 113.0], "move": [-0.0, -12.0, -0.0], "tag": "Drive \u00b7 4 / 4", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 72, 74, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P074"}, {"title": "Light mask", "ids": [93], "note": "Align the camera and display cutouts. Apply the mask only around the inactive border.", "view": [-0.62, 0.23, 142, 0, -26, 112], "move": [0, -20, 0], "tag": "Fit", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 72, 74, 93, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P093"}, {"title": "Smoked window", "ids": [94], "note": "Seat the planar cover over the mask. Keep the optical area clean and avoid edge pressure.", "view": [-0.62, 0.23, 142, 0, -26, 112], "move": [0, -20, 0], "tag": "Fit", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 72, 74, 93, 94, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P094"}, {"title": "Bezel", "ids": [95], "note": "Fit the perimeter frame last. Check the corner gaps and verify the proposed edge bond.", "view": [-0.62, 0.23, 142, 0, -26, 112], "move": [0, -20, 0], "tag": "Fit", "present": [91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 72, 74, 93, 94, 95, 104, 105, 106, 107, 108, 109, 110, 111], "ref": "P095"}, {"title": "Tilt interface", "ids": [88], "note": "Inspect the side spline and carrier together. The horn cannot pass vertically through the neck slot. Verify lateral assembly and screw access.", "view": [0.99, 0.21, 77, 0, 0, 91], "move": null, "tag": "Joint section", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 67, 68, 65, 66, 69, 91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 72, 74, 93, 94, 95, 88, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113], "ref": "P088"}, {"title": "Motion check", "ids": [], "note": "Inspect the completed layout. The moving joint, cable slack and load retention still need physical checks.", "view": [-0.54, 0.12, 210, 0, 0, 74], "move": null, "tag": "Complete view", "present": [52, 21, 23, 37, 39, 42, 44, 46, 48, 19, 24, 20, 22, 35, 40, 36, 38, 114, 64, 55, 54, 15, 31, 53, 2, 4, 6, 8, 59, 60, 56, 50, 49, 61, 62, 63, 0, 57, 58, 1, 5, 3, 7, 51, 16, 17, 32, 33, 41, 47, 43, 45, 18, 10, 9, 11, 12, 13, 14, 34, 26, 25, 27, 28, 29, 30, 67, 68, 65, 66, 69, 91, 71, 73, 75, 77, 80, 89, 78, 79, 90, 87, 86, 85, 81, 82, 83, 84, 92, 70, 76, 72, 74, 93, 94, 95, 88, 96, 97, 98, 99, 100, 101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113], "ref": ""}],N=steps.length
const clamp=(x,a=0,b=1)=>min(b,max(a,x)),ease=x=>x*x*(3-2*x),smooth=(a,b,x)=>ease(clamp((x-a)/(b-a)))
let index=0,partStep=steps[0],phase=0,sectionMode=0,az=0,elv=0
const section=new T.Plane(),planes=[section]
renderer.localClippingEnabled=true
const outward=o=>vec(...o.R.map(r=>r[2])).multiplyScalar(/insert$/.test(o.n)?-1:1)
function film(){
 index=min(N-1,Math.floor(time));phase=time-index;partStep=steps[index]
 const a=steps[max(index-1,0)].view,b=partStep.view,f=smooth(0,.28,phase)
 const [y,h,d,x,l,z]=a.map((v,i)=>v+(b[i]-v)*f)
 yaw=y+az+.12*(smooth(.29,.89,phase)-smooth(.89,1,phase))
 alt=clamp(h+elv,-1.46,1.46);dist=d*(1+.15*sin(PI*f));aim.set(x,l,z);amt=ex=index===0?1:.4
 if(index===N-1)amt=ex=0
 let dir=vec(sin(yaw)*cos(alt),-cos(yaw)*cos(alt),sin(alt))
 section.setFromNormalAndCoplanarPoint(dir.clone().negate(),aim.clone().addScaledVector(dir,sectionMode===1?0:1.6))
 title(partStep.tag,partStep.title,index+1)
}
const guides=items.map((o,j)=>({axis:outward(o),p:vec(...o.p),bolt:/screw$/.test(o.n),insert:/insert$/.test(o.n)}))
function assembly(g,j){
 const o=items[j],s=partStep,active=s.ids.includes(j),first=active&&j===s.ids[0],{axis,p,bolt,insert}=guides[j]
 g.visible=index===0||s.present.includes(j)
 if(!g.visible)return
 const detail=index>0&&index<N-1,cut=sectionMode===1||sectionMode===0&&(/review|section|detail|check/i.test(s.tag)||s.post)
 const slice=cut&&(!active||sectionMode===1&&o.mount===undefined)&&index>0
 let fade=active?smooth(.19,.31,phase):1
 if(active&&o.mount!==undefined&&s.post)fade=smooth(.75,.91,phase)
 g.userData.film=true
 for(let m of g.children[0].children){
 let mat=m.material;mat.clippingPlanes=slice?planes:null;mat.transparent=fade<.999;mat.opacity=fade;mat.forceSinglePass=true
 mat.emissive.setHex(active&&detail?(j>=96?0x06483c:0x251505):0)
 }
 if(!index){g.position.set(...o.e);g.position.z+=['Face','Head'].includes(o.g)?82:['Base','Drive','Wheels','Shell','Power'].includes(o.g)?-32:0;return}
 if(!active||!s.move||o.mount!==undefined)return
 const remain=1-smooth(.31,.78,phase)
 if(!bolt&&!insert){g.position.set(...s.move).multiplyScalar(remain);return}
 let big=o.src===15,travel=big?5.5:3.8,engaged=1-smooth(.42,.82,phase)
 let lift=insert?10*remain:travel*engaged+(12-travel)*(1-smooth(.28,.42,phase))
 if(bolt)g.quaternion.setFromAxisAngle(axis,2*PI*travel/(big?.5:.4)*engaged)
 g.position.copy(p).sub(p.clone().applyQuaternion(g.quaternion)).addScaledVector(axis,lift)
}
function toolsPose(){
 hotTool.visible=bit.visible=false
 if(mode!=='film'||renderer.software||!partStep.move||phase<.17||phase>.97)return
 const j=partStep.ids[0],{axis,p,bolt,insert}=guides[j]
 if(!bolt&&!insert)return
 const tool=insert?hotTool:bit,target=objs[j],big=items[j].src===15||items[j].src===16
 tool.visible=true;tool.scale.setScalar(big?1.44:1);tool.quaternion.setFromUnitVectors(up,axis).premultiply(target.quaternion)
 tool.position.copy(p).applyQuaternion(target.quaternion).add(target.position).addScaledVector(axis,(insert?0:big?5.06:3.65)+65*(1-smooth(.17,.31,phase)+smooth(.825,.97,phase)))
}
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
function title(k,n,i){$('unit').textContent=String(i).padStart(2,'0')+'  /  '+k;$('title').textContent=n}
function stop(){playing=false;$('play').textContent='▶  Assemble'}
function cancel(){stop();if(mode==='film'){mode='free';ex=amt}idle=false}
function pick(j){
 selected=j;$('part').value=j;let o=items[j];$('read').textContent=o?o.g+'  /  '+(o.src===15?'M3 × 8 mm deck screw':o.src?'Imported STEP':j>=96?'Proposed support':'R09 design or reference')+' · '+o.size.join(' × ')+' mm':'115 items incl. proposed supports · select a part to inspect'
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
$('play').onclick=()=>{if(playing){stop();return}start();if(time>=N-.01)time=0;playing=true;$('play').textContent='Ⅱ  Pause'}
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
$('track').max=N;$('track').step=.001;let sleeping=false,previous=-1,build=location.hash==='#build'
window.addEventListener('resize',()=>previous=-1)
function frame(ms){if(sleeping||build&&time===previous||location.hash==="#hero"&&ms-last<30){requestAnimationFrame(frame);return}
 previous=time;let dt=min(.4,(ms-last)/1000);last=ms
 if(playing){time=min(N,time+dt/6);if(time===N){stop();mode='home';idle=true;title('Exterior','At rest',1)}}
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
  if(g.userData.film){g.children[0].children.forEach(m=>{m.material.clippingPlanes=null;m.material.emissive.setHex(0);m.material.transparent=false;m.material.opacity=1});g.userData.film=false}
  if(mode==='home'&&amt<.001&&selected<0&&alt>-.07&&[19,35,49,50,56,59,60,78,79,89].includes(j))g.visible=false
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
 toolsPose();eye.visible=mode!=='film'||index===N-1||index===0
 draw(i,t%5.4);faceTex.needsUpdate=true
 floor.visible=!solo&&amt<.18&&alt>0;floor.material.opacity=.8*(1-smooth(0,.18,amt))
 const mobile=cam.aspect<.82
 let depth=(dist/(zoom*2*Math.tan(cam.fov*R/2)))*max(1,(solo?1:mode==='face'?.74:.83)/cam.aspect)
 let y=yaw+(idle&&mode==='home'?(location.hash==='#hero'?.34:.034)*sin(ms*.0004):0)
 cam.position.set(sin(y)*cos(alt),-cos(y)*cos(alt),sin(alt)).multiplyScalar(depth).add(aim);cam.lookAt(aim)
 $('meter').innerHTML='PAN '+Math.round(pan)+'°<br>TILT '+Math.round(tilt)+'°'
 $('track').value=time;$('time').textContent=String(min(N,1+Math.floor(time))).padStart(2,'0')+' / '+N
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
 if(typeof e.data?.build==='number'){mode='film';playing=idle=false;time=clamp(e.data.build,0,N-.001);sectionMode=e.data.section||0;az=e.data.az||0;elv=e.data.elv||0;previous=-1;sleeping=false}
 if(e.data==='greet')greet()
 if(e.data==='explode'||e.data==='home')state(e.data)
 if(e.data==='sleep')sleeping=true
 if(e.data==='wake')sleeping=false
 })
}
if(location.hash==='#film')$('play').click()

if(location.hash==='#hero')new IntersectionObserver(([e])=>sleeping=!e.isIntersecting).observe(host)
if(location.hash==='#build'){mode='film';idle=false;sleeping=true;parent.postMessage('prepared','*')}
pick(-1);frame(last)
}
main().catch(e=>{console.error(e);$('error').hidden=false;$('error').textContent='Open index.html in a browser with WebGL 2 enabled.';document.querySelector('footer').hidden=true})
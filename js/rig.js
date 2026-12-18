// R05B, millimetres. CAD axes X right, Y back, Z up.
// Orthographic CPU renderer keeps the same joint geometry on WebGL-free devices.
const rad=Math.PI/180,C=Math.cos(16*rad),S=Math.sin(16*rad)
let N,K,baseZ,baseRGB,zbuf,rgb,fixed=[],baseYaw=0,moving=[],angle,tilt,ca,sa,ct,st
function build(w,data){
 N=w;K=w/185
 zbuf=new Float32Array(N*N).fill(-1000);rgb=new Uint8ClampedArray(N*N*4)
 pose(0,0)
 for(let p of data){
 let name=p.n.slice(4)
 if(/^(Eye|LCD_active)/.test(name))continue
 let m={pos:Float32Array.from(p.v),out:new Float32Array(p.v.length),idx:Uint32Array.from(p.f),c:p.c.map(f=>255*f),head:p.z==='Head',boot:name==='Tilt_boot',glass:name==='Smoked_face',lit:/indicator|diffuser/.test(name),shell:/Head_tub|Front_lip|Monocoque/.test(name)}
 if(m.head||p.z==='Neck'||name==='Pan_horn')moving.push(m)
 else {fixed.push(m);draw(m)}
 }
 baseZ=zbuf.slice();baseRGB=rgb.slice()
}
function pose(a,b){
 angle=rad*a;tilt=rad*b;ca=Math.cos(angle);sa=Math.sin(angle);ct=Math.cos(tilt);st=Math.sin(tilt)
}
function draw(m){
 let {pos:v,out:u,idx:f,c,head,boot,glass,lit,shell}=m
 for(let j=0;j<v.length;j+=3){
 let x=v[j],y=-v[j+1],z=v[j+2]
 if(head||boot){
 let k=head?1:Math.min(1,Math.max(0,(z-68)/8)),h=z-91
 z+=k*(h*(ct-1)+y*st);y+=k*(y*(ct-1)-h*st)
 }
 let d=y*ca-x*sa
 u[j]=N/2+(x*ca+y*sa)*K;u[j+1]=N/2+((72-z)*C+d*S)*K;u[j+2]=d*C+z*S
 }
 for(let i=0;i<f.length;i+=3){
 let a=f[i]*3,b=f[i+1]*3,d=f[i+2]*3,ax=u[a],ay=u[a+1],az=u[a+2],bx=u[b],by=u[b+1],dx=u[d],dy=u[d+1]
 let x1=bx-ax,y1=by-ay,x2=dx-ax,y2=dy-ay,det=x1*y2-x2*y1
 if(Math.abs(det)<.00001)continue
 let l=Math.max(0,Math.ceil(Math.min(ax,bx,dx))),r=Math.min(N-1,Math.floor(Math.max(ax,bx,dx))),t=Math.max(0,Math.ceil(Math.min(ay,by,dy))),bottom=Math.min(N-1,Math.floor(Math.max(ay,by,dy)))
 if(l>r||t>bottom)continue
 let z1=u[b+2]-az,z2=u[d+2]-az,ux=y2/det,uy=-x2/det,vx=-y1/det,vy=x1/det
 let nx=-(z1*ux+z2*vx)*K,ny=-(z1*uy+z2*vy)*K,nz=1/Math.sqrt(1+nx*nx+ny*ny)
 nx*=nz;ny*=nz
 let key=Math.max(0,-.5*nx-.68*ny+.53*nz),fill=Math.max(0,.72*nx-.6*ny+.27*nz)
 let intensity=lit?1.12:.42+.7*key+.34*fill,shine=lit?12:Math.pow(Math.max(0,-.32*nx-.38*ny+.868*nz),19)*65+Math.pow(1-nz,3)*37
 let R=c[0]*intensity+shine,G=c[1]*intensity+shine,B=c[2]*intensity+shine
 for(let y=t;y<=bottom;y++){
 let U=(l-ax)*ux+(y-ay)*uy,V=(l-ax)*vx+(y-ay)*vy
 for(let x=l,k=y*N+l;x<=r;x++,k++,U+=ux,V+=vx){
 if(U<-.00005||V<-.00005||U+V>1.00005)continue
 let depth=az+U*z1+V*z2
 if(depth<zbuf[k])continue
 zbuf[k]=depth
 let a=k*4
 if(glass){
 let h=(x*.28+y)/N+sa*.12+st*.31
 let light=7+42*Math.max(0,1-Math.abs(h-.27)*7)+10*(1-nz)
 rgb[a]=light;rgb[a+1]=light+1;rgb[a+2]=light+5
 }else{
 let gradient=shell?1.2-.4*y/N+.18*(.5-x/N):1
 rgb[a]=R*gradient;rgb[a+1]=G*gradient;rgb[a+2]=B*gradient
 }
 rgb[a+3]=255
 }
 }
 }
}
function frame(a,b,yaw){
 if(baseYaw!==yaw){
 baseYaw=yaw;pose(yaw,0);zbuf.fill(-1000);rgb.fill(0)
 for(let m of fixed)draw(m)
 baseZ.set(zbuf);baseRGB.set(rgb)
 }
 pose(a+yaw,b);rgb.set(baseRGB);zbuf.set(baseZ)
 for(let m of moving)draw(m)
 // Project the display plane using exactly the same pan, pitch and camera.
 let h=107-91,d=30.04*ct-h*st,z=91+30.04*st+h*ct
 let matrix=[K*ca,-K*sa*S,K*st*sa,K*(ct*C+st*ca*S),N/2+K*d*sa,N/2+K*((72-z)*C+d*ca*S)]
 let pixels=rgb.slice()
 postMessage({pixels,matrix,a,b,yaw},[pixels.buffer])
}
onmessage=async({data})=>{
 try{if(data.w){let res=await fetch('../assets/r05b.json');if(!res.ok)throw Error();build(data.w,await res.json())}
 frame(data.a,data.b,data.yaw||0)}catch(e){postMessage({failed:true})}
}

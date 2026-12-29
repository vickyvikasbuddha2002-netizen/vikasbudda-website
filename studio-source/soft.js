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
 for(let i=0;i<Math.min(f.length,g.drawRange.count);i+=3){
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
 if(eye){let U=(v[a]+l*(v[b]-v[a])+n*(v[d]-v[a]))/40.8+.5,V=.5-(v[a+1]+l*(v[b+1]-v[a+1])+n*(v[d+1]-v[a+1]))/30.6;let pixel=tex[min(239,V*240|0)*320+min(319,U*320|0)];buf[j]=(pixel&0xffffff)?pixel:0xff100c0b}
 }
 }
 })
 ctx.putImageData(img,0,0)
 let ground=scene.children.find(m=>m.isMesh&&m.visible&&m.material.map);if(ground){p.set(0,0,0).applyMatrix4(proj);ctx.save();ctx.globalCompositeOperation='destination-over';let radius=H*2.16*100/cam.position.length();ctx.translate((1+p.x)*W/2,(1-p.y)*H/2);ctx.scale(1,max(.09,cam.position.z/cam.position.length()*.45));ctx.globalAlpha=ground.material.opacity;ctx.drawImage(ground.material.map.image,-radius,-radius,radius*2,radius*2);ctx.restore()}
 }
 return {domElement,setSize,setPixelRatio(){},render,software:true}
}

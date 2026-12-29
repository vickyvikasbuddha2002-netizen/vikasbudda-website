import * as T from 'three'
import {Reflector} from 'three/addons/objects/Reflector.js'
const scenes=new WeakMap(),devices=new WeakMap(),failed=new WeakSet()
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const lite=matchMedia('(pointer: coarse)').matches||navigator.hardwareConcurrency<=4
const U=value=>({value})
let random=147
function rand(){random=(random*1664525+1013904223)>>>0;return random/4294967296}
function surface(alpha){
 const d=new Uint8Array(128*128*4)
 for(let i=0;i<16384;i++){
  let x=(i%128-63.5)/64,y=((i>>7)-63.5)/64
  d.set(alpha?[255,255,255,255*Math.pow(Math.max(0,1-x*x-y*y),3)]:[105+rand()*45,105+rand()*45,255,255],i*4)
 }
 const t=new T.DataTexture(d,128,128)
 t.wrapS=t.wrapT=T.RepeatWrapping;t.magFilter=T.LinearFilter;t.minFilter=T.LinearMipmapLinearFilter
 t.generateMipmaps=t.needsUpdate=true;return t
}
const grain=surface(false),mask=surface(true)
function particles(){
 const n=lite?26:88
 const g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1))
 g.instanceCount=n
 g.setAttribute('seed',new T.InstancedBufferAttribute(Float32Array.from({length:4*n},rand),4))
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{clock:U(0),sprite:U(mask)},
 vertexShader:`
 attribute vec4 seed;uniform float clock;varying vec2 v;varying float strength;
 void main(){
 v=uv;
 float phase=seed.w*6.28+clock*.26;
 vec3 p=vec3((seed.x-.5)*236.+10.*sin(phase),(seed.y-.5)*144.,160.*fract(seed.z+clock*.016));
 vec4 view=modelViewMatrix*vec4(p,1.);
 view.xy+=position.xy*(.55+seed.w*1.05);
 strength=(.12+.08*cos(phase))*smoothstep(0.,20.,p.z)*(1.-smoothstep(123.,160.,p.z));
 gl_Position=projectionMatrix*view;
 }`,
 fragmentShader:`
 uniform sampler2D sprite; varying vec2 v;varying float strength;
 void main(){gl_FragColor=vec4(1.,.65,.36,texture2D(sprite,v).a*strength);}`})
 const mesh=new T.Mesh(g,m);mesh.frustumCulled=false;return mesh
}
function setup(r,s,eye){
 const hero=!!eye
 const key=s.children.find(l=>l.isDirectionalLight)
 if(hero&&key){
  key.position.multiplyScalar(42);key.castShadow=true
  Object.assign(key.shadow.camera,{left:-113,right:113,top:155,bottom:-90,near:1,far:530})
  key.shadow.camera.updateProjectionMatrix()
  key.shadow.mapSize.setScalar(lite?512:1024);key.shadow.normalBias=.24;key.shadow.bias=-.00016
  r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap
 }
 // Keep the source PMREM studio lighting and authored glass, copper and rubber finishes.
 const finished=new WeakSet()
 s.traverse(o=>{
  if(!o.isMesh||!o.material?.isMeshStandardMaterial)return
  const m=o.material
  if(hero&&!m.transparent)o.castShadow=o.receiveShadow=true
  if(finished.has(m))return
  finished.add(m)
  if(m.normalMap||m.roughness<.22||m.wireframe)return
  if(o.geometry.attributes.uv){
   m.normalMap=grain;m.normalScale.setScalar(.075)
  }else{
   // STEP meshes may have no UVs. Project the finish in object space.
   const prior=m.onBeforeCompile
   m.onBeforeCompile=function(shader,renderer){
    prior.call(this,shader,renderer)
    shader.uniforms.satin=U(grain)
    shader.vertexShader='varying vec3 localP;\n'+shader.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nlocalP=position;')
    shader.fragmentShader='varying vec3 localP; uniform sampler2D satin;\n'+shader.fragmentShader.replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nnormal=normalize(normal+(texture2D(satin,(localP.xy+localP.z*vec2(.46,.78))*.089).xyz-vec3(.5,.5,1.))*.11);')
   }
  }
  m.needsUpdate=true
 })
 if(!hero)return {}
 eye.material=new T.MeshStandardMaterial({color:0,emissive:0xe2efff,emissiveIntensity:3.2,emissiveMap:eye.material.map,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 const dust=particles(),ground=new T.Group()
 const shadow=new T.Mesh(new T.PlaneGeometry(220,220),new T.ShadowMaterial({opacity:.29,depthWrite:false}))
 shadow.position.z=-.22;shadow.receiveShadow=true;ground.add(shadow)
 const shader=Reflector.ReflectorShader
 const mirror=new Reflector(new T.PlaneGeometry(280,260),{textureWidth:lite?192:448,textureHeight:lite?192:448,multisample:0,shader:{...shader,
 vertexShader:'varying vec2 patchUV;\n'+shader.vertexShader.replace('vUv =','patchUV=uv; vUv ='),
 fragmentShader:'varying vec2 patchUV;\n'+shader.fragmentShader.replace('vec4( blendOverlay( base.rgb, color ), 1.0 )','vec4(base.rgb,base.a*.17*(1.-smoothstep(.1,.49,length(patchUV-.5))))')}})
 mirror.material.transparent=true;mirror.material.depthWrite=false;mirror.renderOrder=-3;mirror.position.z=-.4
 ground.add(mirror);s.add(ground,dust);return {ground,dust,mirror}
}
const vert='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}'
function pipeline(r){
 const type=r.extensions.has('EXT_color_buffer_float')?T.HalfFloatType:T.UnsignedByteType
 const main=new T.WebGLRenderTarget(1,1,{type,depthTexture:new T.DepthTexture(1,1,T.UnsignedIntType),samples:lite?0:2})
 const levels=[0,1].map(()=>new T.WebGLRenderTarget(1,1,{type,depthBuffer:false}))
 const quad=new T.Mesh(new T.PlaneGeometry(2,2)),cam=new T.Camera()
 quad.frustumCulled=false
 const u={src:U(main.texture),bloom:U(levels[1].texture),depthMap:U(main.depthTexture),axis:U(new T.Vector2()),inv:U(new T.Matrix4()),last:U(new T.Matrix4()),eyePos:U(new T.Vector3()),atmos:U(0),blur:U(0),limit:U(type===T.HalfFloatType?1.03:.85)}
 function pass(fs,toneMapped){return new T.ShaderMaterial({uniforms:u,vertexShader:vert,depthTest:false,depthWrite:false,toneMapped,fragmentShader:'varying vec2 v;uniform sampler2D src;\n'+fs})}
 const glow=pass(`
 uniform vec2 axis;uniform float limit;
 void main(){
 vec3 c=vec3(0.);
 for(int i=-4;i<=4;i++){
 float t=float(i);vec3 a=texture2D(src,v+t*axis).rgb;
 if(axis.x>0.)a*=smoothstep(limit-.15,limit+.14,max(a.r,max(a.g,a.b)));
 c+=min(a,vec3(4.))*exp(-t*t*.145)*.218;
 }gl_FragColor=vec4(c,1.);
 }`,false)
 const finish=pass(`
 uniform sampler2D bloom,depthMap;
 uniform mat4 inv,last;uniform vec3 eyePos;uniform float atmos,blur;
 void main(){
 float z=texture2D(depthMap,v).r;
 vec4 w=inv*vec4(v*2.-1.,z*2.-1.,1.);w/=w.w;
 vec4 old=last*w;
 vec2 delta=(old.xy/max(old.w,.001)*.5+.5-v)*blur;
 delta*=min(1.,.009/max(length(delta),.00001));
 vec4 c=texture2D(src,v);
 if(blur>0.&&z<1.){
 for(int i=1;i<=4;i++)c+=texture2D(src,v+delta*float(i)*.25);
 c*=.2;
 }
 vec3 light=texture2D(bloom,v).rgb*.144;
 if(atmos>0.){
 vec3 ray=normalize(w.xyz-eyePos);
 float endZ=length(w.xyz-eyePos);
 float mid=dot(vec3(0.,0.,68.)-eyePos,ray);
 float haze=0.;
 for(int i=0;i<12;i++){
 float d=mid-132.+24.*float(i);
 vec3 p=eyePos+ray*d;
 vec3 q=p-vec3(-94.,-60.,207.);
 float h=dot(q,normalize(vec3(.5,.24,-1.)));
 float radius=9.+.34*h;
 if(d>0.&&d<endZ&&h>0.&&p.z>0.)haze+=max(0.,1.-(dot(q,q)-h*h)/(radius*radius))*exp(-h*.011);
 }
 light+=atmos*haze*vec3(.006,.0035,.0018);
 }
 float a=clamp(c.a+max(light.r,max(light.g,light.b))*1.65,0.,1.);
 vec3 rgb=(c.rgb+light)/max(.0001,a);
 float l=dot(rgb,vec3(.2126,.7152,.0722));
 rgb=mix(vec3(l),rgb,1.042)*mix(vec3(.96,.99,1.046),vec3(1.038,1.01,.99),smoothstep(.06,.82,l));
 gl_FragColor=vec4(max(rgb,vec3(0.)),a);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 gl_FragColor.rgb*=a;
 }`,true)
 const mat=new T.Matrix4()
 let previous,time=0
 return (s,c,studio)=>{
  const now=performance.now(),canvas=r.domElement
  let scale=Math.min(1,Math.sqrt((lite?780000:2100000)/Math.max(1,canvas.width*canvas.height)))
  let w=Math.max(1,Math.round(canvas.width*scale)),h=Math.max(1,Math.round(canvas.height*scale))
  main.setSize(w,h);for(const t of levels)t.setSize(Math.ceil(w/4),Math.ceil(h/4))
  r.setRenderTarget(main);r.render(s,c)
  mat.multiplyMatrices(c.projectionMatrix,c.matrixWorldInverse)
  u.inv.value.copy(mat).invert();u.eyePos.value.setFromMatrixPosition(c.matrixWorld)
  u.atmos.value=studio?1:0;u.blur.value=studio&&!reduced.matches&&previous===s&&now-time<95?.32:0
  quad.material=glow
  u.src.value=main.texture;u.axis.value.set(3/w,0);r.setRenderTarget(levels[0]);r.render(quad,cam)
  u.src.value=levels[0].texture;u.axis.value.set(0,4/h);r.setRenderTarget(levels[1]);r.render(quad,cam)
  quad.material=finish;u.src.value=main.texture;r.setRenderTarget(null);r.render(quad,cam)
  previous=s;time=now;u.last.value.copy(mat)
 }
}
window.portfolioFinish=(r,s,c,eye,studio=false)=>{
 if(r.software||!r.isWebGLRenderer||failed.has(r)||!r.extensions.has('EXT_color_buffer_float'))return r.render(s,c)
 try{
  if(!scenes.has(s))scenes.set(s,setup(r,s,eye))
  const {ground,dust,mirror}=scenes.get(s)
  if(ground){
   ground.visible=studio;mirror.visible=studio&&c.position.z>4
   dust.visible=studio&&!reduced.matches;dust.material.uniforms.clock.value=performance.now()*.001
  }
  if(!devices.has(r))devices.set(r,pipeline(r))
  devices.get(r)(s,c,studio)
 }catch(err){
  console.warn('Using standard portfolio renderer',err);failed.add(r)
  r.setRenderTarget(null);r.render(s,c)
 }
}

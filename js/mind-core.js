// Small neural networks that learn while the page is open. No libraries, no server.
(function(root){
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v))
// Dense network, tanh hidden layers, Adam. out: 'sigmoid' | 'softmax' | 'linear'
class Net{
 constructor(size,out='linear',lr=.01){
  this.size=size;this.out=out;this.lr=lr;this.t=0
  this.W=size.slice(1).map((n,l)=>Float32Array.from({length:n*(size[l]+1)},()=>(Math.random()-.5)*2/Math.sqrt(size[l])))
  this.m=this.W.map(w=>new Float32Array(w.length));this.v=this.W.map(w=>new Float32Array(w.length))
 }
 get count(){return this.W.reduce((a,w)=>a+w.length,0)}
 run(x){
  let A=this.A=[x]
  this.W.forEach((w,l)=>{
   let a=A[l],n=this.size[l+1],k=a.length,o=new Float32Array(n),last=l===this.W.length-1
   for(let j=0;j<n;j++){let s=w[j*(k+1)+k];for(let i=0,q=j*(k+1);i<k;i++)s+=w[q+i]*a[i];o[j]=last?s:Math.tanh(s)}
   if(last&&this.out==='sigmoid')for(let j=0;j<n;j++)o[j]=1/(1+Math.exp(-o[j]))
   if(last&&this.out==='softmax'){let m=Math.max(...o),z=0;for(let j=0;j<n;j++)z+=o[j]=Math.exp(o[j]-m);for(let j=0;j<n;j++)o[j]/=z}
   A.push(o)
  })
  return A[A.length-1]
 }
 learn(x,y,decay=0){
  let o=this.run(x),A=this.A,g=o.map((v,i)=>v-y[i]);this.t++
  let c1=1-Math.pow(.9,this.t),c2=1-Math.pow(.999,this.t)
  for(let l=this.W.length-1;l>=0;l--){
   let w=this.W[l],m=this.m[l],v=this.v[l],a=A[l],k=a.length,back=new Float32Array(k)
   for(let j=0;j<g.length;j++){
    let q=j*(k+1),e=g[j]
    for(let i=0;i<=k;i++){
     if(i<k)back[i]+=e*w[q+i]
     let d=e*(i<k?a[i]:1)+(i<k?decay*w[q+i]:0),p=q+i
     m[p]+=.1*(d-m[p]);v[p]+=.001*(d*d-v[p]);w[p]-=this.lr*m[p]/c1/(Math.sqrt(v[p]/c2)+1e-7)
    }
   }
   if(l)for(let i=0;i<k;i++)back[i]*=1-a[i]*a[i]
   g=back
  }
  return o
 }
 copy(){let n=new Net(this.size,this.out,this.lr);n.W=this.W.map(w=>w.slice());return n}
 save(){return this.W.map(w=>Array.from(w,v=>+v.toFixed(3)))}
 load(d){if(d&&d.length===this.W.length&&d.every((w,i)=>w.length===this.W[i].length))this.W=d.map(w=>Float32Array.from(w));return this}
}
// Predicts a person's next left/right choice: context counts of several lengths plus a network,
// blended by how well each has done lately.
const ORD=[0,1,2,3,4,5]
class Reader{
 constructor(s={}){this.past=[];this.hits=[];this.nh=[];this.table={};this.w=[...ORD,'o',"n"].map(()=>0);this.net=new Net([12,12,1],'sigmoid',.012).load(s.net)
  for(let i=0;i<(s.past||'').length;i++)this.see(+s.past[i],!s.net)
  if(s.net&&s.hits?.length===this.past.length){this.hits=[...s.hits].map(Number);this.nh=[...s.nh].map(Number)}}
 save(){let c=a=>a.slice(-500).join('');return {past:c(this.past),hits:c(this.hits),nh:c(this.nh),net:this.net.save()}}
 keys(P=this.past,Q=this.hits){let k=ORD.map(n=>P.length>=n?n+':'+P.slice(P.length-n).join(''):null);k.push(P.length>1?'o'+P.slice(-2).join('')+Q.slice(-2).join(''):null);return k}
 input(P=this.past,Q=this.hits,n=P.length){let x=new Float32Array(12);for(let i=1;i<=8;i++)x[i-1]=n>=i?P[n-i]*2-1:0;for(let i=1;i<=4;i++)x[7+i]=n>=i?Q[n-i]*2-1:0;return x}
 predict(){
  let ps=this.keys().map(k=>{let c=k&&this.table[k];return c?(c[1]+.5)/(c[0]+c[1]+1):.5});ps.push(this.net.run(this.input())[0])
  let m=Math.max(...this.w),z=0,s=0;ps.forEach((p,i)=>{let e=Math.exp(this.w[i]-m);z+=e;s+=e*Math.log(clamp(p,.03,.97)/(1-clamp(p,.03,.97)))})
  this.ps=ps;let p=1/(1+Math.exp(-s/z));return {p,guess:Math.abs(p-.5)<1e-6?(Math.random()<.5?1:0):+(p>.5)}
 }
 see(c,train=true){
  let {guess}=this.predict();this.nh.push(+((this.ps[this.ps.length-1]>.5)===!!c))
  this.ps.forEach((p,i)=>{this.w[i]=.94*this.w[i]+1.1*Math.log(clamp(c?p:1-p,.08,.98))})
  this.keys().forEach(k=>{if(k){let t=this.table[k]??=[0,0];t[0]*=.985;t[1]*=.985;t[c]++}})
  if(train)for(let r=0;r<3;r++)this.net.learn(this.input(),[c],.0008)
  this.past.push(c);this.hits.push(+(guess===c));return guess===c
 }
 // Sleep: replay memories into a copy of the network, scored on recent moves it never trained on.
 dream(steps){
  let n=this.past.length,cut=Math.floor(n*.75),net=this.net0||new Net([12,12,1],'sigmoid',.008)
  for(let s=0;s<steps;s++){let i=Math.floor(Math.random()*cut);net.learn(this.input(this.past.slice(0,i),this.hits.slice(0,i)),[this.past[i]],.003)}
  this.net0=net
 }
 score(net){let n=this.past.length,cut=Math.floor(n*.75),k=0;for(let i=cut;i<n;i++)k+=+((net.run(this.input(this.past.slice(0,i),this.hits.slice(0,i)))[0]>.5)===!!this.past[i]);return [k,n-cut]}
 habit(){
  let best=null
  for(let n of [2,3,1]){let c={};for(let i=n;i<this.past.length;i++){let k=this.past.slice(i-n,i).join('');(c[k]??=[0,0])[this.past[i]]++}
   for(let k in c){let [a,b]=c[k],t=a+b;if(t<6)continue;let r=Math.max(a,b)/t,z=(r-.5)*Math.sqrt(t);if(!best||z>best.z)best={k,to:+(b>a),r,t,z}}}
  return best
 }
}
// Chance that a fair coin gives k or more hits in n
function luck(k,n){let l=0,s=0;const lf=[0];for(let i=1;i<=n;i++)lf[i]=lf[i-1]+Math.log(i);for(let i=k;i<=n;i++)s+=Math.exp(lf[n]-lf[i]-lf[n-i]-n*Math.LN2);return Math.min(1,s)}
// Learns to predict where a pointer will be 1, 2 and 3 steps of 150 ms ahead
const STEP=30,HIST=10,AHEAD=[5,10,15]
class Future{
 constructor(){this.net=new Net([HIST*2+2,28,6],'linear',.004);this.p=[];this.buf=[];this.err=[0,0,0]}
 input(p,n=p.length){let x=new Float32Array(HIST*2+2);for(let i=0;i<HIST;i++){let a=p[n-1-i],b=p[n-2-i];x[2*i]=(a[0]-b[0])*30;x[2*i+1]=(a[1]-b[1])*30}x[HIST*2]=p[n-1][0]-.5;x[HIST*2+1]=p[n-1][1]-.5;return x}
 line(p,n=p.length){let a=p[n-1],b=p[n-4];return AHEAD.map(h=>[a[0]+(a[0]-b[0])/3*h,a[1]+(a[1]-b[1])/3*h])}
 add(q){
  let p=this.p;p.push(q);if(p.length>1500)p.shift();let n=p.length
  if(n<HIST+17)return null
  let k=n-15,y=this.target(p,k),x=this.input(p,k)
  if(Math.hypot(y[4],y[5])>.02){
   let o=this.net.run(x),L=this.line(p,k)[2],a=p[k-1],t=p[k+14]
   this.err[0]+=.02*(Math.hypot(o[4]/4+a[0]-t[0],o[5]/4+a[1]-t[1])-this.err[0]);this.err[1]+=.02*(Math.hypot(L[0]-t[0],L[1]-t[1])-this.err[1]);this.err[2]++
   this.buf.push([x,y]);if(this.buf.length>1400)this.buf.shift()
   this.net.learn(x,y)
  }
  for(let j=0;j<8&&this.buf.length;j++){let [x,y]=this.buf[Math.floor(Math.random()*this.buf.length)];this.net.learn(x,y)}
  return this.see()
 }
 target(p,k){let a=p[k-1];return AHEAD.flatMap(h=>[(p[k-1+h][0]-a[0])*4,(p[k-1+h][1]-a[1])*4])}
 see(){let p=this.p;if(p.length<HIST+2)return null;let a=p[p.length-1],o=this.net.run(this.input(p));return [0,1,2].map(i=>[a[0]+o[2*i]/4,a[1]+o[2*i+1]/4])}
 cut(){this.p=[]}
}
// Keeps drawing in your style by following your most similar earlier movement
class Echo{
 constructor(paths){this.d=paths.filter(p=>p.length>40);this.n=this.d.reduce((a,p)=>a+p.length,0)}
 start(tail){this.q=tail.slice(-12);this.left=0;return this}
 step(){
  if(this.left<=0){let best=1e9,q=this.q,n=q.length
   for(let p of this.d)for(let i=10;i<p.length-22;i+=2){let s=0;for(let j=1;j<8;j++)s+=Math.hypot((p[i-j+1][0]-p[i-j][0])-(q[n-j][0]-q[n-j-1][0]),(p[i-j+1][1]-p[i-j][1])-(q[n-j][1]-q[n-j-1][1]))*9;s+=.45*Math.hypot(p[i][0]-q[n-1][0],p[i][1]-q[n-1][1])+Math.random()*.03
    if(s<best){best=s;this.path=p;this.i=i}}
   this.left=20}
  let p=this.path,a=this.q[this.q.length-1],i=this.i++;this.left--
  let d=[p[i+1][0]-p[i][0],p[i+1][1]-p[i][1]],pull=.03
  let r=[clamp(a[0]+d[0]+pull*(p[i+1][0]-a[0]),.03,.97),clamp(a[1]+d[1]+pull*(p[i+1][1]-a[1]),.03,.97)]
  this.q.push(r);if(this.q.length>14)this.q.shift();return r
 }
}
// SHA-256, so the sealed guess also works on pages opened from disk
function sha(s){
 let K=[],H=[],f=(x)=>((x-Math.floor(x))*4294967296)|0,n=2,c=0
 while(c<64){let p=1;for(let i=2;i*i<=n;i++)if(n%i===0){p=0;break}if(p){if(c<8)H[c]=f(Math.sqrt(n));K[c++]=f(Math.cbrt(n))}n++}
 let b=[...new TextEncoder().encode(s)],L=b.length*8;b.push(128);while(b.length%64!==56)b.push(0);b.push(0,0,0,0,L>>>24,L>>>16&255,L>>>8&255,L&255)
 const R=(x,n)=>x>>>n|x<<32-n
 for(let o=0;o<b.length;o+=64){let w=[],h=H.slice();for(let i=0;i<64;i++){w[i]=i<16?b[o+4*i]<<24|b[o+4*i+1]<<16|b[o+4*i+2]<<8|b[o+4*i+3]:(w[i-16]+(R(w[i-15],7)^R(w[i-15],18)^w[i-15]>>>3)+w[i-7]+(R(w[i-2],17)^R(w[i-2],19)^w[i-2]>>>10))|0
  let t=(h[7]+(R(h[4],6)^R(h[4],11)^R(h[4],25))+(h[4]&h[5]^~h[4]&h[6])+K[i]+w[i])|0,u=((R(h[0],2)^R(h[0],13)^R(h[0],22))+(h[0]&h[1]^h[0]&h[2]^h[1]&h[2]))|0
  h=[(t+u)|0,h[0],h[1],h[2],(h[3]+t)|0,h[4],h[5],h[6]]}
  H=H.map((v,i)=>(v+h[i])|0)}
 return H.map(v=>(v>>>0).toString(16).padStart(8,'0')).join('')
}
const api={Net,Reader,Future,Echo,luck,sha,STEP};if(typeof module!=='undefined')module.exports=api;else root.VixCore=api
})(this)

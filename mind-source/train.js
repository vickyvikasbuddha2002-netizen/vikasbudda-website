// node train.js  ->  ../js/mind-words.js   (plain JS, no dependencies)
const fs=require('fs'),path=require('path'),P=require('./phrases.js'),labels=Object.keys(P),D=1024,H=48,K=labels.length
let seed=7;const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296},pick=a=>a[Math.floor(rnd()*a.length)]
const {feats}=require('../js/mind-text.js')
const data=[];labels.forEach((l,y)=>P[l].split('|').forEach(s=>data.push([s,y])))
const pre=['','','','','please ','can you ','could you ','vix ','hey vix ','ok ','now ','i want you to ','just ','so ','um ','robot '],post=['','','','',' please',' now',' vix',' for me',' ok',' quickly',' again',' a bit']
function typo(s){if(rnd()>.3||s.length<5)return s;let i=1+Math.floor(rnd()*(s.length-2)),r=rnd();return r<.4?s.slice(0,i)+s.slice(i+1):r<.7?s.slice(0,i)+s[i+1]+s[i]+s.slice(i+2):s.slice(0,i)+s[i]+s.slice(i)}
const W=new Float64Array(D*H).map(()=>(rnd()-.5)*.3),V=new Float64Array(H*K).map(()=>(rnd()-.5)*.3),b=new Float64Array(H),c=new Float64Array(K)
function fwd(x,w=W,v=V){let h=new Float64Array(H),o=new Float64Array(K);for(let [i,a] of x)for(let j=0;j<H;j++)h[j]+=a*w[i*H+j];for(let j=0;j<H;j++)h[j]=Math.tanh(h[j]+b[j]);let m=-1e9;for(let k=0;k<K;k++){let s=c[k];for(let j=0;j<H;j++)s+=h[j]*v[j*K+k];o[k]=s;m=Math.max(m,s)}let z=0;for(let k=0;k<K;k++)z+=o[k]=Math.exp(o[k]-m);for(let k=0;k<K;k++)o[k]/=z;return [h,o]}
const E=170,count=labels.map((_,y)=>data.filter(d=>d[1]===y).length)
for(let e=0;e<E;e++){let lr=.1*(1-e/E)+.002;for(let n=0;n<data.length*4;n++){
 let y=Math.floor(rnd()*K);if(rnd()<.09)y=K-1;let s=pick(P[labels[y]].split('|'));s=typo(pick(pre)+s+pick(post))
 let x=feats(s),[h,o]=fwd(x),d=new Float64Array(H)
 for(let k=0;k<K;k++){let g=o[k]-(k===y?.95:.05/(K-1));for(let j=0;j<H;j++){d[j]+=g*V[j*K+k];V[j*K+k]-=lr*(g*h[j]+2e-4*V[j*K+k])}c[k]-=lr*g}
 for(let j=0;j<H;j++){let g=d[j]*(1-h[j]*h[j]);b[j]-=lr*g;for(let [i,a] of x)W[i*H+j]-=lr*(g*a+1e-4*W[i*H+j])}
}}
const q=a=>{let m=Math.max(...Array.from(a,Math.abs)),i=Int8Array.from(a,v=>Math.round(v/m*127));return [m/127,Buffer.from(i.buffer).toString('base64')]}
const out={labels,D,H,W:q(W),V:q(V),b:q(b),c:q(c)}
fs.writeFileSync(path.join(__dirname,'../js/mind-words.js'),'// Trained by mind-source/train.js\nwindow.VixWords='+JSON.stringify(out)+'\n')
// Phrases deliberately worded differently from phrases.js
const T=`could you give us a little dance|dance
make a full circle|spin
look over to the left side|left
gaze right please|right
go have a snooze|sleep
time to wake up buddy|wake
crack a joke for me|joke
which company employs vikas right now|current
what companies did he work at earlier|previous
how many years has vikas been working|experience
is he good with siemens nx|nx
can he use catia v5|othercad
what is his highest degree|education
which college did he go to|education
does he hold any certificates|certs
how can i email vikas|contact
give me his cv|resume
what city is he in|location
why would i hire this guy|hire
tell me who created you|who_vikas
is there a real version of you|exists
what is the price|exists
explain the hydration puck project|puck
how do your wheels work|motors
has he done any aerospace work|aircraft
does he know python programming|automation
is he comfortable with teamcenter|plm
does he understand gd&t|gdt
can he run fea simulation|analysis
does he own a 3d printer|printing
let me see inside your head|xray
make the room dark|night
bring the lights back|day
you are really clever|praise
you are a terrible robot|insult
guess my next choice|mindread
can you see through my camera|camera
pretend you are furious|angry
give me a big smile|happy
roll over to the plant|driveright
come a little closer|come
move backwards|back
what are you able to do|cando
who are you exactly|whoami
how are things|howare
many thanks|thanks
what is the tallest mountain|other
i had eggs for breakfast|other
how do rockets fly|other
broccoli|other
tell me about his cad tools|skills
have you got feelings of love for me|love
what are you powered by chatgpt|smart
wipe everything you know about me|forget
do you ever dream at night|dream`.split('\n').map(s=>s.split('|'))
const dq=([s,t])=>Float64Array.from(new Int8Array(Buffer.from(t,'base64')),v=>v*s),w2=dq(out.W),v2=dq(out.V)
let ok=0;for(let [s,l] of T){let o=fwd(feats(s),w2,v2)[1],i=o.indexOf(Math.max(...o));if(labels[i]===l)ok++;else console.log('miss',s,'->',labels[i],o[i].toFixed(2),'want',l)}
const T2=`do a little twirl for me|spin
could you look upwards|up
stare at the floor|down
dance like nobody is watching|dance
i am leaving now bye|bye
let us celebrate|party
where was his last job|previous
which firm is he working for now|current
how long is his career so far|experience
is vikas a certified solidworks user|certs
does he use solidworks|othercad
has he any experience with aeroplanes|aircraft
can i see the cv please|resume
what is the best way to contact vikas|contact
where in india does he live|location
is he worth hiring|hire
what is that water puck thing|puck
how many motors are inside you|motors
are you for sale|exists
do you run on a neural network|smart
turn the lights off|night
put the lights on|day
you are adorable|praise
i really hate you|insult
pretend to be sad|sad
make an angry face|angry
drive over to the mug|driveleft
back away from me|back
what tricks can you do|cando
tell me something funny|joke
what do you call yourself|whoami
try to read my mind|mindread
show me your brain activity|xray
zoom in on your face|close
does he know how to do pmi in nx|nx
what about engineering change management|plm
has he written any macros|automation
where did he go to university|education
does he have a 3d printer at home|printing
how do i bake bread|other
the cat sat on the mat|other
who painted the mona lisa|other
cucumber|other
what is 12 times 9|other`.split('\n').map(s=>s.split('|'));let k2=0
for(let [s,l] of T2){let o=fwd(feats(s),w2,v2)[1],i=o.indexOf(Math.max(...o));if(labels[i]===l)k2++;else console.log('miss2',s,'->',labels[i],o[i].toFixed(2),'want',l)}
console.log('second unseen set',k2+'/'+T2.length)
console.log(K,'classes',D*H+H*K+H+K,'weights · unseen phrases',ok+'/'+T.length)

(()=>{
const one=s=>document.querySelector(s),many=s=>document.querySelectorAll(s),html=document.documentElement
const cur=one('.eyecur'),quiet=matchMedia('(prefers-reduced-motion:reduce)').matches
if(quiet)return
const fine=matchMedia('(any-pointer:fine)').matches
if(fine){
 let x=0,y=0,X=0,Y=0,raf=0
 function follow(){let d=X-x;x+=d*.48;y+=(Y-y)*.48;cur.style.transform='translate3d('+x+'px,'+y+'px,0) skewX('+Math.max(-16,Math.min(16,-d*.25))+'deg)';raf=(Math.abs(d)+Math.abs(Y-y)>.25)?requestAnimationFrame(follow):0}
 window.addEventListener('pointermove',e=>{
 if(e.pointerType!=='mouse'||one('dialog[open]')){html.classList.remove('eyes');return}
 if(!html.classList.contains('eyes')){x=e.clientX;y=e.clientY;html.classList.add('eyes')}
 X=e.clientX;Y=e.clientY;cur.classList.toggle('right',X>innerWidth*.5);cur.classList.toggle('over',!!e.target.closest('a,button,summary,canvas'))
 if(!raf)follow()
 },{passive:true})
 document.addEventListener('pointerleave',()=>html.classList.remove('eyes'))
 window.addEventListener('blur',()=>html.classList.remove('eyes'))
 window.addEventListener('pointerdown',()=>{cur.classList.add('blink');setTimeout(()=>cur.classList.remove('blink'),150)})
 many('.tile,.links a,.pill,.dir').forEach(b=>{
 b.onpointermove=e=>{let r=b.getBoundingClientRect(),dx=(e.clientX-r.left)/r.width-.5,dy=(e.clientY-r.top)/r.height-.5
 b.style.transform=b.classList.contains('tile')?'perspective(750px) rotateX('+(-dy*8)+'deg) rotateY('+(dx*9)+'deg)':'translate('+dx*15+'px,'+dy*14+'px)'}
 b.onpointerleave=()=>b.style.transform=''
 })
}
let reveal=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');reveal.unobserve(e.target)}}),{threshold:.06})
many('.case>div,.sim,.job,.note,.tile,.section>h2,.contact .wrap').forEach((el,i)=>{el.classList.add('lift');el.style.setProperty('--lag',i%3*62+'ms');reveal.observe(el)})
function sc(){let u=scrollY/(html.scrollHeight-innerHeight);one('.readline').style.transform='scaleX('+u+')';one('.dial').style.transform='rotate('+Math.min(85,u*430)+'deg)'}
window.addEventListener('scroll',sc,{passive:true});sc()
window.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch')return;let s=document.createElement('span');s.className='ping';s.style.left=e.clientX+'px';s.style.top=e.clientY+'px';document.body.append(s);setTimeout(()=>s.remove(),460)})
})()

(()=>{
const frame=document.querySelector('#heroSix'), explode=document.querySelector('#explode'),hi=document.querySelector('#react')
function tell(action){frame.contentWindow.postMessage(action,'*')}
function set(open){explode.setAttribute('aria-pressed',open);explode.textContent='Assemble ↓'}
hi.onclick=()=>{set(false);tell('greet')}
explode.onclick=()=>{let open=explode.getAttribute('aria-pressed')!=='true';set(open);tell(open?'explode':'home')}
addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data==='assembled')set(false)})
new IntersectionObserver(entries=>tell(entries[0].isIntersecting?'wake':'sleep')).observe(frame)
})()

;(()=>{
 const picture=document.getElementById('reviewPicture'),link=document.getElementById('reviewLink')
 const buttons=[...document.querySelectorAll('.reviewTabs button')]
 const views=[['VIX_R09.png','VIX in terracotta, seen from the front left'],['VIX_R09_Front.png','The 70 mm head and recessed collar, seen from the front'],['exploded.png','Exploded view of the display, drive and head assembly']]
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
 const [file,alt]=views[i]
 picture.src='assets/'+file;link.href=i===2?'#build':picture.src;link.target=i===2?'_self':'_blank';picture.alt=i===2?'Scroll through the 3D assembly':alt
 buttons.forEach((btn,j)=>btn.setAttribute('aria-pressed',String(i===j)))
 }))
})()

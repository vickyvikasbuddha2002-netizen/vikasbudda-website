(()=>{
const frame=document.querySelector('#heroSix'), explode=document.querySelector('#explode'),hi=document.querySelector('#react')
function tell(action){frame.contentWindow.postMessage(action,'*')}
function set(open){explode.setAttribute('aria-pressed',open);explode.textContent=open?'Assemble':'Explode'}
hi.onclick=()=>{set(false);tell('greet')}
explode.onclick=()=>{let open=explode.getAttribute('aria-pressed')!=='true';set(open);tell(open?'explode':'home')}
addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.data==='assembled')set(false)})
new IntersectionObserver(entries=>tell(entries[0].isIntersecting?'wake':'sleep')).observe(frame)
})()

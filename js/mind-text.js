// Turns a sentence into sparse hashed features. Shared by the browser and the trainer.
(function(root){
const stop=new Set('the a an please of just ok um so vix robot'.split(' '))
function hash(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}h^=h>>>13;return (h>>>0)%1024}
function clean(s){return s.toLowerCase().replace(/[’']/g,'').replace(/\bgd ?(&|and|n) ?t\b/g,'gdt').replace(/x-?ray/g,'x ray').replace(/[^a-z0-9. ]+/g,' ').replace(/\.(?!\d)/g,' ').replace(/\s+/g,' ').trim()}
function feats(s){
 let all=clean(s).split(' ').filter(Boolean),w=all.filter(t=>!stop.has(t)),f=new Map();if(!w.length)w=all
 const add=(k,v)=>{let i=hash(k);f.set(i,(f.get(i)||0)+v)}
 w.forEach((t,i)=>{add('w'+t,1);add('b'+(w[i-1]||'^')+'_'+t,.6);let p='<'+t+'>';for(let j=0;j+3<=p.length;j++)add('c'+p.slice(j,j+3),.32)})
 let n=Math.sqrt([...f.values()].reduce((a,b)=>a+b*b,0))||1
 return [...f].map(([i,v])=>[i,v/n*2])
}
const api={feats,clean};if(typeof module!=='undefined')module.exports=api;else root.VixText=api
})(this)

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

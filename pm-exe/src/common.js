const deskCast=(o={})=>{office();plant(985,1196);
 ch('des',190,1400,1.24,{noshadow:1,nolegs:1,eyes:'dot',...o.des});ch('pm',540,1400,1.28,{noshadow:1,nolegs:1,...o.pm});ch('dev',880,1400,1.2,{noshadow:1,nolegs:1,eyes:'flat',mouth:'flat',...o.dev});
 table();tablet(200,1200,1.12);laptop(878,1196,1.12);mug(395,1198);shoes(190,'#fff');shoes(540,INK);shoes(880,INK)};
function phoneApp(x,y,s,rot=0){at_(x,y,s,()=>{box(-90,-160,180,320,26,C.navy,9);box(-72,-136,144,268,10,'#fff',6);at_(0,-60,1,()=>{box(-44,-10,88,54,8,C.red,7);box(-58,-26,116,26,10,'#FFE2B8',7)});text('FOOD',0,40,38,'m');box(-50,66,100,40,12,C.green,6);text('ORDER',0,96,28,'m','#fff')},rot)}
function qa(kind,s,y,p,w=840){at_(540,y,p,()=>{const bad=kind=='x';let z=58;while(tw(s,z)>w-190)z-=2;box(-w/2,-72,w,144,24,bad?'#FFECEA':'#E4F8E9',9);oval(-w/2+78,0,42,42,bad?C.red:C.green,8);if(bad){line([[-w/2+62,-16],[-w/2+94,16]],'#fff',10);line([[-w/2+94,-16],[-w/2+62,16]],'#fff',10)}else line([[-w/2+58,2],[-w/2+72,18],[-w/2+99,-15]],'#fff',10);text(s,-w/2+148,18,z,'h',bad?'#8A2A22':INK,'left')})}
const IDEAS=['AI chat','Dark mode','Confetti','Login fix','3D logo','Stickers','Podcast','Maps','Games','Polls','VR menu','Memes','Coins','Badges','Radio','Avatars','Stories','Themes','Karaoke','Horoscope','Pet mode','Dance','NFTs','Magic'],NC=[C.yel,'#FFB3D0','#A8E6DF','#BFD9FF','#FFD0A0'];
function wall(n,t0,stamps){box(70,420,940,470,16,'#fff',11);IDEAS.slice(0,n).forEach((s,i)=>{const c=i%6,r=Math.floor(i/6),x=158+c*153,y=490+r*107,d=t0+.35+i*.022;const p=T<d?0:back((T-d)/.25);at_(x,y,p,()=>{box(-64,-44,128,88,5,NC[(i*3+r)%5],6,1.2);let z=34;while(tw(s,z)>112)z-=1;text(s,0,11,z)},((i*37)%7-3)*.02);
  if(stamps!=null){const q=stamps+i*.045;if(T>q){const k=1+1.2*(1-clamp((T-q)/.1));at_(x+36,y+27,k*.78,()=>{box(-34,-25,68,50,8,'#fff',6,1,C.red);text('P1',0,15,40,'m',C.red)},-.15)}}})}
function card(L,name,col,x=0){cx.save();cx.translate(x,0);box(80,380,920,860,20,'#fff',11);box(80,380,920,140,20,col,11);oval(178,450,50,50,'#fff',9);text(L,178,472,62,'m');text(name,590,476,76,'m','#fff')}
function headlet(x,y,s,c,h){at_(x,y,s,()=>{box(-40,30,80,70,26,h,8);oval(0,0,36,38,c,8);oval(-12,-2,4,4,INK,0,.4);oval(12,-2,4,4,INK,0,.4);line([[-11,13],[0,18],[11,13]],INK,5,.5);blob([[-38,-8],[-30,-36],[0,-46],[30,-36],[38,-8],[14,-24],[-14,-24]],'#38251A',6)})}
const RCOL=[C.red,C.org,C.teal,C.blue];
function row(y,lab,val,p,col){at_(0,y,1,()=>{cx.globalAlpha=clamp(p);text(lab,-195,0,40,'h','#555','left');text(val,195,0,44,'m',col||INK,'right');cx.globalAlpha=1})}
function score(x,name,icon,vals,res,t,col,rp){box(x-235,430,470,800,20,'#fff',11);box(x-235,430,470,120,20,col,11);text(name,x,510,56,'m','#fff');icon(x,655);
 cx.save();cx.translate(x,0);vals.forEach((v,i)=>row(800+i*68,v[0],v[1],(T-t-.1-i*.14)/.15));line([[-195,1030],[195,1030]],INK,7);cx.restore();at_(x,1135,pop(rp),()=>{text(res,0,30,res.length>3?104:110,'m',col)})}
const confetti=(x,y)=>{cx.beginPath();cx.moveTo(x-95,y+72);cx.lineTo(x-42,y-34);cx.lineTo(x+18,y+32);cx.closePath();paint(C.purp,8);line([[x-76,y+34],[x-50,y+54]],C.yel,8);line([[x-58,y-2],[x-16,y+46]],C.yel,8);for(let i=0;i<16;i++){const a=-1.35+i*.11,r=62+((i*53)%78)+Math.sin(T*6+i)*6;cx.fillStyle=[C.pink,C.yel,C.teal,C.sky][i%4];cx.fillRect(x+Math.cos(a)*r-10,y-10+Math.sin(a)*r,15,15)}};
const lock=(x,y)=>{line([[x-36,y-5],[x-36,y-48],[x,y-76],[x+36,y-48],[x+36,y-5]],INK,15);box(x-62,y-8,124,92,14,C.yel,9);oval(x,y+28,11,11,INK,0);line([[x,y+30],[x,y+56]],INK,10)};
// ---- shared helpers for ep06+ ----
const hand=(x,y,c)=>oval(x,y,17,18,c,8,1);
const clip=k=>(l,r)=>{box(-62,-296,124,150,8,'#A8703C',8);box(-50,-282,100,128,3,'#fff',5);box(-20,-306,40,22,5,'#9AA0AE',6);for(let i=0;i<3;i++){box(-42,-262+i*36,20,20,3,'#fff',5,.6);line([[-12,-251+i*36],[40,-251+i*36]],'#B8BBC6',5,.6)}line([[-40,-252],[-33,-244],[-20,-264]],C.green,6,.5);hand(-62,-205,LOOK[k].skin);hand(62,-205,LOOK[k].skin)};
const pad=k=>(l,r)=>{box(-54,-290,108,134,5,'#fff',8);for(let i=0;i<5;i++)oval(-38+i*19,-290,5,8,INK,0,.5);for(let i=0;i<3;i++)line([[-36,-256+i*28],[-12,-262+i*28],[12,-254+i*28],[36,-260+i*28]],C.blue,5,.6);hand(-54,-205,LOOK[k].skin);hand(54,-205,LOOK[k].skin)};
const HOLD={l:[[0,'hold']],r:[[0,'hold']]};
const stand=(o,y=1470)=>{for(const[k,x,s,p]of o)ch(k,x,y,s,p||{})};
function back0(){cx.save();cx.translate(0,140);office();cx.restore()}
function star(x,y,r,c=C.yel,lw=11){const p=[];for(let i=0;i<10;i++){const a=i/10*6.2832-1.5708,q=i%2?r*.47:r;p.push([x+Math.cos(a)*q+J(2),y+Math.sin(a)*q+J(2)])}cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(...q):cx.moveTo(...q));cx.closePath();paint(c,lw)}
function arrow(x1,y1,x2,y2,c=INK,lw=10){line([[x1,y1],[x2,y2]],c,lw);const a=Math.atan2(y2-y1,x2-x1);for(const d of[2.55,-2.55])line([[x2,y2],[x2+Math.cos(a+d)*26,y2+Math.sin(a+d)*26]],c,lw)}
function rain(n,t0,x0,x1,y0,y1){if(T<t0)return;for(let i=0;i<n;i++){const u=((T-t0)*.38+i*.137)%1;if((T-t0)*.38<(i*.137)%1*.5)continue;cx.fillStyle=[C.pink,C.yel,C.teal,C.sky,C.purp][i%5];cx.save();cx.translate(x0+((i*167)%997)/997*(x1-x0),lerp(y0,y1,u));cx.rotate(T*3+i);cx.fillRect(-10,-6,20,12);cx.restore()}}

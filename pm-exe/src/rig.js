const W=1080,H=1920,INK='#141213';
const C={red:'#E5382B',dred:'#B5241B',yel:'#FFD23C',org:'#FF9A1F',teal:'#2BC0B4',blue:'#2C6BDE',sky:'#4DB1FF',green:'#2BB24C',purp:'#7B5CFA',pink:'#FF6FA8',gray:'#4D505C',navy:'#2A2B3C'};
let cx,T=0,SEED=0,K=0;
const rnd=()=>{K++;let x=Math.imul(K*374761393+SEED*668265263,1274126177);x^=x>>>13;x=Math.imul(x,1103515245);x^=x>>>16;return (x>>>0)/4294967296-.5};
const J=a=>rnd()*2*a;
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), lerp=(a,b,k)=>a+(b-a)*k;
const ease=k=>{k=clamp(k);return k*k*(3-2*k)};
const back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const pop=(t0,d=.28)=>T<t0?0:back((T-t0)/d);
const kf=(list,d=.3,e=ease)=>{let v=list[0][1];for(let i=1;i<list.length;i++){const[t,x,dd]=list[i];v=lerp(v,x,e((T-t)/(dd||d)))}return v};
const at=(list)=>{let v=list[0][1];for(const[t,x]of list)if(T>=t)v=x;return v};
function smooth(p,closed){cx.beginPath();const n=p.length;
 if(closed){let m=[(p[n-1][0]+p[0][0])/2,(p[n-1][1]+p[0][1])/2];cx.moveTo(...m);for(let i=0;i<n;i++){const q=p[(i+1)%n];cx.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+q[0])/2,(p[i][1]+q[1])/2)}cx.closePath()}
 else{cx.moveTo(...p[0]);for(let i=1;i<n-1;i++)cx.quadraticCurveTo(p[i][0],p[i][1],(p[i][0]+p[i+1][0])/2,(p[i][1]+p[i+1][1])/2);cx.lineTo(...p[n-1])}}
function paint(fill,lw,col){if(fill){cx.fillStyle=fill;cx.fill()}if(lw){cx.lineWidth=lw;cx.strokeStyle=col||INK;cx.lineJoin=cx.lineCap='round';cx.stroke()}}
function blob(p,fill,lw=9,j=1.6,col){smooth(p.map(q=>[q[0]+J(j),q[1]+J(j)]),true);paint(fill,lw,col)}
function oval(x,y,rx,ry,fill,lw=9,j=1.6,col){const n=Math.max(8,Math.min(22,Math.round((rx+ry)/9)));const k=1/Math.cos(Math.PI/n)*.995;const p=[];for(let i=0;i<n;i++){const a=i/n*6.2832;p.push([x+Math.cos(a)*rx*k,y+Math.sin(a)*ry*k])}blob(p,fill,lw,j,col)}
function box(x,y,w,h,r,fill,lw=9,j=1.8,col){const p=[];const side=(x1,y1,x2,y2)=>{const L=Math.hypot(x2-x1,y2-y1),n=Math.max(1,Math.round(L/70));for(let i=0;i<=n;i++)p.push([lerp(x1,x2,i/n)+J(j),lerp(y1,y2,i/n)+J(j)])};
 r=Math.min(r,w/2,h/2);side(x+r,y,x+w-r,y);p.push([x+w-r*.25,y+r*.25]);side(x+w,y+r,x+w,y+h-r);p.push([x+w-r*.25,y+h-r*.25]);side(x+w-r,y+h,x+r,y+h);p.push([x+r*.25,y+h-r*.25]);side(x,y+h-r,x,y+r);p.push([x+r*.25,y+r*.25]);smooth(p,true);paint(fill,lw,col)}
function line(p,col=INK,lw=9,j=1.4){const q=[];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]],n=Math.max(1,Math.round(Math.hypot(b[0]-a[0],b[1]-a[1])/60));for(let k=0;k<n;k++)q.push([lerp(a[0],b[0],k/n)+J(j),lerp(a[1],b[1],k/n)+J(j)])}q.push([p[p.length-1][0]+J(j),p[p.length-1][1]+J(j)]);smooth(q,false);paint(null,lw,col)}
const F={m:'"Permanent Marker"',h:'"Patrick Hand"',b:'"Caveat Brush"'};
function text(s,x,y,size,f='h',col=INK,al='center',rot=0){cx.save();cx.translate(x,y);cx.rotate(rot);cx.font=`${size}px ${F[f]}`;cx.textAlign=al;cx.textBaseline='alphabetic';cx.fillStyle=col;cx.fillText(s,0,0);cx.restore()}
function tw(s,size,f='h'){cx.font=`${size}px ${F[f]}`;return cx.measureText(s).width}
function at_(x,y,s,fn,rot=0,sy){if(s<=0.001)return;cx.save();cx.translate(x,y);cx.rotate(rot);cx.scale(s,sy??s);fn();cx.restore()}
function wrap(s,size,f,max){const o=[];let l='';for(const w of s.split(' ')){const n=l?l+' '+w:w;if(tw(n,size,f)>max&&l){o.push(l);l=w}else l=n}o.push(l);
 if(o.length==2){const ws=s.split(' ');let best=o,bd=1e9;for(let i=1;i<ws.length;i++){const a=ws.slice(0,i).join(' '),b=ws.slice(i).join(' '),A=tw(a,size,f),B=tw(b,size,f);if(A<=max&&B<=max&&Math.abs(A-B)<bd){bd=Math.abs(A-B);best=[a,b]}}return best}return o}
function burst(x,y,r,fill,n=11,lw=9){const p=[];for(let i=0;i<n*2;i++){const a=i/(n*2)*6.2832,q=i%2?r*.74:r;p.push([x+Math.cos(a)*q+J(2),y+Math.sin(a)*q+J(2)])}cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(...q):cx.moveTo(...q));cx.closePath();paint(fill,lw)}
function spark(x,y,r,c=C.yel){if(r<1)return;const p=[];for(let i=0;i<8;i++){const a=i/8*6.2832-1.57,q=i%2?r*.35:r;p.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}cx.beginPath();p.forEach((q,i)=>i?cx.lineTo(...q):cx.moveTo(...q));cx.closePath();paint(c,5)}
function bulb(x,y,s){at_(x,y,s,()=>{for(let i=0;i<9;i++){const a=-3.5+i*.48;line([[Math.cos(a)*78,Math.sin(a)*78],[Math.cos(a)*104,Math.sin(a)*104]],'#F5B400',8)}box(-20,42,40,34,8,'#9AA0AE',8);oval(0,0,56,56,C.yel,9);line([[-16,14],[-6,-4],[6,14],[16,-4]],'#B98600',5)})}
// ---------- characters (feet at 0,0; ~625 units tall) ----------
const POSE={rest:[[118,-262],[122,-172]],up:[[122,-385],[146,-470]],cheer:[[140,-400],[172,-500]],wide:[[150,-352],[222,-322]],point:[[150,-355],[228,-395]],chest:[[138,-238],[36,-222]],think:[[132,-232],[52,-352]],shrug:[[140,-262],[196,-300]],hold:[[132,-240],[62,-212]],down:[[126,-262],[150,-160]]};
function posePts(list){ // list [[t,name],...]
 let a=POSE[list[0][1]];for(let i=1;i<list.length;i++){const b=POSE[list[i][1]],k=back((T-list[i][0])/.3);a=a.map((p,q)=>[lerp(p[0],b[q][0],k),lerp(p[1],b[q][1],k)])}return a}
const LOOK={pm:{skin:'#C6895F',body:C.red,leg:C.navy,shoe:INK},dev:{skin:'#996342',body:C.gray,leg:C.navy,shoe:INK},des:{skin:'#DFA681',body:'#FFA630',leg:'#3D417A',shoe:'#fff'},boss:{skin:'#8A5536',body:'#F2601B',leg:C.navy,shoe:'#fff'},user:{skin:'#A96D49',body:C.green,leg:'#3D417A',shoe:'#fff'},ba:{skin:'#B47851',body:'#fff',leg:'#8C93A3',shoe:INK},qa:{skin:'#D29A6B',body:'#2B2F45',leg:'#1B1C28',shoe:INK}};
function arm(side,pts,L){const s=side=='l'?-1:1,S=[86*s,-328],p=[S,[pts[0][0]*s,pts[0][1]],[pts[1][0]*s,pts[1][1]]];
 const h=p[2],e=p[1],d=Math.hypot(h[0]-e[0],h[1]-e[1])||1,w=[h[0]-(h[0]-e[0])/d*14,h[1]-(h[1]-e[1])/d*14];
 const q=[S,e,w].map(v=>[v[0]+J(1.3),v[1]+J(1.3)]);
 oval(h[0],h[1],17,18,L.skin,9,1);
 for(const[c,lw]of[[INK,50],[L.body,32]]){cx.beginPath();cx.moveTo(...q[0]);cx.quadraticCurveTo(q[1][0],q[1][1],q[2][0],q[2][1]);if(Math.abs(q[1][0]-q[2][0])>70&&q[2][0]*s<80){cx.beginPath();cx.moveTo(...q[0]);cx.lineTo(...q[1]);cx.lineTo(...q[2])}paint(null,lw,c)}
 oval(h[0],h[1],15,16,L.skin,0,1);smoothHand(h)}
function smoothHand(h){cx.beginPath();cx.arc(h[0],h[1],18,0,6.3);paint(null,8)}
function eyes(mode,x1,x2,y,look=0,blink){
 if(blink&&mode!='happy'){line([[x1-10,y],[x1+10,y]],INK,7);line([[x2-10,y],[x2+10,y]],INK,7);return}
 if(mode=='happy'){for(const x of[x1,x2])line([[x-15,y+4],[x-6,y-8],[x+6,y-8],[x+15,y+4]],INK,7,.8);return}
 for(const x of[x1,x2])oval(x+look*9,y,mode=='wide'?10:8,mode=='wide'?11:9,INK,0,.8);
 if(mode=='flat'){line([[x1-18,y-10],[x1+18,y-8]],INK,7,.8);line([[x2-18,y-8],[x2+18,y-10]],INK,7,.8)}
 if(mode=='sad'){line([[x1-20,y-26],[x1+14,y-36]],INK,7,.8);line([[x2-14,y-36],[x2+20,y-26]],INK,7,.8)}
 if(mode=='keen'||mode=='wide'){line([[x1-18,y-34],[x1+14,y-38]],INK,7,.8);line([[x2-14,y-38],[x2+18,y-34]],INK,7,.8)}
 if(mode=='angry'){line([[x1-18,y-34],[x1+16,y-20]],INK,7,.8);line([[x2-16,y-20],[x2+18,y-34]],INK,7,.8)}}
function mouth(mode,x,y,talk){
 if(talk>.16){const h=5+talk*15,w=17+talk*7;blob([[x-w,y-h*.5],[x,y-h*.75],[x+w,y-h*.5],[x+w*.8,y+h*.6],[x,y+h*1.25],[x-w*.8,y+h*.6]],INK,5,1);if(talk>.55)oval(x,y+h*.55,w*.42,h*.3,'#E8665C',0,.5);return}
 if(mode=='smile')line([[x-24,y-7],[x-10,y+4],[x+8,y+5],[x+24,y-8]],INK,7,.8);
 else if(mode=='grin'){blob([[x-30,y-12],[x,y-8],[x+30,y-12],[x+22,y+14],[x,y+24],[x-22,y+14]],INK,5,1);blob([[x-20,y-8],[x,y-5],[x+20,y-8],[x+17,y],[x-17,y]],'#fff',0,.5)}
 else if(mode=='frown')line([[x-22,y+8],[x-8,y-4],[x+8,y-4],[x+22,y+8]],INK,7,.8);
 else if(mode=='wob')line([[x-24,y+3],[x-12,y-5],[x,y+4],[x+12,y-4],[x+24,y+4]],INK,7,.8);
 else if(mode=='o')oval(x,y,9,11,INK,0,.8);
 else line([[x-18,y+1],[x+18,y-2]],INK,7,.8)}
function ch(kind,x,y,s,o={}){const L=LOOK[kind],ph={pm:0,dev:1.3,des:2.1,boss:3.2,user:4,ba:5.1,qa:2.7}[kind];
 const talk=o.mute?0:TALK(kind),bob=Math.sin(T*2.6+ph)*.006+talk*.018,sq=(o.squash||0);
 const blink=((T+ph*1.7)%3.3)<.1;const walk=o.walk||0;
 cx.save();cx.translate(x,y);if(!o.noshadow){cx.fillStyle='rgba(20,18,19,.085)';cx.beginPath();cx.ellipse(0,-4,128*s,17*s,0,0,6.3);cx.fill()}
 cx.translate(0,-(o.jump||0));cx.scale(s*(1-bob*.5+sq*.5),s*(1+bob-sq));cx.rotate((o.lean||0)+(walk?Math.sin(T*13)*.03:0));
 const sw=walk?Math.sin(T*13)*34:0;
 if(!o.nolegs)for(const[d,q]of[[-36,sw],[36,-sw]]){cx.beginPath();cx.moveTo(d*.95,-130);cx.lineTo(d+q+J(1),-28);paint(null,56,INK);cx.beginPath();cx.moveTo(d*.95,-130);cx.lineTo(d+q,-28);paint(null,38,L.leg);
  const f=d+q,g=d<0?-1:1;blob([[f-30*(g<0?1.25:1),-14],[f-22,-34],[f+22,-34],[f+30*(g>0?1.25:1),-14],[f+24,4],[f-24,4]],L.shoe,9,1.6)}
 // behind-head hair
 const tilt=(o.tilt||0)+Math.sin(T*1.7+ph)*.012+talk*.02;
 if(o.back)o.back();
 // body
 box(-102,-364,204,252,46,L.body,10);
 if(kind=='pm'){for(const g of[-1,1])blob([[g*4,-318],[g*16,-300],[g*50,-334],[g*46,-354],[g*36,-352]],C.dred,7,1);for(const b of[-268,-222,-176])oval(0,b,6,6,INK,0,.8)}
 if(kind=='dev'){line([[-20,-358],[-18,-312]],'#fff',5);line([[20,-358],[21,-312]],'#fff',5);if(!o.nolegs)line([[-62,-122],[-54,-192],[54,-192],[62,-122]],INK,7)}
 if(kind=='boss'){line([[-20,-358],[-18,-306]],'#fff',5);line([[20,-358],[21,-306]],'#fff',5);if(!o.nolegs)line([[-66,-122],[-56,-196],[56,-196],[66,-122]],INK,7);oval(0,-262,15,15,C.yel,7,.8)}
 if(kind=='des'){line([[-34,-360],[0,-318],[34,-360]],INK,6);oval(0,-312,9,10,C.teal,5,.8);for(const[a,b]of[[-50,-176],[10,-178],[-20,-148],[44,-150]])oval(a,b,6,6,'#fff',0,.6)}
 if(kind=='ba'){for(const g of[-1,1])blob([[g*3,-340],[g*34,-362],[g*48,-340],[g*30,-322]],'#fff',7,1);for(const b of[-290,-240,-190])oval(0,b,5,5,INK,0,.6)}
 if(kind=='user')line([[-30,-360],[0,-342],[30,-360]],INK,7);
 const AL=posePts(o.l||[[0,'rest']]),AR=posePts(o.r||[[0,'rest']]);
 const hl=AL[1][1]>-370,hr=AR[1][1]>-370;
 if(hl)arm('l',AL,L);if(hr)arm('r',AR,L);if(o.prop)o.prop(AL,AR);
 // head
 cx.save();cx.translate(0,-372);cx.rotate(tilt);cx.translate(0,372-(o.headY||0));const E=o.eyes||'dot',M=o.mouth||'smile',lk=o.look||0;
 if(kind=='pm'){blob([[-106,-510],[-100,-448],[-60,-392],[-6,-370],[48,-382],[92,-430],[108,-490],[100,-550],[0,-572],[-98,-550]],L.skin,10);
  blob([[-116,-484],[-142,-522],[-106,-536],[-116,-578],[-78,-578],[-72,-614],[-32,-602],[0,-632],[30,-602],[68,-616],[76,-578],[114,-576],[104,-538],[140,-520],[114,-484],[92,-520],[58,-536],[22,-520],[-20,-540],[-62,-522],[-96,-500]],'#38251A',10);
  eyes(E,-37+lk*5,36+lk*5,-482,lk,blink);mouth(M,lk*6,-430,talk)}
 if(kind=='dev'||0){oval(0,-484,100,112,L.skin,10);
  const P=[];for(let i=0;i<=12;i++){const a=3.35+i*(2.73/12)*1.0;P.push([Math.cos(a-.03)*104,-506+Math.sin(a-.03)*92])}
  P.push([-106,-484],[106,-484]);for(const q of P){oval(q[0],q[1],33,33,INK,0,1.5)}
  cx.beginPath();cx.ellipse(0,-556,88,44,0,0,6.3);paint(INK);blob([[-90,-560],[90,-560],[78,-530],[36,-518],[0,-506],[-36,-518],[-78,-530]],INK,0);
  for(const q of P.slice(1,12)){cx.beginPath();cx.arc(q[0]*.84+J(1),-506+(q[1]+506)*.84,14,3.5,6.6);paint(null,4.5,'#555')}
  for(const g of[-36,36]){oval(g+lk*3,-484,25,25,'#fff',8,1);oval(g+lk*12,-482+(E=='flat'?4:0),7.5,8,INK,0,.6);if(E=='flat'||blink){blob([[g-22+lk*3,-490],[g-16+lk*3,-506],[g+16+lk*3,-506],[g+22+lk*3,-490]],'#fff',0,.5);line([[g-21+lk*3,-489],[g+21+lk*3,-490]],INK,7,.6)}}
  if(E=='happy')for(const g of[-36,36]){oval(g,-484,20,20,'#fff',0,.5);line([[g-12,-480],[g-5,-490],[g+5,-490],[g+12,-480]],INK,6,.5)}
  line([[-11+lk*3,-486],[11+lk*3,-486]],INK,7,.6);mouth(M,lk*6,-426,talk)}
 if(kind=='des'){blob([[-112,-480],[-108,-550],[-66,-598],[0,-608],[70,-592],[108,-540],[114,-470],[96,-400],[46,-366],[-6,-360],[-60,-374],[-100,-420]],'#2A1C45',10);
  blob([[-84,-440],[-64,-494],[-22,-522],[34,-536],[74,-506],[88,-450],[64,-402],[14,-380],[-42,-390]],L.skin,8);
  line([[-60,-576],[-14,-570],[30,-552],[66,-526]],C.teal,12);
  for(let i=0;i<5;i++){const a=i*1.257-.6;oval(74+Math.cos(a)*15,-548+Math.sin(a)*15,10,10,C.pink,5,.6)}oval(74,-548,7,7,C.yel,4,.4);
  eyes(E,-32+lk*5,36+lk*5,-470,lk,blink);mouth(M,2+lk*6,-420,talk)}
 if(kind=='boss'){oval(0,-484,124,124,L.body,10);oval(0,-478,88,90,L.skin,9);blob([[-84,-500],[-70,-556],[0,-578],[70,-556],[84,-500],[50,-530],[0,-538],[-50,-530]],INK,4);
  for(const g of[-1,1])blob([[g*6,-500],[g*58,-502],[g*58,-476],[g*44,-462],[g*16,-464],[g*6,-480]],INK,6,1);line([[-50,-492],[-34,-494]],'#fff',5,.5);
  if(E=='sad'){line([[-52,-514],[-22,-526]],INK,8);line([[22,-526],[52,-514]],INK,8)}mouth(M,0,-430,talk)}
 if(kind=='qa'){oval(0,-478,102,108,L.skin,10);oval(0,-656,23,23,'#fff',9);blob([[-106,-520],[-104,-570],[-74,-622],[0,-646],[74,-622],[104,-570],[106,-520]],C.red,10);box(-114,-556,228,48,12,'#B5202A',9);for(let i=-4;i<=4;i++)line([[i*23,-548],[i*23,-516]],INK,4,.8);eyes(E,-36+lk*5,36+lk*5,-470,lk,blink);mouth(M,lk*6,-420,talk)}
 if(kind=='user'||kind=='ba'){oval(4,-612,42,42,'#4A2C1C',9);oval(0,-478,104,108,L.skin,10);blob([[-112,-490],[-106,-550],[-60,-592],[0,-600],[62,-592],[106,-550],[114,-486],[92,-520],[48,-548],[0,-554],[-48,-546],[-92,-516]],'#4A2C1C',9);
  eyes(E,-36+lk*5,36+lk*5,-474,lk,blink);mouth(M,lk*6,-424,talk)}
 if(o.blush||E=='happy')for(const g of[-64,64])if(kind!='boss'&&kind!='dev'){cx.fillStyle='rgba(255,140,160,.65)';cx.beginPath();cx.ellipse(g*(kind=='des'?.85:1)+2,-444,15,9,0,0,6.3);cx.fill()}
 if(o.sweat)blob([[104,-560],[114,-540],[110,-526],[98,-526],[94,-540]],'#7CC8FF',5,.8);
 cx.restore();if(!hl)arm('l',AL,L);if(!hr)arm('r',AR,L);if(o.front)o.front(AL,AR);cx.restore()}
// ---------- props ----------
function laptop(x,y,s=1){at_(x,y,s,()=>{box(-92,-112,184,112,10,'#D6D8E0',9);box(-56,-88,32,22,4,C.green,6);oval(44,-76,10,10,C.pink,6,.8);oval(0,-54,12,12,'#fff',6,.8);text('</>',0,-22,24,'m');box(-98,-6,196,18,6,'#9AA0AE',8)})}
function tablet(x,y,s=1){at_(x,y,s,()=>{box(-88,-128,176,128,14,C.navy,9);box(-68,-110,136,90,4,'#fff',6);oval(-36,-76,17,17,C.pink,6);box(-8,-92,36,32,5,C.teal,6);blob([[46,-92],[62,-66],[34,-66]],C.yel,6);line([[-54,-38],[-24,-44],[6,-36],[52,-42]],C.org,6)})}
function mug(x,y){box(x-22,y-52,44,52,6,'#fff',8);line([[x+22,y-42],[x+40,y-36],[x+38,y-18],[x+22,y-14]],INK,7)}
function plant(x,y){for(const[a,l]of[[-.9,90],[-.4,130],[.1,150],[.55,125],[1,85]]){const ex=x+Math.sin(a)*l,ey=y-60-Math.cos(a)*l;blob([[x,y-50],[x+Math.sin(a-.28)*l*.6,y-60-Math.cos(a-.28)*l*.6],[ex,ey],[x+Math.sin(a+.28)*l*.6,y-60-Math.cos(a+.28)*l*.6]],C.green,7)}blob([[x-42,y-62],[x+42,y-62],[x+40,y-50],[x+30,y],[x-30,y],[x-40,y-50]],'#FF7753',8)}
function office(){box(36,400,250,250,8,'#EBF4FF',10);for(let i=0;i<3;i++)line([[62+i*34,632],[62+i*34,632-[60,84,70][i]]],'#C3D5F2',13);line([[161,400],[161,650]],INK,9);line([[36,525],[286,525]],INK,9);
 oval(955,480,62,62,'#fff',10);line([[955,480],[955,440]],INK,8);line([[955,480],[985,494]],INK,8)}
function table(){box(10,1196,1060,46,14,'#F3E0C6',10);box(56,1242,968,128,8,'#E6CFA9',10);line([[90,1272],[990,1272]],'#CBB088',5)}
function shoes(x,c){for(const g of[-44,44])blob([[x+g-36,1382],[x+g-26,1368],[x+g+26,1368],[x+g+36,1382],[x+g+26,1404],[x+g-26,1404]],c,9)}
function ground(y=1400){line([[-700,y],[0,y],[360,y+3],[720,y-2],[1080,y+2],[1800,y]],'#E2E2E2',6,1)}
function cam(x,y,z,fn,rot=0){cx.save();cx.translate(540,960);cx.scale(z,z);cx.rotate(rot);cx.translate(-x,-y);fn();cx.restore()}
// ---------- chrome ----------
const TAG={pm:['PM',C.red],dev:['DEV',C.gray],des:['DESIGNER',C.org],boss:['BOSS','#F2601B'],user:['USER',C.green],ba:['BA',C.blue],qa:['QA','#C3202F']};
function caption(y=1610){for(const k in TL){const l=TL[k];if(!l.cap||T<l.s-.04||T>l.e+.22)continue;
 const next=Object.values(TL).find(q=>q.cap&&q.s>l.s&&T>=q.s-.04);if(next)continue;
 const sz=52,L=wrap(l.cap,sz,'h',800),w=Math.max(...L.map(s=>tw(s,sz)),260)+86,h=L.length*62+50,p=pop(l.s-.04,.2);
 at_(540,y+h/2,p,()=>{box(-w/2,-h/2,w,h,20,'#fff',8);L.forEach((s,i)=>text(s,0,-h/2+67+i*62,sz));
  const[n,c]=TAG[l.who],q=tw(n,33,'m')+40;box(-w/2+20,-h/2-34,q,50,11,c,7);text(n,-w/2+20+q/2,-h/2+4,33,'m','#fff')})}}
function logo(x,y,s=1){at_(x,y,s,()=>{const a=tw('PM',120,'b'),b=tw('.exe',120,'b');text('PM',-(a+b)/2,0,120,'b',INK,'left');text('.exe',-(a+b)/2+a,0,120,'b',C.red,'left')})}
function banner(s,x,y,sz=42,c=C.yel,f='m',p=1,rot=0){at_(x,y,p,()=>{const w=tw(s,sz,f)+64;box(-w/2,-sz*.95,w,sz*1.85,14,c,8);text(s,0,sz*.33,sz,f)},rot)}
function title(ep,name){const k=1-ease((T-(TL.a2?Math.min(TL.a2.s,TL.drop?TL.drop.s:99):3)+.3)/.3);if(k<=0)return;cx.globalAlpha=k;logo(540,262,pop(.1));banner(`EP ${ep} · ${name}`,540,345,42,C.yel,'m',pop(.35));cx.globalAlpha=1}
function wipe(t0,col=C.yel){const k=(T-t0+.22)/.5;if(k<0||k>1)return;const x=lerp(-1500,1500,k);cx.save();cx.beginPath();cx.moveTo(x-250,0);cx.lineTo(x+1350,0);cx.lineTo(x+1050,H);cx.lineTo(x-550,H);cx.closePath();paint(col,14);cx.restore()}
function heading(s,y,size,col,p=1){at_(540,y,p,()=>{let z=size;while(tw(s,z,'m')>940)z-=2;const w=tw(s,z,'m');text(s,0,0,z,'m',INK,'center',-.02);const k=clamp(p);line([[-w/2,z*.3],[-w/6,z*.38],[w/5,z*.28],[lerp(-w/2,w/2,k),z*.34]],col,11)})}
function steps(names,cols,i,y=345){names.forEach((n,k)=>{const x=150+k*260;if(k<3)line([[x+55,y],[x+205,y]],'#CFCFCF',6);const on=k<=i;oval(x,y,42*(k==i?1.08:1),42*(k==i?1.08:1),on?cols[k]:'#fff',9);if(k<i)line([[x-16,y+1],[x-4,y+14],[x+18,y-13]],'#fff',7);else text(k+1,x,y+17,48,'m',on?'#fff':INK);text(n,x,y+92,36)})}
function end(ep,epname,t,tag,rows,slogan,chars){const t0=TL.end.s;heading(t,262,92,C.red,pop(t0+.1));if(T>t0+.3)text('= '+tag,540,362,48);
 rows.forEach((r,i)=>{const p=pop(t0+.55+i*.5);at_(160,500+i*150,p,()=>{oval(0,0,48,48,r[1],9);text(r[0],0,19,52,'m','#fff')});cx.globalAlpha=clamp((T-t0-.65-i*.5)/.2);text(r[2],245,r[3]?492+i*150:516+i*150,r[3]?50:52,r[3]?'m':'h',INK,'left');if(r[3])text(r[3],245,540+i*150,42,'h','#444','left');cx.globalAlpha=1});
 banner(slogan,540,1120,slogan.length>24?50:58,C.yel,'m',pop(t0+2.75));
 chars.forEach((c,i)=>{const n=chars.length,p=pop(t0+2.9+i*.12);ch(c[0],540+(i-(n-1)/2)*(n>3?235:255),1610,.58*p,c[1])});
 logo(540,1735,.52*pop(t0+3.4));if(T>t0+3.5)text('Episode '+ep+' · '+epname,540,1790,36,'h','#666')}
let TL,DUR;
const TALK=k=>{for(const q in TL){const l=TL[q];if(l.who==k&&T>=l.s&&T<l.e)return l.env[Math.min(l.env.length-1,Math.floor((T-l.s)*24))]||0}return 0};
const S=(k,o=0)=>TL[k].s+o,E_=(k,o=0)=>TL[k].e+o;
function setup(c){c.width=W;c.height=H;cx=c.getContext('2d')}
function frame(t){T=t;SEED=Math.floor(t*10+1e-6)%4+1;K=0;cx.setTransform(1,0,0,1,0,0);cx.globalAlpha=1;cx.fillStyle='#FDFDFD';cx.fillRect(0,0,W,H);SCENE()}

function cupcake(x,y,s,top=C.pink,wrap=true,cream=true){at_(x,y,s,()=>{if(wrap){blob([[-62,0],[62,0],[60,10],[44,84],[38,90],[-38,90],[-44,84],[-60,10]],'#7CC8FF',9);for(const d of[-30,0,30])line([[d*1.2,14],[d*.9,76]],INK,5,.8)}if(cream){blob([[-76,4],[-78,-26],[-52,-46],[-44,-78],[-8,-92],[0,-112],[14,-92],[46,-76],[54,-46],[78,-26],[76,4]],top,9);line([[-48,-30],[0,-22],[46,-34]],INK,5,.8);oval(4,-118,17,17,C.red,8,.8)}})}
function cake(x,y,s,tiers,c=['#FFF1DC','#FFD9E8','#FFF1DC']){at_(x,y,s,()=>{let yy=0;for(let i=0;i<tiers;i++){const w=230-i*64;box(-w/2,yy-78,w,78,10,c[i%3],9);const p=[];for(let k=0;k<=8;k++)p.push([-w/2+6+k*(w-12)/8,yy-66+(k%2?20:0)]);line(p,c==CH?'#4A2413':C.pink,10,1);yy-=78}oval(0,yy-14,17,17,C.red,8,.8);line([[-150,6],[150,6]],INK,12)})}
const CH=['#7A4526','#8F5733','#7A4526'];
function flour(x,y,s){at_(x,y,s,()=>{blob([[-62,0],[-72,-70],[-58,-140],[-66,-160],[66,-160],[58,-140],[72,-70],[62,0]],'#F4E6CC',9);text('FLOUR',0,-62,42,'m')})}
function eggs(x,y,s){at_(x,y,s,()=>{for(const[a,b]of[[-48,-44],[48,-44],[0,-50]])blob([[a-34,b+12],[a-24,b-34],[a,b-56],[a+24,b-34],[a+34,b+12],[a,b+36]],'#FFF8EC',8);box(-100,-44,200,46,12,'#B9BECB',9)})}
const FEATS=['Maps','Polls','VR','Coins','Chat','Memes','Games','3D','Radio','Themes'];
function SCENE(){
 if(T<S('b0')){
  const a2=S('a2',-.05),a3=S('a3',-.25),bt=S('beat'),a5=S('a5',-.1);
  cam(kf([[0,540],[a2,760,.12],[a3,540,.15],[bt,850,.12],[a5,330,.2]]),kf([[0,960],[a2,900,.12],[a3,900,.15],[bt,910,.12],[a5,920,.2]]),kf([[0,1],[a2,1.28,.12],[a3,1.4,.15],[bt,1.75,.12],[a5,1.25,.2]]),()=>{
   deskCast({pm:{l:[[0,'rest'],[.45,'cheer'],[a2,'rest'],[a3,'think'],[bt,'rest']],r:[[0,'rest'],[.45,'cheer'],[a2,'rest'],[a3,'shrug'],[bt,'rest']],eyes:at([[0,'happy'],[a2,'dot'],[a3,'keen'],[S('a4',.6),'sad']]),mouth:at([[0,'grin'],[a2,'smile'],[a3,'wob'],[bt,'grin'],[S('a4',.6),'wob']]),look:at([[0,0],[a2,.8],[a3,0],[bt,.8],[a5,-.7]]),jump:T<a2?Math.abs(Math.sin(T*6))*16*(T>.45):0,sweat:T>S('a4',.6)},dev:{look:-.7},des:{look:.6,eyes:at([[0,'dot'],[a5,'happy']]),r:[[0,'rest'],[a5,'up']]}});
   if(T<a2)at_(890,515,pop(S('a1',1.1))*.88,()=>{burst(0,0,150,C.pink);text('40',0,10,92,'m','#fff');text('features',0,58,40,'m','#fff')});
   if(T>a5+.5)at_(560,500,pop(a5+.5),()=>{oval(-112,112,20,20,'#fff',8);oval(0,0,140,112,'#fff',10);cupcake(0,14,.72)})});
  title('06','THE MVP');
 }else if(T<S('s0')){
  const two=T>=S('b9');ground(1500);
  const heads=two?['THE MVP WAY',C.green]:['THE LONG WAY',C.red];heading(heads[0],300,92,heads[1],pop(S(two?'b9':'b0',.1)));
  const it=two?[['Week 1',S('b3',.85)],['Week 4',S('b5',.15)],['Month 3',S('b5',.9)]]:[['Month 1',S('b1',.15)],['Month 6',S('b1',.85)],['Month 12',S('b1',1.55)]];
  it.forEach((q,i)=>{const x=200+i*340,p=pop(q[1]);if(!two)[()=>flour(x,720,p),()=>eggs(x,720,p),()=>cake(x,720,p*.98,3)][i]();else[()=>cupcake(x,632,p),()=>cupcake(x,632,p,'#7A4526'),()=>cake(x,720,p,2,CH)][i]();
   at_(x,820,p,()=>text(q[0],0,0,46,'m'));if(i<2&&T>it[i+1][1])arrow(x+128,665,x+(i==1?182:205),665,INK,9);
   if(T>q[1]+.15){const ok=two;at_(x,895,pop(q[1]+.15),()=>{oval(0,0,42,42,ok?C.yel:'#F3A59B',8);for(const g of[-14,14])oval(g,-8,4.5,5,INK,0,.3);line(ok?[[-18,8],[-7,18],[7,18],[18,8]]:[[-16,20],[-6,11],[6,11],[16,20]],INK,6,.5)})}});
  if(!two){ch('des',290,1500,.84,{look:.6,r:[[0,'rest'],[S('b1'),'up'],[S('b2'),'rest']],eyes:at([[0,'dot'],[S('b2'),'sad']])});
   ch('user',780,1500,.84,{look:-.3,eyes:at([[0,'dot'],[S('b1',1),'flat'],[S('b2'),'sad']]),mouth:'frown',l:[[0,'rest'],[S('b2'),'chest']],r:[[0,'rest'],[S('b2'),'chest']],squash:kf([[0,0],[S('b2'),.05]])})}
  else{ch('des',190,1500,.8,{look:.6,eyes:'happy',r:[[0,'rest'],[S('b3'),'up'],[S('b4'),'rest']]});
   ch('user',540,1500,.84,{eyes:at([[0,'dot'],[S('b3',.9),'happy']]),mouth:'grin',l:[[0,'rest'],[S('b4'),'cheer'],[S('b5'),'hold']],r:[[0,'rest'],[S('b4'),'cheer'],[S('b5'),'hold']],jump:T>S('b4')&&T<S('b5')?Math.abs(Math.sin(T*8))*18:0,prop:()=>{if(T>S('b5'))cupcake(0,-270,.62,'#7A4526')}});
   ch('dev',890,1500,.8,{look:-.6,eyes:'flat',mouth:'smile',l:[[0,'rest'],[S('b5'),'up']]})}
 }else if(T<S('d0')){
  const ks=['m','v','p'],i=at(ks.map((k,n)=>[n?S(k,-.3):0,n])),t=S(ks[i]),t0=i?S(ks[i],-.3):0,N=['MINIMUM','VIABLE','PRODUCT'],L='MVP',CO=[C.red,C.org,C.teal];const sx=i?lerp(1100,0,back((T-t0)/.35)):0;
  text(`WHAT IS AN MVP?  ${i+1}/3`,540,300,58,'m',INK,'center',-.01);
  if(i&&sx>20){card(L[i-1],N[i-1],CO[i-1],sx-1100);cx.restore()}card(L[i],N[i],CO[i],sx);
  if(i==0){const k=ease((T-t-1.15)/.35);for(let n=0;n<40;n++){const x=148+(n%8)*112,y=605+Math.floor(n/8)*128;if(n==19)continue;const s=(1-k)*1;at_(x,y+k*60,s,()=>{box(-48,-44,96,88,8,NC[(n*3)%5],6,1);text(FEATS[n%10],0,11,30)},((n*37)%7-3)*.02)}
   const x=lerp(484,540,k),y=lerp(861,860,k);at_(x,y,lerp(.3,1,back((T-t-1.15)/.4)),()=>{box(-175,-145,350,290,20,C.yel,11);at_(0,-62,1.15,()=>{box(-44,-10,88,54,8,C.red,7);box(-58,-26,116,26,10,'#fff',7)});text('ORDER',0,62,60,'m');text('FOOD',0,118,60,'m')});if(k>=1){spark(300,690,36*pop(t+1.55));spark(790,1040,42*pop(t+1.65))}}
  if(i==1){line([[540,560],[540,1200]],'#D5D5D5',7);const a=pop(t+.5),b=pop(t+1.3);cupcake(310,800,a*1.35,C.pink,true,false);at_(310,1050,a,()=>{text('just a wrapper',0,0,46);line([[-38,42],[38,112]],C.red,16);line([[38,42],[-38,112]],C.red,16)});cupcake(770,800,b*1.35);at_(770,1050,b,()=>{text('a tiny real cake',0,0,46);line([[-42,76],[-12,110],[46,40]],C.green,17)})}
  if(i==2){const P=[[540,690,'BUILD',C.red],[790,1030,'LEARN',C.blue],[290,1030,'MEASURE',C.org]],o=[0,2,1];const A=[[630,780,722,905],[640,1050,440,1050],[352,905,446,785]];
   [[0,.45],[1,1.65],[2,1.05]].forEach(([k,d])=>{const q=P[k];at_(q[0],q[1],pop(t+d)*(1+.04*Math.sin(T*6+k*2)),()=>{oval(0,0,112,112,q[3],11);text(q[2],0,16,k==2?39:52,'m','#fff')})});
   if(T>t+1.05)arrow(446,785,362,908);if(T>t+1.65)arrow(418,1050,664,1050);if(T>t+1.95)arrow(718,908,634,785)}
  cx.restore();banner(['Cut it down to one real need','Small, but it does the job','Then go round again!'][i],540,1385,50,C.yel,'h',pop(t+(i==2?2.0:.6)));
 }else if(T<S('end')){
  const d2=S('d2',-.5),c=S('beat2'),e=E_('d3',-.1);
  cam(kf([[0,600],[d2,540,.2],[c,875,.14]]),kf([[0,960],[d2,960,.2],[c,1100,.14]]),kf([[0,1.08],[d2,1,.2],[c,1.7,.14]]),()=>{ground(1470);back0();
   at_(715,590,1,()=>phoneApp(0,0,pop(S('d0',.15))*1.05,.03));
   const bx=kf([[0,-260],[d2,200,.55]]);ch('boss',bx,1470,1.1,{walk:T>d2&&T<d2+.55,mouth:'grin',r:[[0,'rest'],[S('d2'),'up'],[S('d2',1.1),'rest']],l:[[0,'rest'],[S('d2',1.1),'think']],front:()=>{if(T>S('d2',1.25)){line([[-44,-392],[-60,-326]],INK,20);oval(-38,-408,24,26,'#9AA0AE',8);hand(-54,-354,LOOK.boss.skin)}}});
   if(T>S('d2',1.2)&&T<c)for(let i=0;i<3;i++)text('♪',[70,330,130][i],[700,650,600][i]-((T*60+i*20)%40),70,'h',[C.pink,C.purp,C.teal][i]);
   ch('pm',540,1470,1.06,{look:at([[0,0],[d2,-.7],[c,.7]]),eyes:at([[0,'happy'],[S('d2',1.2),'wide']]),mouth:at([[0,'grin'],[S('d2',1.2),'wob']]),r:[[0,'rest'],[S('d1',.3),'up'],[d2,'rest']],sweat:T>S('d2',1.4)});
   ch('dev',885,1470,1.02,{look:-.7,eyes:'flat',mouth:at([[0,'smile'],[S('d2',1.2),'flat']]),l:[[0,'rest'],[S('d3'),'up']]})});
 }else end('06','The MVP','THE MVP','the smallest thing you can learn from',[['M',C.red,'Minimum','Cut it down to one real need'],['V',C.org,'Viable','It still has to work'],['P',C.teal,'Product','Put it in front of real people'],['+',C.blue,'Then repeat','Build, measure, learn']],'CUPCAKE FIRST, CAKE LATER!',[['des',{eyes:'happy',r:[[0,'up']]}],['pm',{eyes:'happy',l:[[0,'chest']]}],['user',{eyes:'happy',...HOLD,prop:()=>cupcake(0,-270,.62)}],['dev',{eyes:'flat',mouth:'smile',l:[[0,'up']]}]]);
 if(T<S('end'))caption(1640);
 for(const[w,c]of[['b0',C.pink],['b9',C.green],['s0',C.yel],['d0',C.teal],['end',C.yel]])wipe(S(w),c);
}

function SCENE(){
 if(T<S('flash')){ // office opener
  const z=kf([[0,1],[S('a2',-.05),1.28,.12]]),x=kf([[0,540],[S('a2',-.05),760,.12]]),y=kf([[0,960],[S('a2',-.05),900,.12]]);
  cam(x,y,z,()=>{deskCast({pm:{l:[[0,'rest'],[.45,'cheer'],[S('a2'),'rest']],r:[[0,'rest'],[.45,'cheer'],[S('a2'),'rest']],eyes:at([[0,'happy'],[S('a2'),'dot']]),mouth:'grin',jump:T<S('a2')?Math.abs(Math.sin(T*6))*16*(T>.45):0},des:{look:.8},dev:{look:-.8}});
   const p=pop(S('a1',1.6));if(T<S('a2')&&p)at_(890,515,p*.88,()=>{burst(0,0,150,C.pink);text('LOVE',0,0,62,'m','#fff','center',-.08);text('IT!!',0,58,56,'m','#fff','center',-.08)})});
  title('04','THE INTERVIEW');
 }else if(T<S('c0')){ // flashback
  const a=S('flash');const z=kf([[0,1],[S('b3',-.05),1.12,.15],[S('b4',-.3),1.1,.2]]),x=kf([[0,540],[S('b3',-.05),560,.15],[S('b4',-.3),558,.2]]);
  const push=kf([[0,265],[S('b3'),345,.25],[S('b4',-.3),270,.3]]);
  cam(x,1000,z,()=>{ground();
   ch('user',845,1400,1.22,{look:-.8,eyes:at([[0,'dot'],[S('b2'),'sad'],[S('b3'),'wide'],[S('b4',-.3),'flat']]),mouth:at([[0,'flat'],[S('b2'),'wob'],[S('b3'),'o'],[S('b4',-.3),'frown']]),lean:kf([[0,0],[S('b3'),.09],[S('b4',-.3),0]]),sweat:T>S('b3'),l:[[0,'rest'],[S('b2'),'shrug'],[S('b3'),'rest']],r:[[0,'rest'],[S('b2'),'shrug'],[S('b3'),'rest'],[S('b4'),'down']]});
   ch('pm',push,1400,1.28,{look:.9,eyes:at([[0,'keen'],[S('b3'),'wide'],[S('b4',.2),'happy']]),mouth:'grin',lean:kf([[0,0],[S('b3'),.07],[S('b4'),0]]),r:[[0,'rest'],[a+.3,'point']],l:[[0,'rest'],[S('b3'),'cheer'],[S('b4'),'rest']],front:(l,r)=>phoneApp(r[1][0]+6,r[1][1]-85,.62,.08)})});
  cx.globalAlpha=.0;cx.globalAlpha=1;
  banner('EARLIER THAT DAY...',540,300,46,'#fff','m',pop(a+.25),-.02);
  if(T>S('b2')&&T<S('b3')){text('?',985,530,90,'m',C.blue,'center',.2);text('?',735,500,70,'m',C.blue,'center',-.2)}
 }else if(T<S('s0')){ // verdict
  const close=S('beat'),b=S('c3',-.1);
  const z=kf([[0,1],[close,1.75,.12],[b,1.25,.2]]),x=kf([[0,540],[close,850,.12],[b,330,.2]]),y=kf([[0,960],[close,910,.12],[b,920,.2]]);
  cam(x,y,z,()=>{deskCast({pm:{l:[[0,'chest']],r:[[0,'rest'],[S('c1'),'point'],[close,'rest']],eyes:at([[0,'happy'],[close,'dot'],[S('c2',1),'sad']]),mouth:at([[0,'grin'],[close,'flat'],[S('c2',1),'wob']]),sweat:T>S('c2',1),look:at([[0,0],[close,.8]])},dev:{look:-.7,eyes:'flat'},des:{look:.6,eyes:at([[0,'dot'],[b,'happy']]),r:[[0,'rest'],[b,'up']]}});
   if(T<close){const p=pop(S('c0',.1));at_(760,395,p*.9,()=>{box(-165,-190,330,300,16,'#fff',10);text('SURVEY',0,-130,46,'m');oval(0,-15,84,84,C.green,9);text('100%',0,2,56,'m','#fff');text('(of 1 person)',0,98,34,'h','#555')},.04)}});
 }else if(T<S('d0')){ // lesson
  const i=at([[0,0],[S('s2',-.35),1],[S('s3',-.35),2],[S('s4',-.35),3]]),t0=S('s'+(i+1),-.35),t=S('s'+(i+1)),cols=[C.red,C.org,C.teal,C.blue];
  text('FIX THE INTERVIEW',540,225,70,'m',INK,'center',-.02);steps(['Past','Open','Why?','Listen'],cols,i);
  heading(['1. PAST, NOT FUTURE','2. KEEP IT OPEN','3. KEEP ASKING WHY','4. LISTEN MORE'][i],560,70,cols[i],pop(t0));
  if(i==0){qa('x','"Would you use this?"',740,pop(t+.25));qa('v','"When did you last order?"',930,pop(t+1.35))}
  if(i==1){qa('x','"Do you like it?"',740,pop(t+.25));qa('v','"How did that go?"',930,pop(t+1.55))}
  if(i==2){const r=[['"Ordering is slow."','#fff',.0],['"I retype my address."','#DDF5F2',.75],['"It never saves!"',C.yel,1.5]];r.forEach((q,k)=>{const p=pop(t+q[2]);if(k&&p)at_(540,602+k*160,p,()=>{line([[0,-34],[0,22]],C.teal,9);line([[-16,6],[0,24],[16,6]],C.teal,9);text('why?',74,8,42,'m',C.teal)});at_(540,680+k*160,p,()=>{const w=520+k*70;box(-w/2,-52,w,104,22,q[1],9);text(q[0],0,17,54)})});if(T>t+1.9){spark(905,960,34*pop(t+1.9));spark(160,1040,26*pop(t+2))}}
  if(i==3){const k=ease((T-t-.7)/.8);[['YOU',.5,.2,C.red,720],['USER',.5,.8,C.blue,900]].forEach(q=>{const v=lerp(q[1],q[2],k);text(q[0],250,q[4]+20,56,'m',INK,'right');box(285,q[4]-45,600,90,20,'#F0F0F2',8);box(285,q[4]-45,600*v,90,20,q[3],8);text(Math.round(v*100)+'%',985,q[4]+18,50,'m')});text('talking time',585,1010,42,'h','#555')}
  const dv=i%2==1;cam(540,960,1,()=>{ch(dv?'dev':'des',kf([[0,dv?1350:-270],[t0,dv?800:280,.35]],.35),1530,.72,dv?{l:[[0,'rest'],[t,'up']],eyes:i==3?'flat':'dot',mouth:'smile',look:-.6}:{r:[[0,'rest'],[t,'up']],look:.6,eyes:T>E_('s'+(i+1))?'happy':'dot'});
   const pmx=dv?270:800;ch('pm',pmx,1530,.72,{look:dv?.4:-.4,eyes:at([[0,'dot'],[t+1.2,'keen']]),mouth:'flat',l:[[0,'hold']],r:[[0,'hold']],prop:()=>{box(-52,-262,104,120,8,'#fff',8);for(let q=0;q<3;q++)line([[-34,-234+q*28],[lerp(-34,34,ease((T-t-.3-q*.5)/.5))+.1,-234+q*28]],C.blue,5)}})});
 }else if(T<S('e1',-.2)){ // better interview
  const z=kf([[0,1.02],[S('d2',-.1),1.12,.3],[S('idea'),1.04,.3]]),x=kf([[0,540],[S('d2',-.1),575,.3],[S('idea'),540,.3]]);
  cam(x,1000,z,()=>{ground();const id=S('idea');
   ch('user',790,1400,1.22,{look:-.6,eyes:at([[0,'dot'],[S('d2'),'keen'],[S('d2',1.2),'angry'],[id+.3,'dot']]),mouth:at([[0,'smile'],[S('d2'),'frown'],[id+.3,'smile']]),l:[[0,'rest'],[S('d2'),'chest'],[S('d2',1.1),'up'],[id+.2,'rest']],r:[[0,'rest'],[S('d2'),'shrug'],[S('d2',1.1),'cheer'],[id+.2,'rest']]});
   ch('pm',290,1400,1.28,{look:.7,eyes:at([[0,'dot'],[S('d2',.6),'wide'],[id+.1,'happy']]),mouth:at([[0,'smile'],[S('d2',.6),'o'],[id+.1,'grin']]),l:[[0,'hold'],[id+.1,'cheer']],r:[[0,'hold'],[id+.1,'rest']],prop:(l)=>{if(T<id+.1){box(-50,-260,100,118,8,'#fff',8);for(let q=0;q<3;q++)if(T>S('d2',.5+q*.5))line([[-32,-232+q*28],[32,-232+q*28]],C.blue,5)}}});
   bulb(290,490,pop(id+.05)*.95);
   if(T<id+.1)[0,.45,.9].forEach((d,k)=>at_(660+k*130,520-(k%2)*36,pop(S('d2',.5+d*.9)),()=>{blob([[0,58],[-40,6],[-38,-34],[0,-58],[38,-34],[40,6]],C.red,9);oval(0,-16,15,15,'#fff',6);line([[-46,-60],[46,40]],INK,9)}))});
  banner('TAKE TWO',540,290,50,C.teal,'m',pop(S('d0',.3))*(1-ease((T-S('d2',-.2))/.2)),-.03);
 }else if(T<S('end')){ // punchline
  const c=S('e2',-.05);const z=kf([[0,1],[c,1.6,.14]]),x=kf([[0,540],[c,830,.14]]),y=kf([[0,960],[c,915,.14]]);
  cam(x,y,z,()=>{deskCast({pm:{l:[[0,'rest'],[S('e1',-.1),'cheer']],r:[[0,'rest'],[S('e1',-.1),'cheer'],[c,'rest']],eyes:'happy',mouth:'grin',jump:T<c?Math.abs(Math.sin(T*7))*18:0},dev:{look:-.5,eyes:at([[0,'flat'],[E_('e2',-.2),'happy']]),mouth:'smile'},des:{eyes:'happy',look:.5,r:[[0,'rest'],[S('e1',.3),'up']]}})});
  if(T>E_('e2',.1)&&T<S('end'))for(let i=0;i<5;i++)spark([240,820,160,930,520][i],[420,360,640,620,300][i],[30,40,24,28,34][i]*pop(E_('e2',.1+i*.08)));
 }else end('04','The Interview','USER INTERVIEWS','learn the truth, not compliments',[['1',C.red,'Ask about the past, not the future'],['2',C.org,'Use open questions, not yes / no'],['3',C.teal,'Keep asking "why?"'],['4',C.blue,'Listen 80%, talk 20%']],'FACTS OVER FLATTERY!',[['des',{eyes:'happy',r:[[0,'up']]}],['pm',{eyes:'happy',l:[[0,'chest']],r:[[0,'rest']]}],['user',{eyes:'happy'}],['dev',{eyes:'flat',mouth:'smile',l:[[0,'up']]}]]);
 if(T<S('end'))caption();
 for(const w of['flash','c0','s0','d0','end'])wipe(S(w),{flash:C.pink,c0:C.pink,s0:C.yel,d0:C.teal,end:C.yel}[w]);wipe(S('e1',-.2),C.teal);
}

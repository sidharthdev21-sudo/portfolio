const fmt=n=>Math.round(n).toLocaleString('en-US');
function board(y,h){box(70,y,940,h,16,'#fff',11)}
function SCENE(){
 if(T<S('f0')){
  const a3=S('a3',-.05),a4=S('a4',-.05),bt=S('beat'),c=S('c1',-.1);
  cam(kf([[0,540],[a3,760,.15],[a4,500,.15],[bt,850,.12],[c,540,.2]]),kf([[0,960],[a3,1060,.15],[a4,1040,.15],[bt,1100,.12],[c,960,.2]]),kf([[0,1],[a3,1.28,.15],[a4,1.22,.15],[bt,1.7,.12],[c,1,.2]]),()=>{ground(1470);board(430,330);
   text(fmt(1e6*ease((T-S('a1',.2))/1.1)),540,610,T>S('a1',1.3)?150*(1+.02*Math.sin(T*8)):140,'m',C.red);text('DOWNLOADS',540,705,62,'m');
   if(T<bt)rain(26,S('a1',1.1),40,1040,380,1450);
   if(T<c)ch('boss',212,1470,1.08,{mouth:'grin',l:[[0,'rest'],[S('a2'),'cheer'],[a3,'rest']],r:[[0,'rest'],[S('a2'),'cheer'],[a3,'chest']],jump:T>S('a2')&&T<a3?Math.abs(Math.sin(T*8))*26:0});
   else ch('des',200,1470,1.02,{look:.6,eyes:'happy',r:[[0,'rest'],[c,'up']]});
   ch('pm',540,1470,1.06,{look:at([[0,0],[a3,.8],[a4,0],[bt,.8],[c,-.7]]),eyes:at([[0,'happy'],[a3,'dot'],[a4,'happy'],[S('a5',.8),'sad'],[c,'dot']]),mouth:at([[0,'grin'],[a3,'smile'],[a4,'grin'],[S('a5',.8),'wob'],[c,'flat']]),l:[[0,'rest'],[S('a1'),'cheer'],[a3,'rest'],[a4,'cheer'],[bt,'rest']],r:[[0,'rest'],[S('a1'),'cheer'],[a3,'rest'],[a4,'cheer'],[bt,'rest']]});
   ch('dev',890,1470,1.02,{look:-.7,eyes:'flat',mouth:'flat',l:[[0,'rest'],[a3,'shrug'],[a4,'rest']],r:[[0,'rest'],[a3,'shrug'],[a4,'rest']]})});
  title('07','ONE MILLION');
 }else if(T<S('g0')){
  heading('FOLLOW THE USERS',300,84,C.teal,pop(S('f0',.1)));
  const f6=S('f6');if(T>S('f2'))text('(bars not to scale. it was worse.)',540,374,34,'h','#777');const R=[[860,C.red,'1,000,000','downloaded'],[560,C.org,'90,000','signed up'],[300,C.teal,'4,000','ordered food'],[74,C.blue,'12','came back']];
  R.forEach((r,i)=>{const t=S('f'+(i+1)),p=clamp((T-t)/.3);if(T<t)return;const y=400+i*172,w=lerp(i?R[i-1][0]:60,r[0],back(p));box(540-w/2,y,w,74,16,r[1],10);at_(540,y+133,pop(t+.1),()=>{const a=tw(r[2],54,'m'),b=tw(' '+r[3],50,'h');text(r[2],-(a+b)/2,0,54,'m',INK,'left');text(' '+r[3],-(a+b)/2+a,0,50,'h',INK,'left')})});
  ch('des',185,1535,.7,{look:.7,eyes:at([[0,'dot'],[S('f5'),'sad'],[f6,'flat']]),r:[[0,'rest'],[S('f1'),'up'],[S('f2'),'rest'],[S('f3'),'up'],[S('f4'),'rest']]});
  ch('dev',895,1535,.7,{look:-.7,eyes:'flat',mouth:'flat',l:[[0,'rest'],[S('f2'),'up'],[S('f3'),'rest'],[S('f4'),'up'],[S('f5'),'rest']]});
  ch('pm',540,1535,.52,{eyes:at([[0,'happy'],[S('f2'),'dot'],[S('f3'),'sad'],[S('f5'),'wide'],[f6,'sad']]),mouth:at([[0,'grin'],[S('f2'),'smile'],[S('f3'),'wob'],[S('f5'),'o'],[f6,'frown']]),l:[[0,'rest'],[S('f5'),'cheer'],[f6,'rest']],r:[[0,'rest'],[S('f5'),'cheer'],[f6,'rest']],squash:kf([[0,0],[f6+.1,.09]]),sweat:T>S('f3')});
  at_(880,945,pop(f6),()=>{burst(0,0,108,C.yel);text('12',0,38,110,'m',C.red)},.06);
 }else if(T<S('g3',-.3)){
  heading('WHICH NUMBERS MATTER?',300,80,C.org,pop(S('g0',.1)));
  const col=(x,t,name,c,rows,ok)=>{const p=pop(t);at_(x,430,p,()=>{box(-235,0,470,610,20,'#fff',11);box(-235,0,470,120,20,c,11);text(name,0,82,60,'m','#fff');rows.forEach((r,i)=>at_(0,215+i*140,pop(t+.4+i*.42),()=>{oval(-172,-14,36,36,ok?C.green:'#F7B5AE',8);if(ok)line([[-188,-14],[-176,0],[-154,-28]],'#fff',8);else line([[-186,-14],[-158,-14]],INK,8);r.forEach((s,k)=>text(s,-118,(r.length>1?-20:4)+k*46,46,'h',INK,'left'))}))})};
  col(285,S('g1'),'VANITY',C.pink,[['Downloads'],['Page views'],['Likes']],false);col(795,S('g2'),'USEFUL',C.green,[['Orders per','week'],['Customers who','come back'],['Orders that','arrive on time']],true);
  ch('des',230,1535,.7,{look:at([[0,.5],[S('g2'),.8]]),r:[[0,'rest'],[S('g1'),'up'],[S('g2'),'rest']]});ch('dev',850,1535,.7,{look:-.5,eyes:'flat',mouth:'smile',l:[[0,'rest'],[S('g2'),'up']]});
  ch('pm',540,1535,.66,{look:at([[0,-.8],[S('g2'),.8]]),eyes:at([[0,'dot'],[S('g1',1.5),'sad'],[S('g2',.8),'keen']]),mouth:at([[0,'flat'],[S('g2',.8),'smile']])});
 }else if(T<S('h0')){
  const t=S('g3',-.3);heading('NORTH STAR METRIC',300,84,C.yel,pop(t));at_(540,690,pop(t+.6,.4),()=>{for(let i=0;i<10;i++){const a=i*.628+T*.3;line([[Math.cos(a)*285,Math.sin(a)*285],[Math.cos(a)*325,Math.sin(a)*325]],'#F5B400',10)}star(0,10,262);text('REPEAT',0,18,52,'m');text('ORDERS',0,72,52,'m')});
  ch('des',230,1535,.72,{look:.6,eyes:'happy',r:[[0,'rest'],[t+.5,'up']]});ch('pm',540,1535,.72,{eyes:at([[0,'dot'],[t+.8,'happy']]),mouth:'grin',l:[[0,'rest'],[t+.9,'cheer']],r:[[0,'rest'],[t+.9,'cheer']]});ch('dev',850,1535,.72,{look:-.5,eyes:at([[0,'flat'],[t+1.2,'happy']]),mouth:'smile'});
  banner('One number that shows real value',540,1600,50,C.yel,'h',pop(E_('g3',.25)));
 }else if(T<S('end')){
  const h2=S('h2',-.1),h3=S('h3',-.1);
  cam(kf([[0,540],[h2,330,.18],[h3,540,.25]]),kf([[0,960],[h2,1060,.18],[h3,960,.25]]),kf([[0,1],[h2,1.35,.18],[h3,1,.25]]),()=>{ground(1470);board(400,390);text('GOAL: COME BACK!',540,486,62,'m',C.green);
   for(let k=0;k<12;k++){const up=T>h3+.5?Math.abs(Math.sin(T*7+k))*10:0;headlet(175+(k%6)*146,565+Math.floor(k/6)*122-up,pop(S('h1',.5+k*.06),.2)*.78,['#DFA681','#996342','#C6895F'][k%3],[C.sky,C.green,C.org,C.purp,C.pink][(k*3)%5])}
   ch('boss',212,1470,1.08,{eyes:at([[0,'dot'],[h2,'sad'],[h3+.8,'dot']]),mouth:at([[0,'grin'],[h2,'frown'],[h3+.9,'grin']]),l:[[0,'rest'],[h2,'shrug'],[h3,'rest'],[h3+1,'cheer']],r:[[0,'rest'],[h2,'shrug'],[h3,'rest'],[h3+1,'cheer']],squash:kf([[0,0],[E_('h2',-.1),.07],[h3+.8,0]])});
   ch('pm',540,1470,1.06,{look:at([[0,0],[h2,-.8],[h3,.7]]),eyes:at([[0,'keen'],[h2,'dot'],[h3+.9,'happy']]),mouth:at([[0,'grin'],[h2,'flat'],[h3+.9,'grin']]),r:[[0,'rest'],[S('h1',.4),'up'],[h2,'rest']]});
   ch('dev',885,1470,1.02,{look:-.7,eyes:at([[0,'flat'],[E_('h3',-.3),'happy']]),mouth:'smile',l:[[0,'rest'],[h3,'up']]});if(T>h3+.9)rain(18,h3+.9,40,1040,380,1450)});
 }else end('07','One Million','VANITY METRICS','numbers that flatter, not help',[['1',C.red,'Downloads are not customers'],['2',C.org,'Follow users step by step'],['3',C.teal,'Watch who comes back'],['4',C.blue,'Pick one North Star metric']],'COUNT WHAT COUNTS!',[['des',{eyes:'happy',r:[[0,'up']]}],['pm',{eyes:'happy',l:[[0,'chest']]}],['boss',{mouth:'grin',r:[[0,'up']]}],['dev',{eyes:'flat',mouth:'smile',l:[[0,'up']]}]]);
 if(T<S('end')&&!(T>=S('g3',-.3)&&T>E_('g3',.2)&&T<S('h0')))caption(1640);
 for(const[w,c]of[['f0',C.teal],['g0',C.pink],['h0',C.yel],['end',C.yel]])wipe(S(w),c);
}

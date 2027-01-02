function SCENE(){
 if(T<S('s0')){
  const d=S('drop'),bt=S('beat'),b1=S('b1',-.1);
  const z=kf([[0,1],[S('a3',-.05),1.25,.15],[S('a4',-.05),1.0,.15],[bt,1.7,.12],[b1,1,.2],[S('b2',-.05),1.35,.14],[S('b3',-.1),1.35,.14]]);
  const x=kf([[0,540],[S('a3',-.05),760,.15],[S('a4',-.05),540,.15],[bt,850,.12],[b1,540,.2],[S('b2',-.05),560,.14],[S('b3',-.1),350,.14]]);
  const y=kf([[0,960],[S('a3',-.05),1060,.15],[S('a4',-.05),960,.15],[bt,1100,.12],[b1,960,.2],[S('b2',-.05),1080,.14]]);
  cam(x,y,z,()=>{ground(1470);
   if(T<d){cx.save();cx.translate(0,140);office();cx.restore()}else wall(24,d,S('a2',.45));
   const bx=kf([[0,-250],[.35,300,.9],[d+.7,300],[S('a2',-.1),232,.3]]),gone=T>bt?1:0;
   const q=T<S('a2',-.1);
   if(!gone)ch('boss',T<1.25?bx:lerp(300,150,ease((T-d-.6)/.4)),1470,T<d+.6?1.25:lerp(1.25,1.02,ease((T-d-.6)/.4)),{walk:T<1.2,mouth:'grin',r:[[0,'rest'],[S('a1',.3),'up'],[d,'cheer'],[d+.7,'point'],[S('a4'),'up']],l:[[0,'rest'],[S('a1',.6),'chest'],[d,'cheer'],[d+.7,'chest'],[S('a4'),'chest']],prop:T<d?(l)=>0:null});
   else ch('des',150,1470,1.02,{look:.7,eyes:at([[0,'dot'],[S('b3'),'flat'],[S('b3',.6),'happy']]),r:[[0,'rest'],[S('b1'),'up'],[S('b2'),'rest'],[S('b3'),'shrug']],l:[[0,'rest'],[S('b3'),'shrug'],[S('b3',.7),'rest']]});
   ch('pm',lerp(760,520,ease((T-d+.1)/.4)),1470,1.06,{look:at([[0,-.8],[d,0],[S('a3'),.8],[bt,.8],[b1,-.7]]),eyes:at([[0,'dot'],[d,'wide'],[S('a2'),'happy'],[S('a4'),'dot'],[S('a5',1.2),'sad'],[S('b1'),'dot'],[S('b3'),'dot']]),mouth:at([[0,'smile'],[d,'o'],[S('a2'),'grin'],[S('a4'),'smile'],[S('a5',1.2),'wob'],[S('b1'),'flat'],[S('b3',.3),'o']]),r:[[0,'rest'],[S('a2'),'cheer'],[S('a3'),'rest'],[S('b2'),'shrug'],[S('b3'),'rest']],l:[[0,'rest'],[S('a2'),'cheer'],[S('a3'),'rest'],[S('b2'),'chest']]});
   if(T>d-.1)ch('dev',lerp(1300,890,ease((T-d+.1)/.4)),1470,1.02,{look:-.7,eyes:'flat',mouth:'flat',r:[[0,'rest']],l:[[0,'rest'],[S('a3'),'shrug'],[S('a4'),'rest']]});
   if(T>S('b2',.1)&&T<S('b3',.1))at_(800,700,pop(S('b2',.1)),()=>{oval(-150,150,16,16,'#fff',7);oval(-110,112,24,24,'#fff',8);oval(0,0,150,122,'#fff',10);blob([[-96,0],[96,0],[72,62],[30,82],[-30,82],[-72,62]],C.sky,9);blob([[-84,-2],[-58,-44],[-8,-64],[48,-48],[84,-2]],'#fff',9);for(let i=0;i<7;i++)line([[-48+i*16,-18-(i%3)*9],[-42+i*16,-22-(i%3)*9]],'#BBB',4)});
  });
  title('05','EVERYTHING IS P1');
 }else if(T<S('f',-.3)){
  const ks=['r','i','c','e'],i=at(ks.map((k,n)=>[n?S(k,-.3):0,n])),t=S(ks[i]),t0=i?S(ks[i],-.3):0;const sx=i?lerp(1100,0,back((T-t0)/.35)):0;
  text(`RICE SCORE  ${i+1}/4`,540,300,58,'m',INK,'center',-.01);
  if(i&&sx>20){card('RICE'[i-1],['REACH','IMPACT','CONFIDENCE','EFFORT'][i-1],RCOL[i-1],sx-1100);cx.restore()}
  card('RICE'[i],['REACH','IMPACT','CONFIDENCE','EFFORT'][i],RCOL[i],sx);
  if(i==0){const n=clamp((T-t-.35)/1.5)*20;for(let k=0;k<20;k++)if(k<n)headlet(205+(k%5)*168,625+Math.floor(k/5)*152,pop(t+.35+k*.075,.2),['#DFA681','#996342','#C6895F'][k%3],[C.sky,C.green,C.org,C.purp,C.pink][(k*3)%5])}
  if(i==1){const k=back((T-t-.5)/.9)*1;[['TINY',150],['OK',190],['BIG',240],['HUGE!',310]].forEach((b,n)=>{const h=(n+1)*130,f=clamp(k*4-n);box(170+n*192,1175-h,160,h,12,'#F1F1F3',9);if(f>.02)box(170+n*192,1175-h*f,160,h*f,12,['#FFE0B0','#FFC670','#FFAE3D',C.org][n],9);text(b[0],250+n*192,1175-h-22,42,'m')});spark(880,560,36*pop(t+1.4));}
  if(i==2){const a=kf([[0,-2.75],[t+1.0,-.55,.6],[E_('c',-.55),-2.5,.5]],.5,back)+Math.sin(T*8)*.02;[[C.red,Math.PI,Math.PI*1.333],[C.yel,Math.PI*1.333,Math.PI*1.667],[C.green,Math.PI*1.667,Math.PI*2]].forEach(q=>{cx.beginPath();cx.arc(540,1040,300,q[1],q[2]);cx.arc(540,1040,175,q[2],q[1],true);cx.closePath();paint(q[0],10)});line([[540,1040],[540+Math.cos(a)*250,1040+Math.sin(a)*250]],INK,17);oval(540,1040,32,32,INK,0);text('VIBES',300,1130,60,'m',C.red);text('PROOF',785,1130,60,'m',C.green)}
  if(i==3){for(let k=0;k<3;k++)at_(290+k*250,820,pop(t+.55+k*.35),()=>{box(-100,-110,200,230,12,'#fff',9);box(-100,-110,200,62,12,C.blue,9);text('WEEK',0,-64,42,'m','#fff');text(k+1,0,72,110,'m')});text('less effort = higher score',540,1090,56,'h','#333')}
  cx.restore();
  banner(['Reach = users per month','Impact = 0.25 (tiny) to 3 (huge)','Confidence = 50% to 100%','Effort = weeks of team time'][i],540,1385,48,C.yel,'h',pop(t+.5));
 }else if(T<S('g0')){
  const t=S('f',-.3);text('THE FORMULA',540,330,76,'m',INK,'center',-.02);
  const it=[['R','REACH'],['I','IMPACT'],['C','CONFIDENCE']];it.forEach((q,k)=>{at_(235+k*305,570,pop(S('f',.05+k*.3)),()=>{oval(0,0,92,92,RCOL[k],11);text(q[0],0,38,108,'m','#fff');text(q[1],0,150,k==2?38:44,'m')});if(k<2)at_(388+k*305,570,pop(S('f',.25+k*.3)),()=>text('×',0,28,90,'h'))});
  const p=clamp((T-S('f',1.25))/.25);if(p)line([[130,780],[130+820*p,784]],INK,14);
  at_(540,920,pop(S('f',1.7)),()=>{oval(0,0,92,92,RCOL[3],11);text('E',0,38,108,'m','#fff');text('EFFORT',0,150,44,'m')});
  ch('pm',800,1500,.72,{look:-.5,eyes:'happy',mouth:'grin',l:[[0,'rest'],[S('f'),'point'],[S('f',1.3),'down']],r:[[0,'rest'],[S('f',.5),'up']]});ch('dev',285,1500,.68,{look:.6,eyes:'flat',mouth:'smile',r:[[0,'rest'],[S('f',1.6),'up']]});
 }else if(T<S('h0')){
  text('SCORE TIME',540,330,76,'m',INK,'center',-.02);const g=S('g2',-.5);
  score(285,'CONFETTI',confetti,[['Reach','200'],['Impact','0.5'],['Confidence','50%'],['Effort','5 wks']],'10',S('g0',.1),C.purp,E_('g1',-.45));
  score(795,'LOGIN FIX',lock,[['Reach','5,000'],['Impact','2'],['Confidence','80%'],['Effort','2 wks']],'4,000',g,C.green,E_('g2',-.85));
  if(T>E_('g2',-.5)){const p=pop(E_('g2',-.5));at_(1000,372,p*.85,()=>{burst(0,0,82,C.yel,10,8);text('#1',0,20,60,'m')},.1);}
  ch('dev',540,1555,.5,{eyes:'flat',mouth:'flat',look:T<g?-.8:.8,l:[[0,'rest'],[S('g1'),'point'],[g,'rest']],r:[[0,'rest'],[S('g2'),'point']]});
 }else if(T<S('end')){
  const h1=S('h1'),h2=S('h2',-.1),h3=S('h3',-.1),c=S('h4',-.35),dr=S('h3',.9);
  const z=kf([[0,1.3],[h2,1,.2],[c,1.7,.14]]),x=kf([[0,300],[h2,540,.2],[c,875,.14]]),y=kf([[0,1020],[h2,960,.2],[c,1100,.14]]);
  cam(x,y,z,()=>{ground(1470);
   box(70,420,940,470,16,'#fff',11);at_(540,655,T<S('h2',.9)?0:back((T-S('h2',.9))/.3),()=>{box(-250,-150,500,300,12,C.yel,11);lock(-145,0);text('FIX',75,-25,80,'m');text('LOGIN',75,65,80,'m')},-.02);
   if(T>S('h2',1.35)){const k=1+1.3*(1-clamp((T-S('h2',1.35))/.1));at_(790,800,k,()=>{box(-70,-52,140,104,12,'#fff',10,1.5,C.red);text('P1',0,30,82,'m',C.red)},-.15)}
   if(T>dr)for(let i=0;i<10;i++){const q=dr+i*.07,k=clamp((T-q)/.35);if(k<=0)continue;const X=[150,300,780,930,190,880,330,700,500,560][i],Y=[500,800,490,640,690,520,480,830,470,850][i];at_(X,lerp(-100,Y,ease(k)),1,()=>{box(-72,-50,144,100,6,NC[i%5],7);text('Idea #'+(25+i),0,12,32)},((i*37)%9-4)*.04)}
   ch('boss',210,1470,1.08,{eyes:at([[0,'sad'],[h3,'dot']]),mouth:at([[0,'frown'],[h3,'grin']]),squash:kf([[0,0],[E_('h1',-.2),.07],[h3,0]]),tilt:kf([[0,0],[h1,-.1],[h3,0]]),l:[[0,'rest'],[h3,'cheer'],[dr+.7,'rest']],r:[[0,'rest'],[h1,'chest'],[h3,'cheer'],[dr+.7,'up']]});
   if(T>h1&&T<h3)for(let i=0;i<14;i++){const u=((T*.35+i*.137)%1);cx.fillStyle=[C.pink,C.yel,C.teal,C.sky][i%4];cx.save();cx.translate(50+(i*67)%290,lerp(620,1440,u));cx.rotate(T*3+i);cx.fillRect(-9,-5,18,11);cx.restore()}
   ch('pm',540,1470,1.06,{look:at([[0,-.7],[h2,0],[h3,-.6],[dr+.3,0]]),eyes:at([[0,'dot'],[h2,'keen'],[S('h2',1.2),'happy'],[dr+.2,'wide']]),mouth:at([[0,'flat'],[h2,'smile'],[dr+.2,'wob']]),sweat:T>dr+.3,l:[[0,'rest'],[h2,'up'],[h3,'rest']],r:[[0,'rest'],[S('h2',.8),'up'],[h3,'rest']]});
   ch('dev',885,1470,1.02,{look:-.7,eyes:'flat',mouth:'flat',l:[[0,'rest'],[S('h4'),'chest']]});
  });
 }else end('05','Everything is P1','RICE SCORING','rank ideas by value, not volume',[['R',RCOL[0],'Reach','How many people it touches'],['I',RCOL[1],'Impact','How much it helps each one'],['C',RCOL[2],'Confidence','How sure you are (proof!)'],['E',RCOL[3],'Effort','Time to build. Divide by this.']],"IF IT'S ALL P1, NOTHING IS!",[['des',{eyes:'happy',r:[[0,'up']]}],['pm',{eyes:'happy',mouth:'smile',l:[[0,'chest']]}],['boss',{mouth:'grin',r:[[0,'up']]}],['dev',{eyes:'flat',mouth:'smile',l:[[0,'up']]}]]);
 if(T<S('end'))caption(1640);
 for(const w of['s0','g0','h0','end'])wipe(S(w),{s0:C.yel,g0:C.teal,h0:C.pink,end:C.yel}[w]);
}

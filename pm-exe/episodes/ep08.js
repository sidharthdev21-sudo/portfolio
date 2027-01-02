function bigButton(x,y,s,press=0){at_(x,y,s,()=>{box(-215,40,430,110,18,'#B9BECB',11);box(-190,10,380,60,16,'#9AA0AE',9);const d=press*46;blob([[-160,30],[-158,-50+d],[-120,-112+d],[0,-140+d],[120,-112+d],[158,-50+d],[160,30],[0,48]],C.red,11);line([[-100,-76+d],[-62,-102+d]],'#FF9D94',13);text('BUTTON',0,-14+d*.7,68,'m','#fff')})}
function card2(t,title,col){at_(540,400,pop(t),()=>{box(-460,0,920,640,20,'#FFFDF4',11);box(-460,0,920,120,20,col,11);text(title,0,84,70,'m','#fff')})}
function reorder(x,y,s,press=0){at_(x,y,s,()=>{box(-130,-215,260,430,32,C.navy,10);box(-108,-185,216,370,10,'#fff',6);text('MENU',0,-130,44,'m');for(let i=0;i<3;i++){box(-88,-104+i*56,44,42,7,[C.red,C.yel,C.green][i],6);line([[-28,-84+i*56],[80,-84+i*56]],'#C9CBD4',8)}at_(0,122,1-press*.1,()=>{box(-92,-44,184,88,18,press?C.dred:C.red,9);text('REORDER',0,15,38,'m','#fff')})})}
function SCENE(){
 if(T<S('b0')){
  const a2=S('a2',-.05),a3=S('a3',-.05);
  cam(kf([[0,540],[a2,760,.12],[a3,540,.15]]),kf([[0,960],[a2,900,.12],[a3,920,.15]]),kf([[0,1],[a2,1.28,.12],[a3,1.3,.15]]),()=>{
   deskCast({pm:{l:[[0,'rest'],[S('a1'),'chest'],[a2,'rest'],[a3,'wide']],r:[[0,'rest'],[S('a1'),'up'],[a2,'rest'],[a3,'wide']],eyes:at([[0,'happy'],[a2,'dot'],[a3,'keen'],[E_('a3'),'happy']]),mouth:'grin',look:at([[0,0],[a2,.8],[a3,0]])},dev:{look:-.8,mouth:'flat'},des:{look:.7}});
   if(T>S('a3',.7))for(let i=0;i<3;i++)spark([300,790,540][i],[640,560,480][i],[34,44,38][i]*pop(S('a3',.7+i*.1)))});
  title('08','JUST ADD A BUTTON');
 }else if(T<S('s0')){
  const b2=S('b2',-.1),b3=S('b3',-.1),bt=S('beat'),c=S('c1',-.15),pr=T>S('b2',.25)?1-ease((T-S('b2',.55))/.25):0;
  if(T<c)cam(kf([[0,540],[b2,720,.15],[b3,520,.15],[bt,205,.12]]),kf([[0,960],[b2,1020,.15],[b3,1060,.15],[bt,1100,.12]]),kf([[0,1],[b2,1.22,.15],[b3,1.25,.15],[bt,1.7,.12]]),()=>{ground(1470);
   bigButton(540,640,pop(S('b1',-.25),.35),pr);
   if(T>S('b2',1.05)&&T<bt)at_(830,500,pop(S('b2',1.05)),()=>{box(-120,-105,240,210,14,'#fff',9);text('MENU',0,-46,48,'m');line([[-58,-14],[58,82]],C.red,18);line([[58,-14],[-58,82]],C.red,18)},.05);
   ch('dev',210,1470,1.04,{look:at([[0,.7],[bt,.5]]),eyes:'flat',mouth:at([[0,'smile'],[bt,'flat']]),r:[[0,'rest'],[S('b1',-.2),'up'],[b2,'rest']],l:[[0,'rest'],[S('b4'),'shrug']]});
   ch('pm',540,1470,1.06,{look:at([[0,0],[b2,.7],[b3,-.5],[bt,-.8]]),eyes:at([[0,'dot'],[S('b1',-.1),'wide'],[b3,'angry'],[S('b4',.6),'sad']]),mouth:at([[0,'smile'],[S('b1',-.1),'o'],[b3,'frown'],[S('b4',.6),'wob']]),l:[[0,'rest'],[b3,'cheer'],[bt,'rest']],r:[[0,'rest'],[b3,'cheer'],[bt,'rest']],sweat:T>S('b2',1)});
   ch('qa',880,1470,1.02,{look:-.5,eyes:'flat',mouth:'flat',...HOLD,l:[[0,'hold'],[S('b2',.0),'point'],[S('b2',.7),'hold']],prop:T>S('b2')&&T<S('b2',.95)?null:clip('qa')})});
  else cam(600,1010,1.12,()=>{ground(1470);back0();ch('pm',330,1470,1.1,{look:.8,eyes:at([[0,'sad'],[S('c1',1),'dot']]),mouth:at([[0,'wob'],[S('c1',1.1),'o']])});
   ch('ba',kf([[0,1300],[c,800,.35]]),1470,1.14,{walk:T<c+.3,look:-.6,eyes:at([[0,'keen']]),mouth:'smile',...HOLD,prop:pad('ba')})});
 }else if(T<S('d0')){
  const done=T>=S('s4',-.35);
  text(done?'STEP 2: HOW WILL WE KNOW?':'STEP 1: WRITE THE STORY',540,310,58,'m',INK,'center',-.01);
  if(!done){card2(S('s0',.05),'USER STORY',C.blue);[['WHO',C.red,'As a hungry repeat customer,',S('s1',.9)],['WHAT',C.org,'I want to reorder in one tap,',S('s2',1.0)],['WHY',C.teal,'so dinner is sorted in seconds.',S('s3',.7)]].forEach((r,i)=>{const y=615+i*155,t=S('s'+(i+1));at_(205,y,pop(t),()=>{box(-90,-44,180,88,16,r[1],9);text(r[0],0,17,48,'m','#fff')});if(T>r[3]){const k=clamp((T-r[3])/.5);cx.save();cx.beginPath();cx.rect(315,y-70,k*680,130);cx.clip();text(r[2],322,y+18,55,'h',INK,'left');cx.restore()}else if(T>t)line([[325,y+22],[960,y+22]],'#D9D5C4',6)})}
  else{card2(S('s4',-.3),'DONE WHEN...','#C3202F');['It shows your last order','One tap places the order','It does NOT delete the menu'].forEach((r,i)=>{const y=615+i*155,t=S('s4',.45+i*.6);at_(170,y,pop(t),()=>{box(-40,-40,80,80,12,'#fff',9);if(T>t+.25)line([[-24,0],[-6,20],[34,-34]],C.green,14)});cx.globalAlpha=clamp((T-t)/.15);text(r,250,y+18,56,'h',INK,'left');cx.globalAlpha=1})}
  if(!done)ch('ba',270,1535,.72,{look:.6,eyes:at([[0,'dot'],[E_('s3'),'happy']]),r:[[0,'rest'],[S('s1'),'up'],[S('s1',1.6),'rest'],[S('s2'),'up'],[S('s2',1.6),'rest'],[S('s3'),'up']]});else ch('qa',kf([[0,-200],[S('s4',-.3),270,.35]]),1535,.72,{look:.6,eyes:'flat',mouth:at([[0,'flat'],[E_('s4'),'smile']]),...HOLD,prop:clip('qa')});
  ch('pm',810,1535,.72,{look:-.6,eyes:at([[0,'dot'],[S('s3'),'keen'],[S('s4',1.9),'happy']]),mouth:at([[0,'flat'],[S('s3'),'smile'],[S('s4',1.9),'grin']]),...HOLD,prop:pad('pm')});
 }else if(T<S('end')){
  const d2=S('d2',-.1),d3=S('d3',-.1),b=S('beat2'),u=S('d2',.15),pr=T>u&&T<u+1.7?(Math.sin((T-u)*28)>0?1:0):0;
  cam(kf([[0,540],[d2,600,.2],[d3,540,.2],[b,920,.5]]),kf([[0,960],[d2,990,.2],[d3,960,.2],[b,1120,.5]]),kf([[0,1],[d2,1.1,.2],[d3,1,.2],[b,1.7,.5]]),()=>{ground(1470);
   reorder(540,590,pop(S('d0',.35))*.98,pr);
   if(T>u&&T<d3)at_(800,500,pop(u),()=>{burst(0,0,112,C.yel);text('x'+Math.round(200*clamp((T-u)/1.5)),0,20,54,'m',C.red)},.08);
   ch('pm',152,1470,.9,{look:at([[0,.5],[b,.9]]),eyes:at([[0,'dot'],[d3,'happy'],[b+.3,'dot'],[S('d4',.3),'sad']]),mouth:at([[0,'smile'],[d3,'grin'],[b+.3,'flat'],[S('d4',.3),'wob']]),r:[[0,'rest'],[d3,'up'],[b,'rest']]});
   ch('dev',412,1470,.9,{look:at([[0,.4],[d3,-.8]]),eyes:at([[0,'happy'],[d2,'dot'],[S('d3',.8),'flat']]),mouth:at([[0,'smile'],[S('d3',.8),'flat']]),r:[[0,'rest'],[S('d1'),'up'],[d2,'rest']]});
   ch('qa',672,1470,.9,{look:-.4,eyes:'flat',mouth:at([[0,'flat'],[E_('d2',-.5),'smile'],[S('d3',.8),'flat']]),l:[[0,'rest'],[u,'up'],[u+1.7,'rest']]});
   ch('ba',930,1470,.9,{look:-.7,eyes:at([[0,'dot'],[E_('d2',-.5),'happy'],[S('d3',.8),'flat']]),mouth:at([[0,'smile'],[S('d3',.8),'flat']]),...HOLD,prop:pad('ba')})});
 }else end('08','Just Add a Button','USER STORIES','say who, what and why before you build',[['1',C.red,'Who','As a hungry repeat customer...'],['2',C.org,'What','...I want to reorder in one tap...'],['3',C.teal,'Why','...so dinner is sorted in seconds'],['4',C.blue,'Done when','Checks that prove it works']],'NO STORY? NO BUTTON!',[['ba',{eyes:'happy',...HOLD,prop:pad('ba')}],['pm',{eyes:'happy',r:[[0,'up']]}],['dev',{eyes:'flat',mouth:'smile',l:[[0,'up']]}],['qa',{eyes:'flat',mouth:'smile',...HOLD,prop:clip('qa')}]]);
 if(T<S('end'))caption(1640);
 banner('THREE DAYS LATER...',540,330,52,'#fff','m',T<S('b2',-.1)?pop(S('b0',.25)):0,-.02);
 for(const[w,c]of[['b0',C.pink],['s0',C.blue],['d0',C.teal],['end',C.yel]])wipe(S(w),c);
}

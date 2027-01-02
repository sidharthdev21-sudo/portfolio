// node render.js ep04 stills 1.5,8,20   -> out/st_ep04/*.jpg
// node render.js ep04 seg 0 4           -> out/ep04_0.mp4 (part 0 of 4)
const {chromium}=require('playwright');const fs=require('fs');const {spawn}=require('child_process');
const [,,ep,mode,a,b]=process.argv;const P=require('path').dirname(__dirname),R=P+'/out',FN=P+'/node_modules/@fontsource/';
const font=(n,d)=>`@font-face{font-family:"${n}";src:url(data:font/woff2;base64,${fs.readFileSync(`${FN}${d}/files/${d}-latin-400-normal.woff2`).toString('base64')})}`;
(async()=>{const d=JSON.parse(fs.readFileSync(`${R}/${ep}.json`));const br=await chromium.launch(process.env.CHROMIUM_PATH?{executablePath:process.env.CHROMIUM_PATH}:{});const p=await br.newPage();p.on('pageerror',e=>{console.error(e);process.exit(1)});
await p.setContent(`<style>${font('Permanent Marker','permanent-marker')}${font('Patrick Hand','patrick-hand')}${font('Caveat Brush','caveat-brush')}</style><canvas></canvas>`);
await p.evaluate(()=>Promise.all(['Permanent Marker','Patrick Hand','Caveat Brush'].map(f=>document.fonts.load(`40px "${f}"`))));
await p.addScriptTag({content:fs.readFileSync(P+'/src/rig.js','utf8')+fs.readFileSync(P+'/src/common.js','utf8')+fs.readFileSync(`${P}/episodes/${ep}.js`,'utf8')+`;TL=${JSON.stringify(d.tl)};DUR=${d.dur};setup(document.querySelector('canvas'))`});
const shot=(t,q)=>p.evaluate(([t,q])=>{frame(t);return document.querySelector('canvas').toDataURL('image/jpeg',q).slice(23)},[t,q]).then(s=>Buffer.from(s,'base64'));
if(mode=='stills'){fs.mkdirSync(`${R}/st_${ep}`,{recursive:true});const ts=a.split(',').map(Number);for(let i=0;i<ts.length;i++)fs.writeFileSync(`${R}/st_${ep}/${String(i).padStart(2,'0')}.jpg`,await shot(ts[i],.9))}
else{const n=Math.round(d.dur*24),w=+a,k=+b,s=Math.floor(n*w/k),e=Math.floor(n*(w+1)/k);const ff=spawn('ffmpeg',['-v','error','-y','-f','image2pipe','-framerate','24','-c:v','mjpeg','-i','-','-c:v','libx264','-preset','fast','-crf','17','-pix_fmt','yuv420p','-threads','2',`${R}/${ep}_${w}.mp4`],{stdio:['pipe','inherit','inherit']});
for(let i=s;i<e;i++)if(!ff.stdin.write(await shot(i/24,.95)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await br.close()})()

const {chromium}=require('playwright-core'),fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path')
const modules='./node_modules/.pnpm',sharp=require(path.resolve(modules,fs.readdirSync(modules).find(s=>s.startsWith('sharp@')),'node_modules/sharp'))
sharp.concurrency(1);sharp.cache(false)
const base='http://127.0.0.1:'+(process.env.PORT||4322)
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
const records=require('./static/index.json'),group=process.argv[2],limit=+process.env.LIMIT||10000
const proof='proof/',thumb='images/',strip='strips/'
for(const f of [proof,thumb,strip])fs.mkdirSync(f,{recursive:true})
let tasks=records.filter(r=>(group==='all'||group.split(',').includes(r.group)||group.split(',').includes(r.category))&&(!process.env.IDS||process.env.IDS.split(',').includes(r.id))&&(process.env.REDO||!fs.existsSync(proof+r.id+'.json'))).slice(0,limit)
if(process.env.SAMPLE){const seen=new Set();tasks=tasks.filter(r=>{if(seen.has(r.collection))return false;seen.add(r.collection);return true})}
tasks.sort((a,b)=>a.id.localeCompare(b.id))
const sizes=[[1440,900],[390,844],[768,1024]]
const begin=Date.now()
function instrumentation(){
 const active=new Set(),frames=new Set(),orig=HTMLCanvasElement.prototype.getContext
 HTMLCanvasElement.prototype.getContext=function(k,...params){const ctx=orig.call(this,k,...params);if(k.startsWith('webgl')&&ctx)active.add(ctx);return ctx}
 const request=window.requestAnimationFrame.bind(window),cancel=window.cancelAnimationFrame.bind(window)
 window.requestAnimationFrame=fn=>{const i=request(t=>{frames.delete(i);fn(t)});frames.add(i);return i}
 window.cancelAnimationFrame=i=>{frames.delete(i);cancel(i)}
 let cls=0
 new PerformanceObserver(list=>{for(const s of list.getEntries())if(!s.hadRecentInput)cls+=s.value}).observe({type:'layout-shift'})
 window.audit=async (w,p=0,t=0)=>{
    if(w){active.clear();cls=0}
    const el=()=>document.querySelector('[data-work]')
    const next=()=>new Promise(r=>request(r)),start=performance.now()
    window.postMessage({folio:1,...(w!==false?{work:w}:{}),p,t},location.origin)
    do{await next();if(performance.now()-start>5000)throw new Error('mount timeout '+w?.id)}while(w===null?el():w&&el()?.dataset.work!==w.id)
    if(w)while(!el()?.querySelector('[data-ready=yes],[data-ready=fallback]')){if(performance.now()-start>6000)throw Error('readiness '+w.id);await next()}
    if(w&&el().querySelector('[data-ready=fallback]'))throw Error('unexpected fallback '+w.id)
    if(w)await document.fonts.ready
    await next()
    const gl=[...active].filter(c=>!c.isContextLost())
    if(w===null)return {raf:frames.size,contexts:gl.length,cls}
    const root=el()
    if(!root)throw Error('missing stage')
    const size=e=>e.getBoundingClientRect()
    const short=[...root.querySelectorAll('button,a,input,select,textarea,[role="button"]')].filter(e=>{
       const {width,height}=size(e);return width*height>0&&(height<43.95||width<43.95)&&getComputedStyle(e).visibility==='visible'
    }).map(e=>[e.tagName,e.className?.toString().slice(0,22),Math.round(size(e).width),Math.round(size(e).height)])
    return {overflow:Math.max(document.documentElement.scrollWidth,root.scrollWidth)-innerWidth,short,gl:gl.length,ratio:Math.max(0,...gl.map(c=>{const b=size(c.canvas);return b.width*b.height/(innerWidth*(innerHeight-56))})),cls}
 }
}
let done=0,fail=0
async function run(b,worker){
 let page,issues=[],seq=0
 async function start(){
 if(page)await page.close().catch(()=>{})
 page=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:+process.env.SCALE||.4})
 page.on('pageerror',e=>issues.push(e.message.slice(0,230)))
 page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|GL_OUT_OF_MEMORY/.test(m.text()))issues.push(m.text().slice(0,230))})
 await page.addInitScript(instrumentation)
 await page.goto(base+'/?proof=1',{waitUntil:'domcontentloaded',timeout:60000})
 await page.waitForSelector('[data-ready="true"]',{timeout:20000});await page.evaluate(()=>Promise.all(["16px Beyond","italic 16px Fair","16px Fair"].map(v=>document.fonts.load(v))))
 }
 const shot=()=>page.screenshot({type:'jpeg',quality:86,timeout:18000})
 let queue=[]
 while(tasks.length||queue.length){
  if(!queue.length){queue=tasks.splice(0,+process.env.BATCH||20);seq++}
  const subset=queue.splice(0)
  const reports=subset.map(r=>({id:r.id,layouts:[],issues:[],clips:[]}))
  const works=subset.map(r=>require('./static/scores/'+r.id.slice(1,3)+'/'+r.id+'.json'))
  if(!page||seq%6===0)await start()
  for(let v=0;v<sizes.length;v++){
   const [width,height]=sizes[v]
   await page.setViewportSize({width,height})
   for(let n=0;n<works.length;n++){
    const s=works[n],report=reports[n]
    issues=[]
    try{
     const result=await page.evaluate(w=>window.audit(w,0,w.duration*.137),s)
     if(process.env.WAIT)await page.waitForTimeout(+process.env.WAIT)
     const frame=await shot()
     let last
     if(!v){
      await page.evaluate(t=>window.audit(false,.72,t),s.duration*.632);last=await shot()
     }
     const unmount=await page.evaluate(()=>window.audit(null))
     report.issues.push(...issues);report.score=hash(fs.readFileSync('static/scores/'+s.id.slice(1,3)+'/'+s.id+'.json'))
     const pic=sharp(frame).extract({left:0,top:Math.ceil(56*(+process.env.SCALE||.4)),width:Math.floor(width*(+process.env.SCALE||.4)),height:Math.floor(height*(+process.env.SCALE||.4))-Math.ceil(56*(+process.env.SCALE||.4))})
     const gray=await pic.clone().resize(48,32,{fit:'fill'}).greyscale().raw().toBuffer()
     const avg=gray.reduce((a,v)=>a+v,0)/gray.length,spread=Math.sqrt(gray.reduce((a,v)=>a+(v-avg)**2,0)/gray.length)
     report.layouts.push({...result,spread:+spread.toFixed(3),unmount,hash:hash(gray),width})
     report.clips.push(await pic.clone().resize(!v?200:v===1?60:100,118,{fit:'contain',background:'#161616'}).png().toBuffer())
     if(!v){
      const webp=await pic.clone().webp({quality:84}).toBuffer()
      fs.writeFileSync(thumb+s.id+'.webp',webp)
      report.thumb=hash(webp)
      const a=await sharp(frame).resize(100,64,{fit:'fill'}).raw().toBuffer()
      const next=sharp(last)
      const c=await next.clone().resize(100,64,{fit:'fill'}).raw().toBuffer()
      report.delta=+(a.reduce((t,v,j)=>t+Math.abs(v-c[j]),0)/a.length).toFixed(5)
      report.clips.push(await next.resize(200,118,{fit:'cover'}).png().toBuffer())
     }
    }catch(e){report.issues.push(String(e).slice(0,250),...issues);console.log(s.id,String(e).slice(0,180),issues.slice(0,2));await start();await page.setViewportSize({width,height})}
   }
  }
  for(const r of reports){
   if(r.clips.length===4)await sharp({create:{width:560,height:118,channels:3,background:'#141414'}}).composite(r.clips.map((input,i)=>({input,left:[0,200,400,460][i],top:0}))).webp({quality:78}).toFile(strip+r.id+'.webp')
   delete r.clips
   fs.writeFileSync(proof+r.id+'.json',JSON.stringify(r))
   done++
   if(r.issues.length||r.layouts.some(x=>x.overflow>0||x.short.length||x.spread<2||x.unmount.raf||x.unmount.contexts||x.unmount.cls>.05||x.gl>0&&x.ratio<.6)||!r.delta){if(fail++<5)console.log('flag',r.id,JSON.stringify(r).slice(0,1000))}
  }
  if(done%100===0||done<100)console.log(worker,done,fail,Math.round((Date.now()-begin)/1000),'s')
 }
 if(page)await page.close()
}
;(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
try{await Promise.all(Array.from({length:+process.env.WORKERS||6},(_,i)=>run(b,i)))}finally{await b.close()}
console.log('finished',done,fail)})().catch(e=>{console.error(e);process.exitCode=1})


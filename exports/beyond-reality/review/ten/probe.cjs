const fs=require('node:fs'),path=require('node:path'),crypto=require('node:crypto')
const team=process.argv[2],h=__dirname+'/'+team+'/app', {chromium}=require(h+'/node_modules/playwright-core')
const deps=h+'/node_modules/.pnpm'
const sharp=require(path.join(deps,fs.readdirSync(deps).find(x=>x.startsWith('sharp@')),'node_modules/sharp'))
sharp.concurrency(1)
const home=__dirname+'/'+team
for (const folder of ['qa','frames','thumbs','strips'])fs.mkdirSync(home+'/'+folder,{recursive:true})
const src=h+'/src/lib/art'
const works=require(src+'/works.json'),ids=require(home+'/quota.json')
const hash=v=>crypto.createHash('sha256').update(v).digest('hex')
const code=hash(fs.readdirSync(src,{recursive:true}).sort().filter(f=>f!=='works.json'&&fs.statSync(src+'/'+f).isFile()).map(f=>f+'\n'+fs.readFileSync(src+'/'+f)).join('\n'))
const sign=i=>hash(code+JSON.stringify(works[i]))
const proof=i=>home+'/qa/'+ids[i].id+'.json'
const has=i=>fs.existsSync(proof(i))?JSON.parse(fs.readFileSync(proof(i))):{}
let pool=works.map((_,i)=>i).filter(i=>{let a=has(i);return a.key!==sign(i)||a.errors.length||process.env.REDO})
if(process.argv[3])pool=process.argv.slice(3).map(Number)
if(process.env.LIMIT)pool=pool.slice(0,Number(process.env.LIMIT))
console.log('checking',team,pool.length,code)
const layouts=[['desktop',1440,900],['phone',390,844],['tablet',768,1024],['reduce',390,844]]
function instrument(){
 const active=new Set(),frames=new Set(),orig=HTMLCanvasElement.prototype.getContext
 HTMLCanvasElement.prototype.getContext=function(k,...args){
    const c=orig.call(this,k,...args)
    if(k.startsWith('webgl')&&c)active.add(c)
    return c
 }
 const raf=window.requestAnimationFrame.bind(window),caf=window.cancelAnimationFrame.bind(window)
 window.requestAnimationFrame=fn=>{const id=raf(t=>{frames.delete(id);fn(t)});frames.add(id);return id}
 window.cancelAnimationFrame=id=>{frames.delete(id);caf(id)}
 let cls=0
 new PerformanceObserver(l=>{for(const r of l.getEntries())if(!r.hadRecentInput)cls+=r.value}).observe({type:'layout-shift',buffered:true})
 window.stats=()=>({raf:frames.size,gl:[...active].filter(g=>!g.isContextLost()).length,cls})
 window.resetStats=()=>{cls=0;active.clear()}
 window.rawFrame=raf
}
const wait=ms=>new Promise(r=>setTimeout(r,ms))
async function switchScene(p,i){
 await p.evaluate(async i=>{
  if(i>=0)window.resetStats()
  window.postMessage({channel:'review',index:i},'*')
  const start=performance.now()
  while(!document.querySelector('[data-study="'+i+'"]')){
    if(performance.now()-start>3500)throw Error('mount timeout '+i)
    await new Promise(r=>setTimeout(r,8))
  }
  await document.fonts.ready
  await new Promise(r=>window.rawFrame(()=>window.rawFrame(r)))
 },i)
}
async function startup(b){
 const ctx=await b.newContext({viewport:{width:1440,height:900},deviceScaleFactor:Number(process.env.SCALE||.65),hasTouch:true})
 const p=await ctx.newPage(),errors=[]
 p.setDefaultTimeout(10000)
 await p.addInitScript(instrument)
 p.on('pageerror',e=>errors.push('page '+e.message.slice(0,180)))
 p.on('console',e=>{if(e.type()==='error'||/GL_INVALID|GL_OUT_OF_MEMORY/.test(e.text()))errors.push(e.text().slice(0,200))})
 await p.route('**/*',r=>{
   const u=new URL(r.request().url())
   if(u.host!=='probe.local')return r.abort()
   const f=h+'/build'+(u.pathname==='/'?'/200.html':u.pathname)
   return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
 })
 await p.goto('http://probe.local/?i=-1')
 await p.locator('[data-study="-1"]').waitFor({state:'attached'})
 await p.evaluate(()=>document.fonts.ready)
 if(errors.length)throw Error(errors.join(' '))
 return {ctx,p,errors}
}
async function small(img){
 return sharp(img).resize(96,64,{fit:'fill'}).removeAlpha().raw().toBuffer()
}
function diff(a,b){let v=0;for(let i=0;i<a.length;i++)v+=Math.abs(a[i]-b[i]);return Math.round(10000*v/a.length)/10000}
function spread(a){let x=0,z=0;for(const v of a){x+=v;z+=v*v}return +(Math.sqrt(z/a.length-(x/a.length)**2)).toFixed(2)}
async function snap(p){return await p.screenshot({type:'jpeg',quality:91,timeout:12000})}
async function probe(p,errors,i,tag,width,height){
 const w=works[i],id=ids[i].id
 errors.splice(0)
 await switchScene(p,i)
 const mobile=tag==='phone',desk=tag==='desktop',reduce=tag==='reduce'
 const report=await p.evaluate(()=>{
    const root=document.querySelector('[data-study]')
    const targets=[...root.querySelectorAll('button,a[href],input:not([type=hidden]),select,textarea,[role=button]')].filter(x=>x.getClientRects().length&&getComputedStyle(x).visibility!=='hidden')
    const rect=x=>x.getBoundingClientRect()
    const small=targets.filter(x=>{const r=rect(x);return r.width<43.99||r.height<43.99}).map(x=>[x.tagName,x.textContent.trim().slice(0,23),Math.round(rect(x).width),Math.round(rect(x).height)])
    const heads=[...root.querySelectorAll('h1,h2')].filter(h=>{const r=rect(h);return r.width>0&&(r.x< -1||r.right>innerWidth+1||h.scrollWidth>h.clientWidth+2&&h.clientWidth>0)}).map(x=>x.textContent.slice(0,35))
    const canvases=[...root.querySelectorAll('canvas')].map(x=>[x.width,x.height,Math.round(rect(x).width),Math.round(rect(x).height)])
    return {rect:[innerWidth,innerHeight],overflow:Math.max(0,document.documentElement.scrollWidth-innerWidth),distance:document.documentElement.scrollHeight-innerHeight,targets:targets.length,small,heads,canvases,gl:window.stats().gl}
 })
 if(report.overflow)errors.push('overflow '+report.overflow)
 if(report.small.length)errors.push('small '+JSON.stringify(report.small.slice(0,2)))
 if(w.scroll&&report.distance<44&&!reduce)errors.push('missing scroll range')
 if(report.canvases.some(([a,b,c,d])=>(a<=0||b<=0)&&c&&d))errors.push('zero canvas')
 const frames=[]
 const capture=async()=>{const img=await snap(p);frames.push(img);return img}
 if(reduce)await wait(180)
 const first=await capture()
 const firstSM=await small(first)
 report.spread=spread(firstSM)
 if(report.spread<3)errors.push('flat')
 if(mobile||desk){
   await wait(desk?185:118)
   const rest=await capture()
   report.motion=diff(firstSM,await small(rest))
   report.restHash=hash(rest)
   const file=home+'/thumbs/'+id+(mobile?'-m':'')+'.webp'
   await sharp(rest).webp({quality:88,effort:2}).toFile(file)
   report.thumb=hash(fs.readFileSync(file))
   if(w.scroll){
     const scroll=async fraction=>p.evaluate(async f=>{window.scrollTo({top:(document.documentElement.scrollHeight-innerHeight)*f,behavior:'instant'});await new Promise(r=>window.rawFrame(()=>window.rawFrame(r)));return scrollY},fraction)
     report.forward=await scroll(.67)
     await wait(60)
     const after=await capture()
     report.delta=diff(await small(rest),await small(after))
     report.reverse=await scroll(.13)
     await wait(45)
     report.backDelta=diff(await small(after),await small(await capture()))
     if(report.forward<=report.reverse||report.delta===0||report.backDelta===0)errors.push('scroll did not respond')
   }else if(desk||report.motion===0){
     report.action=await p.evaluate(()=>{
       const root=document.querySelector('[data-study]')
       const input=root.querySelector('input[type=range]')
       if(input){
          const min=Number(input.min||0),max=Number(input.max||100)
          input.value=String(min+(max-min)*(+input.value<(min+max)/2?.85:.15))
          input.dispatchEvent(new Event('input',{bubbles:true}));input.dispatchEvent(new Event('change',{bubbles:true}));return 'range'
       }
       const btn=[...root.querySelectorAll('button')].find(b=>b.getClientRects().length&&!b.disabled&&b.type!=='submit'&&!/download|export|save|copy|upload|file/i.test(b.textContent))
       if(btn){btn.click();return 'button'}
       return 'pointer'
     })
     await p.mouse.move(width*.32,height*.47)
     await p.mouse.move(width*.68,height*.4,{steps:3})
     await wait(115)
     report.delta=diff(await small(rest),await small(await capture()))
   }
   if(desk&&report.motion===0&&!report.delta)errors.push('static')
   if(mobile){
      const parts=await Promise.all(frames.map(img=>sharp(img).resize(170,368,{fit:'fill'}).png().toBuffer()))
      await sharp({create:{width:174*parts.length-4,height:368,channels:3,background:'#151516'}}).composite(parts.map((input,k)=>({input,top:0,left:174*k}))).webp({quality:85,effort:2}).toFile(home+'/strips/'+id+'.webp')
   }
 }else if(reduce){
   await wait(125)
   report.restDelta=diff(firstSM,await small(await capture()))
   if(report.restDelta>0.05)errors.push('reduced unsettled '+report.restDelta)
 }else{
   await sharp(first).resize(384,512).webp({quality:84,effort:2}).toFile(home+'/frames/'+id+'.webp')
 }
 report.cls=await p.evaluate(()=>window.stats().cls)
 if(report.cls>.05)errors.push('CLS '+report.cls)
 await switchScene(p,-1)
 if(desk){
    await wait(62)
    report.release=await p.evaluate(()=>window.stats())
    if(report.release.raf||report.release.gl)errors.push('active after exit '+JSON.stringify(report.release))
 }
 report.errors=[...errors]
 return report
}
async function run(){
 const b=await chromium.launch({args:['--use-angle=metal','--enable-webgl','--ignore-gpu-blocklist','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 try{
 while(pool.length){
    const batch=pool.splice(0,Number(process.env.BATCH||10))
    const state={}
    const {ctx,p,errors}=await startup(b)
    for(const [tag,width,height] of layouts){
       await p.setViewportSize({width,height})
       await p.emulateMedia({reducedMotion:tag==='reduce'?'reduce':'no-preference'})
       for(const i of batch){
         const r=state[i]??={id:ids[i].id,index:i,key:sign(i),src:code,errors:[],layouts:{}}
         try{
           const check=await probe(p,errors,i,tag,width,height)
           r.layouts[tag]=check
           for(const msg of check.errors)r.errors.push(tag+' '+msg)
         }catch(e){r.errors.push(tag+' '+String(e.message).slice(0,200));await switchScene(p,-1).catch(()=>{})}
       }
    }
    await ctx.close()
    for(const i of batch){
      fs.writeFileSync(proof(i)+'.tmp',JSON.stringify(state[i]));fs.renameSync(proof(i)+'.tmp',proof(i))
      if(state[i].errors.length)console.log(i,state[i].errors.slice(0,2))
    }
    console.log(team,pool.length,'pending',new Date().toISOString())
 }
 }finally{await b.close()}
}
Promise.all(Array.from({length:Number(process.env.PROCS||3)},run)).catch(e=>{console.error(e);process.exitCode=1})


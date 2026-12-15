const {chromium}=require('playwright-core'),fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path')
const mods='./node_modules/.pnpm',sharp=require(path.resolve(mods,fs.readdirSync(mods).find(s=>s.startsWith('sharp@')),'node_modules/sharp'))
sharp.concurrency(1);sharp.cache(false)
const base='http://127.0.0.1:'+(process.env.PORT||4323)
const hash=b=>crypto.createHash('sha256').update(b).digest('hex')
const rows=require('./build/current.json'),flag=process.argv[2]||'all',limit=+process.env.LIMIT||30000
const env=process.env,scale=1/3,W=+env.COLS||3,H=+env.ROWS||2,T=W*H
const interact=!!env.INTERACT,checks=[]
const dir=(label,id)=>'build/'+label+'/'+id.slice(1,3)+'/'+id+(label==='checks'?'.json':'.webp')
for(const d of ['thumb','film','checks'])for(let i=30;i<=60;i++)fs.mkdirSync('build/'+d+'/'+i,{recursive:true})
const ids=env.IDS?new Set(env.IDS.split(',')):null
const seen=new Set()
let queue=rows.filter(x=>(flag==='all'||flag.split(',').some(v=>[x.group,x.category].includes(v)))&&(!ids||ids.has(x.id))&&(env.REDO||!fs.existsSync(dir('checks',x.id)))&&(!env.SAMPLE||!seen.has(x.collection)&&seen.add(x.collection))).slice(0,limit)
const sizes=[[1440,900],[390,844],[768,1024]],start=Date.now()
function instrument(){
 const gl=new Set(),raf=new Set(),orig=HTMLCanvasElement.prototype.getContext
 HTMLCanvasElement.prototype.getContext=function(k,...a){const context=orig.call(this,k,...a);if(k.startsWith('webgl')&&context)gl.add(context);return context}
 const call=requestAnimationFrame.bind(window),stop=cancelAnimationFrame.bind(window)
 window.requestAnimationFrame=f=>{const id=call(t=>{raf.delete(id);f(t)});raf.add(id);return id}
 window.cancelAnimationFrame=i=>{raf.delete(i);stop(i)}
 const next=()=>new Promise(r=>call(r))
 let cls=0
 new PerformanceObserver(list=>{for(const s of list.getEntries())if(!s.hadRecentInput)cls+=s.value}).observe({type:'layout-shift'})
 const root=()=>document.querySelector('[data-work]'),sample=()=>document.querySelector('.sample')
 window.step=async arg=>{
    const {score,p,t,click}=arg
    if(score){gl.clear();cls=0}
    const n=sample().dataset.sequence,ts=performance.now()
    if(click){
      const el=root().querySelector('[data-action]')
      if(!el)return 'missing'
      const state=()=>root().innerText+'|'+el.outerHTML
      const before=state()
      el.click()
      await next();await next()
      return before!==state()?'changed':'clicked'
    }
    postMessage({folio:1,...(score===undefined?{}:{work:score}),t,p},location.origin)
    do{await next();if(performance.now()-ts>6500)throw Error('No render '+score?.id)}
    while(sample().dataset.sequence===n||(score===null?root():score&&(!root()?.querySelector('[data-ready=yes],[data-ready=fallback]')||root().dataset.work!==score.id)))
    if(!score&&score!==null)return
    await next()
    const alive=[...gl].filter(ctx=>!ctx.isContextLost())
    if(score===null)return {raf:raf.size,gl:alive.length,cls:+cls.toFixed(6)}
    const stage=root(),rect=stage.getBoundingClientRect(),issues=[]
    if(stage.querySelector('[data-ready=fallback]'))issues.push('fallback')
    if(Math.max(document.documentElement.scrollWidth,stage.scrollWidth)>innerWidth)issues.push('overflow')
    if(stage.scrollHeight>rect.height+1)issues.push('height')
    const bounds=e=>e.getBoundingClientRect()
    for(const e of stage.querySelectorAll('button,input,a,select,textarea,[role=button]')){
       const b=bounds(e)
       if(b.width*b.height===0||getComputedStyle(e).visibility==='hidden')continue
       if(b.width<43.95||b.height<43.95)issues.push('small '+e.outerHTML.slice(0,65))
       if(b.left<-.5||b.top<rect.top-.5||b.right>rect.right+.5||b.bottom>rect.bottom+.5)issues.push('clipped '+e.outerHTML.slice(0,65))
       const hit=document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)
       if(hit!==e&&!e.contains(hit)&&getComputedStyle(e).pointerEvents!=='none'&&!e.disabled)issues.push('covered '+e.outerHTML.slice(0,65))
    }
    for(const e of stage.querySelectorAll('h1,h2,[data-bounds]')){
       const b=bounds(e)
       if(b.width>0&&(b.left<-.5||b.top<rect.top-.5||b.right>rect.right+.5||b.bottom>rect.bottom+.5||e.scrollWidth>e.clientWidth+3))issues.push('text '+e.innerText.slice(0,50))
    }
    const area=Math.max(0,...alive.map(ctx=>{const b=bounds(ctx.canvas);return b.width*b.height/(rect.height*rect.width)}))
    if(alive.length&&area<.599)issues.push('WebGL coverage')
    return {issues,area:+area.toFixed(3),w:innerWidth,h:innerHeight}
 }
}
let done=0,flags=0
async function worker(browser){
 let page,errors=[],iterations=0
 async function open(){
    if(page)await page.close().catch(()=>{})
    page=await browser.newPage({viewport:{width:1440*W,height:900*H},deviceScaleFactor:scale,reducedMotion:interact?'reduce':'no-preference'})
    page.setDefaultTimeout(20000)
    page.on('pageerror',e=>errors.push(e.message.slice(0,150)))
    page.on('console',m=>{if(m.type()==='error'||/GL_INVALID|GL_OUT_OF_MEMORY/.test(m.text()))errors.push(m.text().slice(0,160))})
    await page.addInitScript(instrument)
    await page.goto(base+'/tiles.html')
    await page.evaluate(async({W,H})=>{
     window.frameset=[]
     await Promise.all(Array.from({length:W*H},(_,i)=>new Promise(resolve=>{
       const f=document.createElement('iframe')
       f.style.cssText='border:0;position:absolute;width:'+100/W+'%;height:'+100/H+'%;top:'+Math.floor(i/W)*100/H+'%;left:'+i%W*100/W+'%'
       f.onload=resolve;f.src='/?proof=1';document.body.append(f);frameset.push(f.contentWindow)
     })))
    },{W,H})
    await page.waitForFunction(()=>frameset.every(w=>w.document.querySelector('[data-ready=true]')))
    await page.evaluate(()=>Promise.all(frameset.flatMap(w=>['16px Beyond','16px Fair','italic 16px Fair','16px Archivo','16px Fraunces'].map(v=>w.document.fonts.load(v)))))
 }
 const command=batch=>page.evaluate(jobs=>Promise.all(jobs.map((x,i)=>frameset[i].step(x))),batch)
 const shot=()=>page.screenshot({type:'jpeg',quality:88,timeout:30000})
 async function reactions(batch){
   const scores=batch.map(({id})=>require('./build/scores/'+id.slice(1,3)+'/'+id+'.json'))
   const w=390,h=844
   await page.setViewportSize({width:w*W,height:h*H})
   const picture=async()=>{
      const raw=await sharp(await page.screenshot({type:'png'})).removeAlpha().raw().toBuffer({resolveWithObject:true})
      return Promise.all(scores.map((s,i)=>sharp(raw.data,{raw:raw.info}).extract({top:Math.ceil((Math.floor(i/W)*h+56)*scale),left:Math.round(i%W*w*scale),width:Math.floor(w*scale),height:Math.floor((h-56)*scale)-1}).resize(82,156,{fit:'fill'}).raw().toBuffer()))
   }
   errors=[]
   await command(scores.map(score=>({score,p:0,t:0})))
   await page.waitForTimeout(150)
   const a=await picture()
   await page.waitForTimeout(160)
   const b=await picture()
   await command(scores.map(()=>({p:.81,t:0})))
   await page.waitForTimeout(70)
   const c=await picture()
   const act=await command(scores.map(()=>({click:true})))
   await page.waitForTimeout(100)
   const d=await picture()
   await command(scores.map(()=>({score:null})))
   const diff=(v,z)=>+(v.reduce((a,y,j)=>a+Math.abs(y-z[j]),0)/v.length).toFixed(6)
   const results=scores.map((s,i)=>({id:s.id,collection:s.collection,rest:diff(a[i],b[i]),travel:diff(b[i],c[i]),action:diff(c[i],d[i]),state:act[i],errors:[...errors]}))
   checks.push(...results)
   for(const row of results)if(row.rest||!row.action||!row.travel||row.errors.length)if(flags++<6)console.log(row)
   done+=scores.length
   if(done%300<T)console.log(done,flags,Math.round((Date.now()-start)/1000))
 }
 async function capture(batch){
    if(interact)return reactions(batch)
    const reports=batch.map(({id})=>({id,layouts:[],issues:[],frames:[]})),scores=batch.map(({id})=>require('./build/scores/'+id.slice(1,3)+'/'+id+'.json'))
    errors=[]
    for(let v=0;v<sizes.length;v++){
      const [w,h]=sizes[v]
      await page.setViewportSize({width:w*W,height:h*H})
      const meta=await command(scores.map(score=>({score,p:0,t:score.duration*.159})))
      if(env.WAIT)await page.waitForTimeout(+env.WAIT)
      const first=await shot()
      let last,action
      if(!v){
        await command(scores.map(s=>({p:.76,t:s.duration*.61})))
        last=await shot()
        action=await command(scores.map(()=>({click:true})))
      }
      const end=await command(scores.map(()=>({score:null})))
      const raws=await Promise.all([first,...(v?[]:[last])].map(f=>sharp(f).removeAlpha().raw().toBuffer({resolveWithObject:true})))
      await Promise.all(reports.map(async(r,i)=>{
         const data=meta[i],unmount=end[i]
         if(data.w!==w||data.h!==h)throw Error('Bad viewport '+data.w+'x'+data.h)
         r.issues.push(...data.issues);delete data.issues
         if(unmount.gl||unmount.raf||unmount.cls>.05)r.issues.push('teardown or shift')
         const region={top:Math.ceil((Math.floor(i/W)*h+56)*scale),left:Math.round(i%W*w*scale),width:Math.floor(w*scale),height:Math.floor((h-56)*scale)-1}
         const crop=n=>sharp(raws[n].data,{raw:raws[n].info}).extract(region)
         const gray=await crop(0).resize(56,32,{fit:'fill'}).greyscale().raw().toBuffer()
         const mean=gray.reduce((x,y)=>x+y,0)/gray.length,spread=Math.sqrt(gray.reduce((x,y)=>x+(y-mean)**2,0)/gray.length)
         if(spread<2)r.issues.push('low contrast')
         r.layouts.push({...data,unmount,spread:+spread.toFixed(3),pixels:hash(gray)})
         const piece=n=>crop(n).resize([172,53,86][v],100,{fit:'contain',background:'#202020'}).png({compressionLevel:1}).toBuffer()
         r.frames.push(await piece(0))
         if(!v){
          r.action=action[i]
          if(!r.action||r.action==='missing')r.issues.push('no action')
          r.frames.push(await piece(1))
          const other=await crop(1).resize(56,32,{fit:'fill'}).greyscale().raw().toBuffer()
          r.delta=+(gray.reduce((s,x,j)=>s+Math.abs(x-other[j]),0)/gray.length).toFixed(5)
          if(!r.delta)r.issues.push('no motion')
          const thumb=await crop(0).webp({quality:82,effort:1}).toBuffer()
          r.preview=hash(thumb)
          fs.writeFileSync(dir('thumb',r.id),thumb)
         }
      }))
    }
    await Promise.all(reports.map(async r=>{
      const strip=await sharp({create:{width:483,height:100,channels:3,background:'#202020'}}).composite(r.frames.map((input,i)=>({input,left:[0,172,344,397][i],top:0}))).webp({quality:74,effort:0}).toBuffer()
      delete r.frames;r.strip=hash(strip)
      r.issues.push(...new Set(errors))
      if(r.issues.length&&flags++<8)console.log(r.id,r.issues.slice(0,3),r.layouts[0]?.unmount)
      fs.writeFileSync(dir('film',r.id),strip)
      fs.writeFileSync(dir('checks',r.id),JSON.stringify(r))
    }))
    done+=reports.length
    if(done%300<T||done<=30)console.log(done,flags,Math.round((Date.now()-start)/1000))
 }
 while(queue.length){
   const batch=queue.splice(0,T)
   if(!page||iterations++%90===89)await open()
   try{await capture(batch)}catch(e){console.log('retry',batch[0].id,String(e).slice(0,160),errors.slice(0,1));await open();await capture(batch)}
 }
 await page?.close()
}
;(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--disable-background-timer-throttling','--disable-renderer-backgrounding','--disable-backgrounding-occluded-windows']})
console.log('Start',queue.length,b.version())
try{await Promise.all(Array.from({length:+env.WORKERS||5},()=>worker(b)))}finally{await b.close()}
if(interact)fs.writeFileSync('audit/'+(env.REPORT||'reactions')+'.json',JSON.stringify(checks))
console.log('finished',done,flags,Math.round((Date.now()-start)/1000))})().catch(e=>{console.error(e);process.exitCode=1})

const fs=require('fs'),path=require('path'),crypto=require('crypto')
const h=__dirname+'/workers/102/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const folder=process.env.QA||'tests102'
fs.mkdirSync(folder,{recursive:true})
const args=process.argv.slice(2)
function hash(id){
 const folder=h+'/src/lib/studies/'+id, sh=crypto.createHash('sha256')
 for(const file of fs.readdirSync(folder).sort())sh.update('FILE:'+file+'\n').update(fs.readFileSync(folder+'/'+file)).update('\n')
 return sh.digest('hex')
}
function setup(){
 window.probe={contextsCreated:0,contexts:[],audio:[],peak:0,fft:0}
 const AC=window.AudioContext
 window.AudioContext=class extends AC{constructor(...a){super(...a);probe.contextsCreated++;probe.audio.push(this)}}
 const raw=HTMLCanvasElement.prototype.getContext
 HTMLCanvasElement.prototype.getContext=function(type,...args){
  const ctx=raw.call(this,type,...args)
  if(ctx&&type.startsWith('webgl')&&!probe.contexts.includes(ctx))probe.contexts.push(ctx)
  return ctx
 }
 const meter=AnalyserNode.prototype.getByteFrequencyData
 AnalyserNode.prototype.getByteFrequencyData=function(arr){
  meter.call(this,arr)
  probe.fft++;probe.peak=Math.max(probe.peak,...arr)
  if(!probe.audio.includes(this.context))probe.audio.push(this.context)
 }
}
const pool=require('./order.json').filter(id=>{
 if(process.env.EXCLUDE==='1'&&/^SFT-..-O[56]/.test(id)&&require('./order.json').includes(id))return false
 if(args.length&&!args.some(s=>id.startsWith(s)))return false
 const file=folder+'/'+id+'.json'
 if(!fs.existsSync(file)||process.env.REDO)return true
 const old=JSON.parse(fs.readFileSync(file))
 return (old.audio && !old.audio.silentOnEntry)||!old.device&&old.device!==null||old.sha!==hash(id)||!!old.errors.length
})
async function runner(b){
 let info;
 while(pool.length){
 const batch=pool.splice(-24)
 const ctx=await b.newContext({viewport:{width:390,height:844},deviceScaleFactor:.5,isMobile:true,hasTouch:true})
 try{
 const p=await ctx.newPage()
 p.setDefaultTimeout(25000)
 await p.addInitScript(setup)
 p.on('pageerror',e=>info.errors.push('page '+e.message))
 p.on('console',e=>{if(e.type()==='error')info.errors.push(e.text().slice(0,200))})
 if(!process.env.URL)await p.route('**/*',r=>{
   const u=new URL(r.request().url())
   if(u.host!=='probe.local')return r.abort()
   if(u.pathname==='/gallery.html')return r.fulfill({contentType:'text/html',body:'<title>Index</title>'})
   let file=h+'/build'+(u.pathname==='/'?'/200.html':u.pathname)
   return fs.existsSync(file)?r.fulfill({path:file}):r.abort()
 })
 for (const id of batch.reverse()){
 const start=Date.now()
 info={id,sha:hash(id),errors:[]}
 try{
 await p.goto((process.env.URL||'http://probe.local/')+'?scene='+id,{waitUntil:'domcontentloaded'})
 const scope=p.locator('[data-study="'+id+'"]')
 await scope.waitFor({state:'attached'})
 await p.evaluate(()=>document.fonts.ready)
 info.device=await p.evaluate(()=>{const g=probe.contexts[0];return g?g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL):null});info.sample=await p.evaluate(async()=>{
   const stamps=[]
   for(let i=0;i<13;i++)stamps.push(await new Promise(requestAnimationFrame))
   const intervals=stamps.slice(1).map((n,i)=>+(n-stamps[i]).toFixed(1))
   const root=document.querySelector('[data-study]')
   return {intervals,heap:performance.memory?.usedJSHeapSize,dom:root.querySelectorAll('*').length,
     buttons:root.querySelectorAll('button').length,inputs:root.querySelectorAll('input,select,textarea').length,
     webgl:probe.contexts.length,overflow:document.documentElement.scrollWidth-innerWidth}
 })
 const before=await scope.textContent()
 const dir='motionframes/'+id
 fs.mkdirSync(dir,{recursive:true})
 info.frames=[]
 async function sample(){
   const stamp=Date.now()
   const png=await p.screenshot({type:'png'})
   fs.writeFileSync(dir+'/'+info.frames.length+'.png',png)
   info.frames.push({ms:stamp-start,sha:crypto.createHash('sha256').update(png).digest('hex')})
 }
 await sample();await p.waitForTimeout(92);await sample();await p.waitForTimeout(115);await sample()
 if(await scope.locator('video').count()){
    info.action='pause film, reveal, resume, reduce'
    await p.waitForFunction(()=>document.querySelector('video').currentTime>.06)
    await scope.locator('button').last().click()
    await p.waitForFunction(()=>document.querySelector('video').paused)
    info.film=await scope.locator('video').evaluate(v=>({duration:v.duration,time:v.currentTime,w:v.videoWidth,h:v.videoHeight}))
    await scope.locator('button').first().click()
    await p.waitForFunction(()=>document.querySelector('[data-study] button').getAttribute('aria-expanded')==='true')
    await scope.locator('button').last().click()
    await p.waitForFunction(()=>!document.querySelector('video').paused)
 }else if(id.startsWith('SFT-02-') && await p.evaluate(()=>document.documentElement.scrollHeight>innerHeight+110)){
    info.action='scroll'
    info.travel=await p.evaluate(()=>{window.scrollTo(0,document.documentElement.scrollHeight*.42);return window.scrollY})
    await p.waitForTimeout(175);info.travel=await p.evaluate(()=>window.scrollY)
 }else if(await scope.locator('input[type=range]:visible').count()){
    info.action='range'
    await scope.locator('input[type=range]:visible').first().press('End')
 }else if(await scope.locator('button:visible:enabled').count()){
    const target=scope.locator('button:visible:enabled').first()
    info.action='tap '+(await target.innerText()).slice(0,36)
    await target.evaluate(e=>e.click())
 }else{
    info.action='pointer'
    await p.mouse.move(109,291);await p.mouse.down();await p.mouse.move(273,369,{steps:4});await p.mouse.up()
 }
 await p.waitForTimeout(50);await sample();await p.waitForTimeout(110);await sample();await p.waitForTimeout(135);await sample()
 if(info.film){
    await p.emulateMedia({reducedMotion:'reduce'})
    await p.waitForFunction(()=>document.querySelector('video').paused)
    info.film.reduced=true
    await p.emulateMedia({reducedMotion:'no-preference'})
 }
 if(await scope.count())info.copyChanged=before!==await scope.textContent()
 await p.evaluate(()=>{for(const dlg of document.querySelectorAll('dialog[open]'))dlg.close();if(document.activeElement instanceof HTMLElement)document.activeElement.blur()})
 await p.setViewportSize({width:768,height:1024})
 await p.waitForTimeout(190)
 info.tabletOverflow=await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 await p.screenshot({path:'tablets/'+id+'.png'})
 await p.setViewportSize({width:390,height:844})
 if(await p.locator('[data-study]').count()) await p.locator('nav[aria-label="Scene controls"] a').evaluate(a=>a.click())
 await p.locator('iframe').waitFor({state:'attached'})
 await p.waitForTimeout(135)
 info.release=await p.evaluate(()=>({gl:probe.contexts.filter(c=>!c.isContextLost()).length,audio:probe.audio.filter(c=>c.state!=='closed').length,heap:performance.memory?.usedJSHeapSize}))
 if(info.release.gl||info.release.audio)info.errors.push('resources retained')
 }catch(e){info.errors.push(e.message.slice(0,400))}
 fs.writeFileSync(folder+'/'+id+'.json',JSON.stringify(info))
 console.log(id,pool.length,Date.now()-start,info.errors)
 }
 } finally{await ctx.close()}
 }
}
;(async()=>{
 await Promise.all(Array.from({length:+(process.env.PROCS||3)},async()=>{
   const b=await chromium.launch({args:['--use-angle=metal','--enable-precise-memory-info','--enable-webgl','--ignore-gpu-blocklist']})
   try{await runner(b)}finally{await b.close()}
 }))
})().catch(e=>{console.error(e);process.exitCode=1})

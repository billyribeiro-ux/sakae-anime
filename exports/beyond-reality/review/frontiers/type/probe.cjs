const fs=require('fs'),crypto=require('crypto')
const {chromium}=require('./probe/node_modules/playwright-core')
const ids=require('./ids.json')
const dir=__dirname+'/probe/build'
const out='type-interactions.json'
const report=fs.existsSync(out)?require('./'+out):{scope:'Supplementary Chromium interactions. At 390×844 controls are clicked. At 768×1024 reduced motion is enabled and controls receive focus and Enter. Both tests inspect console, horizontal overflow and late RAF callbacks after unmount.',entries:{}}
const argv=process.argv.slice(2)
async function run(){
const b=await chromium.launch()
try{
const tasks=ids.filter(id=>!argv.length||argv.some(prefix=>id.startsWith(prefix)))
async function processNext(){
 const page=await b.newPage()
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error') errors.push(m.text())})
 page.setDefaultTimeout(5500)
 await page.route('**/*',route=>{
   const url=new URL(route.request().url())
   if(url.host!=='study.local')return route.abort()
   return route.fulfill({path:dir+(url.pathname==='/'?'/200.html':url.pathname)})
 })
 await page.addInitScript(()=>{
   const raf=window.requestAnimationFrame
   window.count=0
   window.requestAnimationFrame=cb=>raf.call(window,t=>{window.count++;cb(t)})
   window.cls=0
   new PerformanceObserver(list=>{for(const e of list.getEntries()) if(!e.hadRecentInput)window.cls+=e.value}).observe({type:'layout-shift',buffered:true})
 })
 while(tasks.length){
   const id=tasks.shift()
   const key='SFT-'+id.slice(1,3)+'-O'+id.slice(3)
   const hash=crypto.createHash('sha256').update(fs.readFileSync('probe/src/lib/scenes/'+id+'.svelte')).digest('hex')
   const entry={component_sha256:hash}
   for(const reduced of [false,true]){
    errors.length=0
    const row={}
    await page.setViewportSize(reduced?{width:768,height:1024}:{width:390,height:844})
    await page.emulateMedia({reducedMotion:reduced?'reduce':'no-preference'})
    async function hit(el){
       if(reduced){await el.focus();await page.keyboard.press('Enter')}
       else await el.click()
    }
    try {
     await page.goto("http://study.local/?i="+ids.indexOf(id))
     await page.locator('main').waitFor()
     await page.evaluate(()=>document.fonts.ready)
     await page.waitForTimeout(120)
     row.cls=await page.evaluate(()=>window.cls)
     row.overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
     if(reduced){
       row.running=await page.evaluate(()=>document.getAnimations().filter(x=>x.playState==='running').length)
       if(row.running)errors.push('reduced motion animated')
     }
     const buttons=page.locator('main button')
     if(id.startsWith('S02')){
       entry.interaction='Scroll to the second position, then advance to the last position'
       await page.evaluate(()=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*.51))
       await page.waitForFunction(()=>document.querySelector('output').textContent.includes('02 /'))
       row.middle=await page.locator('output').textContent()
       const first=await page.locator('main p').innerText()
       await hit(buttons.first())
       row.branch=await page.locator('main p').innerText()
       if(first===row.branch)errors.push('branch unchanged')
       await hit(buttons.last())
       await page.waitForFunction(()=>document.querySelector('output').textContent.includes('03 /'))
       row.end=await page.locator('output').textContent()
     }else if(id.startsWith('S01') || id.startsWith('S06')){
       entry.interaction='Activate the mechanism then reset its state'
       for(const v of ['true','false']){
         await hit(buttons.first())
         if(await buttons.first().getAttribute('aria-pressed')!==v)errors.push('wrong state')
       }
       row.label=await buttons.first().innerText()
     }else {
       entry.interaction='Open each alternative view and verify current selection and content'
       row.views=[await page.locator('article').innerText()]
       for(let i=1;i<=2;i++){
         await hit(buttons.nth(i))
         if(await buttons.nth(i).getAttribute('aria-pressed')!=='true')errors.push('not selected')
         row.views.push(await page.locator('article').innerText())
       }
       if(new Set(row.views).size!==3)errors.push('same content')
     }
     row.overflow=Math.max(row.overflow,await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth))
     if(row.overflow)errors.push('overflow')
     await page.evaluate(()=>window.postMessage('stop'))
     await page.locator('main').waitFor({state:'detached'})
     await page.waitForTimeout(225)
     const first=await page.evaluate(()=>window.count)
     await page.waitForTimeout(180)
     row.leaks=(await page.evaluate(()=>window.count))-first
     if(row.leaks)errors.push('late frames '+row.leaks)
    }catch(e){errors.push(e.message.slice(0,230))}
    row.errors=[...new Set(errors)]
    entry[reduced?'reduced_motion_tablet':'mobile']=row
    if(errors.length)console.log('ERROR',key,reduced,errors)
   }
   report.entries[key]=entry
   console.log(id)
   fs.writeFileSync(out,JSON.stringify(report,null,2))
 }
 await page.close()
}
await Promise.all(Array.from({length:6},()=>processNext()))
}finally{await b.close()}
}
run()

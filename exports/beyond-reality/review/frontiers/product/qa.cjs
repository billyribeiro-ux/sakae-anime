const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const {chromium}=require('./lab/node_modules/playwright-core')
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const folder='tests';fs.mkdirSync(folder,{recursive:true})
const tests=fs.readdirSync('scenes').filter(id=>id.startsWith('SFT-')&&(!process.argv[2]||process.argv.slice(2).some(s=>id.startsWith(s))))
async function check(page,id,rec){
 const n=Number(id.slice(-2))
 const all=sel=>page.locator(sel), first=sel=>all(sel).first()
 const click=async(sel,k=0)=>all(sel).nth(k).click()
 const content=sel=>first(sel).textContent()
 const pressed=(sel,k)=>all(sel).nth(k).getAttribute('aria-pressed')
 const stage=all('main')
 await stage.waitFor()
 await page.evaluate(()=>document.fonts.ready)
 rec.measure=await page.evaluate(()=>{
   const targets=[...document.querySelectorAll('button,input')].map(b=>b.getBoundingClientRect()).filter(a=>a.width>0)
   const xs=targets.flatMap(r=>[r.width,r.height])
   return {overflow:document.documentElement.scrollWidth-innerWidth,minTarget:Math.min(...xs),cutoff:targets.filter(r=>r.right>innerWidth+1||r.left<-1).length}
 })
 await page.screenshot({path:folder+'/'+id+'.png'})
 const fingerprint=()=>first('figure').evaluate(e=>e.innerHTML.split('').reduce((a,c)=>Math.imul(31,a)+c.charCodeAt(0)|0,0))
 const start=await fingerprint()
 rec.sequence=[start]
 async function changed(){
   const h=await fingerprint()
   assert.notEqual(rec.sequence.at(-1),h)
   rec.sequence.push(h)
 }
 async function drag(selector){
   const hit=first(selector)
   await hit.scrollIntoViewIfNeeded()
   const box=await hit.boundingBox(),x=box.x+box.width*.43,y=box.y+box.height*.55
   await hit.evaluate(el=>{window.samples=[];for(const kind of ['gotpointercapture','lostpointercapture'])el.addEventListener(kind,()=>window.samples.push(kind))})
   await page.mouse.move(x,y)
   await page.mouse.down()
   await page.mouse.move(x+90,y+16,{steps:6})
   await page.mouse.up()
   rec.input=await page.evaluate(()=>window.samples)
   assert.equal(rec.input.length,2)
   await changed()
 }
 const d=Number(id.slice(4,6)), k=Object.keys(require('./quota.json')).indexOf(id)%25+1
 const end=async(i=0)=>{await all('input').nth(i).press('End');await changed()}
 const push=async(i=0)=>{await click('button',i);await changed()}
 const act=async()=>{await click('.go');await changed()}
 const vol=+id.slice(-4,-2)
 async function normal(){
   await page.setViewportSize({width:1440,height:900})
   await page.emulateMedia({reducedMotion:'no-preference'})
   await page.waitForTimeout(65)
 }
 async function steps(sel){
   return page.evaluate(async sel=>{
     const states=new Set()
     for(let i=0;i<11;i++){
       await new Promise(requestAnimationFrame)
       states.add([...document.querySelectorAll(sel)].map(a=>getComputedStyle(a).transform).join(','))
     }
     return states.size
   },sel)
 }
 if(vol===11&&d===7){
   rec.action='Adjust control and play a note, test sound synthesis and sample the gesture animation'
   await first('input').press('End');await push(0);await normal()
   await click('button',2);await changed()
   rec.frames=await steps('.voice')
   await page.waitForFunction(()=>window.peak>0.001,{},{timeout:1400}).catch(()=>{})
   rec.audio=await page.evaluate(()=>({notes:window.notes,stops:window.stops,peak:window.peak}))
   assert.equal(rec.audio.notes,2);assert.equal(rec.audio.stops,2);assert.ok(rec.audio.peak>0.001)
   assert.ok(rec.frames>=2,'animation frames '+rec.frames)
 }else if(vol===11&&d===8){
   const items='figure button'
   if(k<=5){
     rec.action='Swap first and second, undo, rotate and observe FLIP'
     await click(items);await push(1);await click('aside button');await changed();await normal();await click('.go')
   }else if(k<=10){
     rec.action='Move first to right, undo and rotate'
     await click(items);await click('aside button',1);await changed();await click('aside button',2);await changed();await normal();await click('.go')
   }else if(k<=15){
     rec.action='Promote second to front, reset, reverse'
     await push(1);await click('aside button',1);await changed();await normal();await click('.go')
   }else if(k<=20){
     rec.action='Choose second, move to first, then to last'
     await push(1);await click('aside button');await changed();await normal();await click('aside button',1)
   }else{
     rec.action='Demote first, cycle forward and back'
     await push(0);await click('aside button');await changed();await normal();await click('.go')
   }
   rec.frames=await steps(items)
   assert.ok(rec.frames>=2,'FLIP frames '+rec.frames)
 }else if(vol===11&&d===9){
   rec.action='Select product, save to list, close and reopen a different detail with a real View Transition'
   await push(1);await click('.go');assert.match(await content('aside span'),/1 \/ 3/);await push();assert.equal(await all('figure button').count(),3)
   await normal();await click('figure button',2)
   await page.waitForFunction(()=>window.vtFinished>0)
   rec.transitions=await page.evaluate(()=>window.vtFinished)
   assert.equal(await all('figure button').count(),1)
   assert.ok(await first('figure small').isVisible())
 }else if(vol===11&&d===10){
   rec.action='Select a row, change quantity or rank and reset'
   await push(1)
   if(k>5&&k<=10)await end()
   else await act()
   await click('aside button',await all('aside button').count()-1);await changed()
   assert.equal(rec.sequence.at(-1),start)
 }else if(vol===12&&d===7){
   rec.action='Select finish, adjust dimensions, review and return to editing, test finish animation'
   await push(1);await end();await click('.go');assert.ok(await first('output').isVisible())
   await click('.go');await normal();await push(2);rec.frames=await steps('figure svg');assert.ok(rec.frames>=2)
 }else if(vol===12&&d===8){
   rec.action='Capture pointer, flick to rest, reset, use directional button, test live rolling'
   await drag('figure');await act();assert.equal(rec.sequence.at(-1),start);await push(1);await normal();await click('button',0);rec.frames=await steps('figure svg > g:last-child')
   assert.ok(rec.frames>=2)
 }else if(vol===12&&d===10){
   rec.action='Choose a second job, change its allocation and reset'
   await click('section button',1)
   if(k>5&&k<=15||k>20)await first('input').press('Home')
   await click('.go');await changed();assert.match(await content('output'),/\w+/)
   await click('aside button',await all('aside button').count()-1)
   await changed();assert.equal(rec.sequence.at(-1),start)
 }else if(vol===12&&(d===9||d===11)){
   rec.action='Isolate half the traces, extend mapping and re-sample synthetic dataset'
   await push(1);await end();await act();await normal();await click('button',2);rec.frames=await steps('figure g')
   assert.ok(rec.frames>=2)
 }else if(vol===13&&d===7&&n<=25){
   rec.action='Set peak impulse, scatter, step, scatter locally, test running and paused simulation frames'
   await first('input').press('End');await act();await push(2);await click('svg');await changed();await normal()
   await first('.go').click()
   rec.frames=await steps('svg g g')
   assert.ok(rec.frames>=2)
   await click('nav button')
   rec.paused=await steps('svg g g')
   assert.equal(rec.paused,1)
   assert.ok(!/NaN|Infinity/.test(await first('figure').innerHTML()))
 }else if(vol===13&&(d===7||d===8&&n<=20)){
   rec.action='Turn the machine by drag, change damping, wind, reverse and brake'
   await drag('figure svg');await first('input').press('End');await act()
   await normal();await click("button",0);await page.waitForTimeout(78);await changed();await click('button',2);assert.match(await content('output'),/· 0°/)
   const state=await fingerprint();await page.waitForTimeout(81);assert.equal(await fingerprint(),state)
 }else if(vol===13&&d===8){
   rec.action='Drag clip, change radius, swap layers and shift right'
   await drag('svg');await end();await act();await push(2)
 }else if(vol===13&&d===9&&k<=15){
   rec.action='Expand second plate, go home and test GSAP layout animation'
   await push(1);await click('nav button',1);await changed();await normal();await click('.go')
   rec.frames=await steps('figure button')
   assert.ok(rec.frames>=2)
 }else if(vol===13&&d===9){
   rec.action='Open aperture, swap layers, narrow and use a native snapshot transition'
   await end();await act();await push(1);await normal();await click('.go')
   await page.waitForFunction(()=>window.vtFinished>0);await changed()
 }else if(vol===13&&d===10){
   rec.action='Select second analysis record, adjust one input where available, apply action and verify full rollback'
   const body=()=>first('main').innerText()
   const baseline=await body()
   await click('table button',1);assert.notEqual(await body(),baseline)
   if(k>5&&k<=15)await first('input').press('Home')
   const before=await body()
   await click('.go')
   assert.notEqual(await body(),before)
   rec.summary=await body()
   await click('aside button',await all('aside button').count()-1)
   assert.equal(await body(),baseline)
 }else if(vol===14&&d===7&&n<=25){
   rec.action='Choose a pigment and scale, draw one stroke, undo as a unit, add centre and clear, then restore'
   await click('button',2);await first('input').press('End');await drag('svg');await click('nav button');await changed()
   assert.equal(rec.sequence.at(-1),start)
   await act();await click('nav button',1);await changed();await click('nav button',2);await changed();assert.equal(rec.sequence.at(-1),start)
 }else if(vol===14&&d===7){
   rec.action='Drag angular control, nudge to a lock, assert locked and reset'
   await drag('svg')
   for(let i=0;i<14&&await first('.go').isEnabled();i++)await click('.go')
   assert.equal(await content('output'),'Locked');await click('aside button',3);assert.ok(await first('.go').isEnabled())
 }else if(vol===14&&d===8&&n<=20){
   rec.action='Drag to second slot, restart and solve number puzzle with guided moves, verify order'
   const one=all('section button').nth(0),two=all('section button').nth(1)
   await one.scrollIntoViewIfNeeded()
   const a=await one.boundingBox(),b=await two.boundingBox()
   await page.mouse.move(a.x+a.width/2,a.y+a.height/2)
   await page.mouse.down();await page.mouse.move(b.x+b.width/2,b.y+b.height/2,{steps:7});await page.mouse.up()
   await changed();assert.match(await content('output'),/Solved|1/)
   await click('aside button',1)
   for(let i=0;i<9&&await first('.go').isEnabled();i++)await click('.go')
   assert.equal(await content('output'),'Solved')
   rec.numbers=(await all('strong').allTextContents()).map(Number)
   assert.ok(rec.numbers.every((q,i)=>q===i+1))
   await normal();await click('aside button',1);rec.frames=await steps('section button')
   assert.ok(rec.frames>=2)
 }else if(vol===14&&d===8){
   rec.action='Drag route, change the stop and collect then remove a stamp'
   const svg=first('svg');await svg.scrollIntoViewIfNeeded()
   const rect=await svg.boundingBox()
   await page.mouse.move(rect.x+145,rect.y+89);await page.mouse.down();await page.mouse.move(rect.x+145+(k%3===2?-103:103),rect.y+89,{steps:5});await page.mouse.up()
   await changed();await push(1);await act();assert.equal(await pressed('.go',0),'true')
   await act();assert.equal(await pressed('.go',0),'false')
 }else if(vol===14&&d===9){
   rec.action='Stamp, change viewpoint, and verify a native transition'
   await act();await push((k+1)%3);await normal();await click('button',(k+2)%3)
   await page.waitForFunction(()=>window.vtFinished>0);await changed()
 }else if(vol===14&&d===10&&n<=5){
   rec.action='Select destination and test reservation and release to both capacity limits'
   await push((k+1)%3)
   for(let i=0;i<11&&await first('.go').isEnabled();i++)await click('.go')
   assert.ok(await first('.go').isDisabled());await changed()
   for(let i=0;i<11&&await all('button').nth(4).isEnabled();i++)await click('button',4)
   assert.ok(await all('button').nth(4).isDisabled());await changed()
 }else if(vol===14&&d===10){
   rec.action='Choose second finish, maximize units, commit, clear and sample animated switching to third finish'
   await click('section button',1);await changed();await first('input').press('End')
   const state=()=>first('main').innerText()
   const before=await state()
   await click('.go');rec.result=await state()
   assert.notEqual(rec.result,before)
   await click('nav button',1)
   assert.equal(await state(),before)
   await normal();await click('section button',2);rec.frames=await steps('svg')
   assert.ok(rec.frames>=2)
 }else throw Error('pending protocol')
 await page.setViewportSize({width:390,height:844})
 rec.after=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
}
;(async()=>{
 const browser=await chromium.launch()
 try{
 for(const id of tests){
   const hash=sha('lab/src/lib/'+id+'.svelte'),file=folder+'/'+id+'.json'
   if(fs.existsSync(file)&&!process.env.FORCE){
     const row=JSON.parse(fs.readFileSync(file))
     if(row.sha===hash&&!row.errors.length)continue
   }
   const rec={id,sha:hash,viewport:'390x844',motion:'reduce',errors:[]}
   const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:rec.motion})
   try{
      p.setDefaultTimeout(4300)
      p.on('pageerror',err=>rec.errors.push(err.message))
      p.on('console',m=>{if(m.type()==='error')rec.errors.push(m.text().slice(-300))})
      await p.route('**/*',route=>{
        const url=new URL(route.request().url())
        if(url.host!=='preview.local')return route.abort()
        return route.fulfill({path:'lab/build'+(url.pathname==='/'?'/200.html':url.pathname)})
      })
      if(id.startsWith('SFT-09-O11')||id.startsWith('SFT-09-O13')||id.startsWith('SFT-09-O14'))await p.addInitScript(()=>{
        window.vtFinished=0
        const start=document.startViewTransition.bind(document)
        document.startViewTransition=(...args)=>{
           const vt=start(...args)
           vt.finished.then(()=>window.vtFinished++)
           return vt
        }
      })
      if(id.startsWith('SFT-07-O11'))await p.addInitScript(()=>{
         window.notes=0;window.stops=0;window.peak=0
         const start=OscillatorNode.prototype.start,stop=OscillatorNode.prototype.stop,connect=GainNode.prototype.connect
         OscillatorNode.prototype.start=function(...args){window.notes++;return start.apply(this,args)}
         OscillatorNode.prototype.stop=function(...args){window.stops++;return stop.apply(this,args)}
         GainNode.prototype.connect=function(...args){
           const tap=this.context.createAnalyser()
           connect.call(this,tap)
           const buf=new Float32Array(tap.fftSize)
           let frames=0
           const poll=()=>{tap.getFloatTimeDomainData(buf);window.peak=Math.max(window.peak,...buf);if(frames++<36)requestAnimationFrame(poll)}
           poll()
           return connect.apply(this,args)
         }
      })
      await p.goto('http://preview.local/?scene='+id,{waitUntil:'domcontentloaded'})
      await check(p,id,rec)
   }catch(e){rec.errors.push(e.message.slice(0,400))}
   finally{await p.close()}
   fs.writeFileSync(file,JSON.stringify(rec,null,2))
   console.log(id,rec.errors.length,rec.errors[0]||'',rec.measure)
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})


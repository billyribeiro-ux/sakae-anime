const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const base='http://127.0.0.1:4323/',rows=require('./build/current.json')
const chosen=Array.from({length:30},(_,i)=>rows[i*1000+((i+1)*31)%999])
async function test(browser){
 const page=await browser.newPage({viewport:{width:1440,height:900},deviceScaleFactor:1})
 const errors=[],wheel=[],operated=[]
 await page.addInitScript(()=>{
    const old=AnalyserNode.prototype.getByteFrequencyData
    window.peak=0
    AnalyserNode.prototype.getByteFrequencyData=function(b){old.call(this,b);window.peak=Math.max(window.peak,...b)}
 })
 page.setDefaultTimeout(14000)
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 const button=name=>page.getByRole('button',{name,exact:true})
 const ready=async id=>{
    await page.waitForSelector('[data-work="'+id+'"] [data-ready=yes]')
    await page.waitForFunction(()=>+document.querySelector('nav input').value>.24)
 }
 for(const row of chosen){
   await page.goto(base+'?scene='+row.id)
   await ready(row.id)
   await page.mouse.move(684,462)
   await page.waitForTimeout(280)
   const stats=await page.evaluate(()=>{
      window.gaps=[];window.positions=[]
      let last
      function step(t){
        if(last)gaps.push(t-last)
        positions.push(+document.querySelector('nav').dataset.progress)
        last=t
        if(!window.done)requestAnimationFrame(step)
      }
      requestAnimationFrame(step)
      return document.querySelector('canvas[data-compute]')?.dataset.compute
   })
   await page.mouse.wheel(0,1070)
   await page.waitForFunction(()=>+document.querySelector('nav').dataset.progress>.63)
   await page.mouse.wheel(0,-1070)
   await page.waitForFunction(()=>+document.querySelector('nav').dataset.progress<.01&&window.gaps.length>=60)
   const rec=await page.evaluate(()=>{
      window.done=true
      const sorted=gaps.slice().sort((a,b)=>a-b)
      return {frames:sorted.length,median:sorted[Math.floor(sorted.length*.5)],p95:sorted[Math.floor(sorted.length*.95)],max:Math.max(...sorted),distinct:new Set(positions).size}
   })
   assert.ok(rec.distinct>=10)
   wheel.push({id:row.id,category:row.category,...rec,compute:stats})
   await page.locator('[data-action]').click()
   if(row.category==='audio'){
      await button('Listen').click()
      await page.waitForFunction(()=>window.peak>0)
      operated.push({audioPeak:await page.evaluate(()=>window.peak)})
      await button('Mute').click()
   }
   if(row.category==='enterprise'){
     const d=page.waitForEvent('download')
     await button('Save PNG').click()
     const path=await (await d).path(),file=fs.readFileSync(path)
     assert.equal(file.toString('hex',0,8),'89504e470d0a1a0a');operated.push({png:file.length})
   }
   await button('Pause').click()
   const clock=page.locator('nav input'),initial=await clock.inputValue()
   await page.waitForTimeout(120)
   assert.equal(await clock.inputValue(),initial)
   await page.locator('nav .name').click()
   await page.getByLabel('Seek',{exact:true}).fill('4')
   await page.locator('dialog .close').click()
   assert.equal(+await clock.inputValue(),4)
   await button('Play').click()
   if(['fluid','rig','type','scroll','data'].includes(row.category)){
      await button('Next scene').click()
      await page.waitForFunction(id=>document.querySelector('[data-work]')?.dataset.work!==id&&document.querySelector('[data-ready=yes]'),row.id)
      await button('Previous scene').click();await ready(row.id)
   }
   console.log(row.category,rec.median.toFixed(1),rec.p95.toFixed(1),stats||'')
 }
 assert.equal(errors.length,0,errors.join(','))
 fs.writeFileSync('audit/wheel.json',JSON.stringify({browser:browser.version(),viewport:'1440 × 900',scale:1,wheel,operated,errors}))
}
;(async()=>{const b=await chromium.launch({args:['--use-angle=metal']})
try{await test(b)}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

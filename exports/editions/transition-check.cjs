const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs')
const base='http://127.0.0.1:4324/', errors=[], results=[]
;(async()=>{
 const browser=await chromium.launch()
 try{
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
  const p=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'})
  p.setDefaultTimeout(6000)
  p.on('pageerror',e=>errors.push(e.message))
  p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
  await p.goto(base+'transitions.html')
  await p.waitForFunction(()=>document.querySelector('#after').textContent)
  assert.equal(await p.textContent('#play'),'Play')
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth),width)
  for(const id of ['E42501','E45006','E47507','E50002','E52509','E55007','E57503','E00001','E01624','E00425']){
    await p.selectOption('#film',id)
    await p.waitForFunction(id=>document.querySelector('#full').href.endsWith('/'+id+'.html'),id)
  }
  const cuts=await p.locator('#cut option').evaluateAll(opts=>opts.map(o=>o.value))
  assert.equal(cuts.length,26)
  for(const cut of cuts){
   await p.selectOption('#cut',cut)
   const diff=await p.evaluate(()=>{
    const a=document.createElement('canvas');a.width=96;a.height=54
    const c=a.getContext('2d')
    const [before,after]=[...document.querySelectorAll('canvas')].map(source=>{
      c.drawImage(source,0,0,96,54)
      const d=c.getImageData(0,0,96,54).data
      if(new Set(d).size<20)throw Error('Blank comparison')
      return d
    })
    return before.reduce((n,v,i)=>n+Math.abs(v-after[i]),0)
   })
   assert(diff>0,cut)
  }
  await p.click('#play')
  await p.waitForFunction(()=>document.querySelector('input').valueAsNumber>1.65)
  await p.click('#play')
  await p.selectOption('#cut','iris')
  await p.fill('input','1.5')
  await p.screenshot({path:'audit/transition-'+width+'.jpg',fullPage:true})
  await p.emulateMedia({reducedMotion:'no-preference'})
  await p.goto(base+'projects/00/E00425.html')
  await p.fill('#timeline','6.2')
  await p.click('#name')
  assert.equal(await p.inputValue('#transitions'),'soft')
  const frame=()=>p.evaluate(()=>document.querySelector('#screen').toDataURL())
  const soft=await frame()
  await p.selectOption('#transitions','original')
  assert(soft!==await frame())
  await p.click('#close')
  await p.goto(base+'projects/00/E00001.html')
  assert.equal(await p.inputValue('#transitions'),'original')
  await p.click('#name')
  await p.selectOption('#transitions','soft')
  await p.reload()
  assert.equal(await p.inputValue('#transitions'),'soft')
  await p.fill('#timeline','1')
  await p.mouse.move(width/2,height/2)
  for(const [delta,t] of [[300,4.6],[-150,2.8]]){
    await p.mouse.wheel(0,delta)
    await p.waitForFunction(t=>Math.abs(document.querySelector('#timeline').valueAsNumber-t)<.002,t)
  }
  await p.goto(require('node:url').pathToFileURL(process.cwd()+'/build/projects/60/E60000.html').href)
  await p.waitForSelector('#screen[data-ready=yes]')
  await p.click('#name')
  assert.equal(await p.inputValue('#transitions'),'soft')
  await p.selectOption('#transitions','original')
  await p.selectOption('#transitions','soft')
  await p.close()
  results.push({width,height,cuts,remembered:true,wheel:true,offline:true})
  console.log(width,'ok')
 }
 assert.deepEqual(errors,[])
 fs.writeFileSync('audit/transition-ui.json',JSON.stringify({results,errors}))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

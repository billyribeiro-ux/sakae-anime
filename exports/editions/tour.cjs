const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict'),path=require('node:path')
const all=require('./build/index.json'),base='http://127.0.0.1:4324/',errors=[]
;(async()=>{
 const b=await chromium.launch()
 try{
 const page=await b.newPage({viewport:{width:1440,height:900}})
 page.setDefaultTimeout(30000)
 function watch(p){
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 }
 watch(page)
 await page.goto(base)
 await page.waitForSelector('article')
 await page.evaluate(()=>document.fonts.ready)
 const btn=s=>page.getByRole('button',{name:s,exact:true})
 const fit=async p=>assert.deepEqual(await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,...[...document.querySelectorAll('button,a,input,select')].filter(e=>{const {width,height}=e.getBoundingClientRect();return width*height>0&&(width<43.95||height<43.95)}).map(e=>e.outerHTML.slice(0,75))]),[0])
 for(const [width,height] of [[1440,900],[390,844],[768,1024]]){
   await page.setViewportSize({width,height})
   await page.waitForTimeout(360)
   await page.screenshot({path:'audit/gallery'+width+'.jpg',quality:92})
   await fit(page)
 }
 await page.setViewportSize({width:1440,height:900})
 const collection=page.getByLabel('Collection',{exact:true})
 assert.equal(await collection.inputValue(),'new')
 assert.equal(await page.locator('footer option').count(),834)
 await collection.selectOption('third')
 assert.equal(await page.locator('footer option').count(),834)
 await collection.selectOption('archive')
 assert.equal(await page.locator('footer option').count(),1667)
 await collection.selectOption('first')
 assert.equal(await page.locator('footer option').count(),417)
 await collection.selectOption('all')
 assert.equal(await page.locator('footer option').count(),2500)
 await btn('Filmstrip view').click()
 await page.waitForSelector('article img[src^="/strips"]')
 await btn('Grid view').click()
 for(const label of ['Cinema','Spatial','Interactive','Illustration','Print','Geology','Mechanics','Theatre','Kitchen','Athletics','Charts','Puzzles','Textiles','Couture','Interiors','Concert','Rail','Ocean','Botany','Orbit','Metropolis','Kites','Aviary','Regatta']){
    await btn(label).click()
    assert.equal(await page.locator('footer option').count(),105)
 }
 await btn('All projects').click()
 await page.getByRole('searchbox').fill('E60000')
 await btn('Save E60000').click()
 await page.locator('header .side button').last().click()
 assert.equal(await page.locator('article').count(),1)
 await page.locator('.details').first().click()
 await page.waitForSelector('dialog[open]')
 const [d]=await Promise.all([page.waitForEvent('download'),page.locator('dialog[open] [download]').first().click()])
 const name=path.resolve('audit/download.html')
 await d.saveAs(name)
 assert.deepEqual(fs.readFileSync(name),fs.readFileSync('build/projects/60/E60000.html'))
 await page.locator('dialog[open] button').first().click()
 await page.locator('header .side button').last().click()
 await page.getByLabel('Series',{exact:true}).selectOption({index:1})
 assert.ok(await page.locator('article').count()>0)
 await btn('All projects').click()
 if(await btn('Visual range').count()){
  await btn('Visual range').click()
  console.log('range',await page.locator('.modes small').innerText())
  await btn('Visual range').click()
 }
 if(await btn('Distinct openings').count()){
  await btn('Distinct openings').click()
  const n=Object.values(require('./build/similar.json')).filter(a=>a[3]<=.85).length
  assert.equal(await page.locator('.modes small').innerText(),n.toLocaleString('en-US')+' results')
  await btn('Distinct openings').click()
 }
 const links=await page.evaluate(async()=>{
    const select=document.querySelector('footer select'),a=[]
    for(let i=0;i<select.options.length;i++){
      select.value=String(i);select.dispatchEvent(new Event('change',{bubbles:true}))
      await new Promise(r=>requestAnimationFrame(r))
      for(const el of document.querySelectorAll('article a'))a.push(el.getAttribute('href'))
    }
    return a
 })
 assert.deepEqual(links,all.map(([id])=>'/projects/'+id.slice(1,3)+'/'+id+'.html'))
 console.log('all project links',links.length)
 const samples=[]
 for(const [i,[id]] of all.slice(0,8).concat([['download']]).entries()){
   const p=await b.newPage({viewport:{width:1440,height:900}});watch(p)
   await p.goto(i===8?'file://'+name:base+links[i])
   await p.waitForSelector('canvas[data-ready=yes]')
   await p.locator('#play').click()
   await p.locator('#next').click()
   const scene=()=>p.locator('canvas').getAttribute('data-scene')
   assert.equal(await scene(),'1')
   await p.locator('#prev').click()
   await p.locator('#timeline').fill('2.2')
   await p.locator('#act').click()
   await p.mouse.move(1010,495)
   await p.mouse.wheel(0,1070)
   await p.waitForFunction(()=>+document.querySelector('#timeline').value>13)
   await p.locator('#name').click();await p.locator('#chapters button').last().click()
   await p.locator('#play').click()
   for(const [width,height] of [[1440,900],[390,844],[768,1024]]){
     await p.setViewportSize({width,height})
     await p.waitForTimeout(180);await fit(p)
     await p.screenshot({path:'audit/'+id+'-'+width+'.jpg',quality:90})
   }
   samples.push(id);await p.close()
 }
 assert.deepEqual(errors,[])
 fs.writeFileSync('audit/tour.json',JSON.stringify({links:links.length,unique:new Set(links).size,samples,errors}))
 }finally{await b.close()}
})().catch(e=>{console.error(e,errors.slice(0,4));process.exitCode=1})

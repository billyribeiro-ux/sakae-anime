const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require("node:assert/strict")
;(async()=>{
 const browser=await chromium.launch()
 const page=await browser.newPage()
 const errors=[],data=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 try{
 for (const [route,id] of [['coverage.html','coverage'],['?batch=third','third'],['?batch=archive','archive'],['?batch=new&opening=1','distinct'],['?batch=all&range=1','range'],['?batch=second','second'],['?batch=previous','previous'],['tyenn.html','compare'],['downloads.html','files'],['?batch=first','first'],['?batch=all','all'],['?batch=new','new'],['?division=cinema&q=Tyenn%20Castaway%20rings','tyenn']]){
 await page.goto('http://127.0.0.1:4324/'+route,{waitUntil:'networkidle'})
 if(['distinct','range'].includes(id)){
 const sims=require('./build/similar.json')
 const n=Object.entries(sims).filter(([key,v])=>id==='distinct'?(key>'E40000'&&v[3]<=.85):v[1]<=.85).length
 assert.equal(await page.locator('.modes small').textContent(),n.toLocaleString('en-US')+' results')
 }
 if (id==='tyenn')assert.equal(await page.getByRole("link",{name:"Play Tyenn · The Castaway in Rings",exact:true}).getAttribute('href'),'/projects/00/E00425.html')
 if(['first','second','third','new','previous','archive','all'].includes(id)){
  const counts=await page.locator('.totals b').allTextContents()
  assert.deepEqual(counts,({new:['20,000','99,878'],third:['20,000','102,484'],archive:['40,000','201,735'],first:['10,000','49,164'],second:['10,000','50,087'],previous:['20,000','99,251'],all:['60,000','301,613']})[id])
 }
 for (const [width,height]of [[390,844],[768,1024],[1440,900]]){
 await page.setViewportSize({width,height})
 if(id==='compare')await page.locator('#layout').selectOption(String(width))
 await page.waitForTimeout(110)
 const overflow=await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth)
 data.push({id,width,overflow});assert.equal(overflow,0)
 if(id==='coverage'||id==='compare'||id==='new'||id==='files')await page.screenshot({path:'audit/'+id+width+'.jpg',quality:91})
 }
 }
 assert.deepEqual(errors,[])
 console.log('views checked',data.length)
 fs.writeFileSync('audit/views.json',JSON.stringify({data,errors}))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

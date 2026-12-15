const assert=require('node:assert/strict')
const {chromium}=require('./workers/102/verifiers/harness/node_modules/playwright-core')
;(async()=>{
 const b=await chromium.launch()
 try{for(const [width,height] of [[1440,900],[390,844],[768,1024]]){
 const page=await b.newPage({viewport:{width,height}})
 page.on('pageerror',e=>console.log(e.message))
 const r=await page.goto('http://127.0.0.1:4320/frontiers/preview.html')
 console.log(r.status(),await page.title())
 await page.waitForFunction(()=>document.querySelector('img')?.naturalWidth>0,null,{timeout:6500})
 await page.screenshot({path:'preview'+width+'.png'})
 for(const [mode,w] of [['motion',1195],['tablet',384],['desktop',1024],['phone',390]]){
   await page.locator('#format').selectOption(mode)
   await page.waitForFunction(w=>document.querySelector('img')?.naturalWidth===w,w)
   assert.equal(await page.locator('figure').count(),1600)
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
   if(mode==='motion')await page.screenshot({path:'strips'+width+'.png'})
 }
 await page.waitForFunction(()=>document.querySelector('img')?.naturalWidth===390)
 console.log(width,await page.evaluate(()=>[document.querySelectorAll('figure').length,document.documentElement.scrollWidth-innerWidth]))
 await page.close()
 }}finally{await b.close()}
})()

const assert=require('node:assert/strict')
const fs=require('fs'), {chromium}=require('./workers/101/verifiers/harness/node_modules/playwright-core')
const build=__dirname+'/workers/101/verifiers/harness/build'
const root='/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site'
const rows=require('./records.json').map(([r])=>r)
const prefix='http://staging.local/'
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=metal']})
 try{
 for(const width of [390,1440,768]){
 const p=await b.newPage({viewport:{width,height:width===390?844:width===1440?900:1024}})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await p.route('**/*',r=>{
   const u=new URL(r.request().url())
   if(u.host!=='staging.local')return r.abort()
   const url=u.pathname
   const f=url==='/'?build+'/200.html':url==='/gallery.html'?__dirname+'/ready.html':url.startsWith('/_app/')?build+url:root+url
   return fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:204})
 })
 p.setDefaultTimeout(25000)
 await p.goto(prefix+'?dept=14&style=4')
 const g=p.frameLocator('iframe')
 const count=()=>g.locator('#grid').evaluate(e=>e.querySelectorAll('article:not([hidden])').length)
 await g.locator('#grid article').last().waitFor({state:'attached'})
 assert.equal(await count(),40)
 console.log(width,'matrix deep link passed')
 await p.waitForTimeout(400)
 await p.screenshot({path:'draft-'+width+'.png'})
 await g.locator('#clear').click()
 assert.equal(await count(),4800)
 for(const sel of ['#dept','#world','#tech']){
  const choices=await g.locator(sel).evaluate(e=>Array.from(e.options,o=>o.value))
  await g.locator(sel).selectOption(choices[1])
  console.log(sel,choices.length-1,choices[1],await count())
  await g.locator('#clear').click()
 }
 assert.equal(await g.locator('body').evaluate(e=>e.scrollWidth-innerWidth),0)
 await g.locator('#volume').selectOption('14')
 assert.equal(await count(),1600)
 await g.locator('input').fill('SFT-09-O1466')
 await g.locator('#grid article:not([hidden]) a').click()
 await p.waitForFunction(()=>document.querySelector('video')?.currentTime>.1)
 await p.keyboard.press('Escape')
 await g.locator('#grid article').last().waitFor({state:'attached'})
 console.log(width,'return',await count(),errors.slice(0,4))
 await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

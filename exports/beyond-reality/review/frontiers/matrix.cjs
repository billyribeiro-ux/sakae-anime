const assert=require('node:assert/strict')
const fs=require('fs'), {chromium}=require('./workers/101/verifiers/harness/node_modules/playwright-core')
const root='/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site'
const data=require('./balance.json')
const live=process.argv.includes('live')
const prefix=live?'http://127.0.0.1:4320/':'http://staging.local/'
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=metal']})
 try{
 for(const width of [390,1440,768]){
 const p=await b.newPage({viewport:{width,height:width===390?844:width===1440?900:1024},deviceScaleFactor:1})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 if(!live)await p.route('**/*',r=>{
   const u=new URL(r.request().url())
   if(u.host!=='staging.local')return r.abort()
   const f=u.pathname.startsWith('/frontiers/')?__dirname+'/'+u.pathname.slice(11):root+u.pathname
   return fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404})
 })
 p.setDefaultTimeout(18000)
 await p.goto(prefix+'frontiers/evidence.html')
 await p.locator('.active .cell').first().waitFor()
 await p.evaluate(()=>document.fonts.ready)
 await p.screenshot({path:'matrix'+width+'.png'})
 for(const [mode,sum] of [['before',3200],['new',1600],['after',4800]]){
   await p.locator('[data-phase='+mode+']').click()
   const report=await p.evaluate(()=>[document.documentElement.scrollWidth-innerWidth,document.querySelectorAll('.cell').length,Array.from(document.querySelectorAll('.cell')).reduce((s,b)=>s+Number(b.textContent),0),document.querySelectorAll('.entry').length])
   console.log(width,mode,report)
   assert.deepEqual(report,[0,120,sum,data.methods.length])
 }
 await p.locator('input').fill('instancing')
 assert.equal(await p.locator('.entry').count(),2)
 await p.locator('input').fill('')
 for (const [id,rows] of Object.entries(data.by_department)){
    await p.locator('#techdept').selectOption(id)
    assert.equal(await p.locator('.entry').count(),rows.length)
    assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
    assert((await p.locator('.entry a').first().getAttribute('href')).includes('&dept='+id))
 }
 if(live){
  await p.locator('.active .cell').first().click()
  const g=p.frameLocator('iframe')
  await g.locator('#grid article').last().waitFor({state:'attached'})
  assert.equal(await g.locator('#grid article:not([hidden])').count(),40)
  await p.goto(prefix+'frontiers/collections.html')
  await p.locator('article').last().waitFor()
  assert.equal(await p.locator('article').count(),64)
  assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
  await p.locator('article a:last-child').first().click()
  await g.locator('#grid article').last().waitFor({state:'attached'})
  assert.equal(await g.locator('#grid article:not([hidden])').count(),25)
 }
 assert.deepEqual(errors,[])
 await p.close()
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

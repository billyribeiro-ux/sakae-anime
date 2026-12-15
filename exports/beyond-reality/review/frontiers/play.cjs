const fs=require('fs'), assert=require('node:assert/strict')
const h=__dirname+'/workers/101/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const stage=process.argv.includes('stage')
const url=stage?'http://stage.local/':'http://127.0.0.1:4320/'
const rows=require('./records.json').map(([r])=>r.id)
const test=Number(process.env.TEST||4800)
const start=Date.now()
const batches=[]
for(let i=0;i<test;i+=50)batches.push(i)
const status={}
async function worker(b){
 while(batches.length){
  const from=batches.shift()
  let page,rec
  async function open(){
   page=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:.5,reducedMotion:'reduce'})
   page.setDefaultTimeout(8500)
   page.on('pageerror',e=>rec.errors.push(e.message.slice(0,160)))
   page.on('console',e=>{if(e.type()==='error')rec.errors.push(e.text().slice(0,160))})
   page.on('response',r=>{if(r.status()>=400)rec.errors.push(r.url())})
   if(stage)await page.route('**/*',r=>{
     const u=new URL(r.request().url())
     if(u.host!=='stage.local')return r.abort()
     const f=h+'/build'+(u.pathname==='/'?'/200.html':u.pathname)
     return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
   })
  }
  for(let i=from;i<Math.min(from+50,test);i++){
   const id=rows[i]
   rec={errors:[]};status[id]=rec
   try{
    if(!page){
      await open()
      await page.goto(url+'?scene='+id,{waitUntil:'domcontentloaded'})
    }else await page.locator('[aria-label="Next scene"]').evaluate(e=>e.click())
    rec.nodes=await page.evaluate(async(id)=>{
      const start=performance.now()
      let card
      while(!(card=document.querySelector('[data-study="'+id+'"]'))){
       if(performance.now()-start>7000)throw new Error('Failed to mount '+id+' / '+document.title)
       await new Promise(requestAnimationFrame)
      }
      await document.fonts.ready
      await new Promise(requestAnimationFrame)
      return card.querySelectorAll('*').length
    },id)
    if(!rec.nodes)rec.errors.push('empty')
   }catch(e){
     rec.errors.push(String(e.message).slice(0,230))
     if(page)await page.close()
     page=null
   }
   if(rec.errors.length)console.log(id,rec.errors)
  }
  if(page)await page.close()
  console.log(from,Object.keys(status).length,Date.now()-start)
 }
}
;(async()=>{
 const browser=await chromium.launch({args:['--use-angle=metal']})
 try{
  await Promise.all(Array.from({length:Number(process.env.WORKERS||4)},()=>worker(browser)))
  fs.writeFileSync(stage?'mounted-test.json':'mounted.json',JSON.stringify({method:'Headless Chromium at 1440×900 and 0.5 device scale, reduced motion. Direct entry every 50 scenes, then consecutive Next actions. Check component mount, descendants and browser errors. This short smoke test does not exercise interactions.',entries:status},null,1))
  assert.equal(Object.keys(status).length,test)
  assert(Object.values(status).every(r=>!r.errors.length))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})


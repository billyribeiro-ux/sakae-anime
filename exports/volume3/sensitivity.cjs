const {chromium}=require('playwright-core'),fs=require('node:fs'),path=require('node:path')
const modules='./node_modules/.pnpm',sharp=require(path.resolve(modules,fs.readdirSync(modules).find(s=>s.startsWith('sharp@')),'node_modules/sharp'))
sharp.cache(false);sharp.concurrency(1)
const rows=require('./static/index.json'),seen=new Set(),list=rows.filter(s=>!seen.has(s.collection)&&seen.add(s.collection))
async function run(b,results){
 const page=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:.65,reducedMotion:'reduce'})
 page.setDefaultTimeout(10000)
 const errors=[]
 page.on('pageerror',e=>errors.push(e.message))
 page.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await page.goto('http://127.0.0.1:4322/?proof=1')
 await page.waitForSelector('[data-ready=true]')
 await page.evaluate(()=>Promise.all(['16px Beyond','italic 16px Fair','16px Fair'].map(v=>document.fonts.load(v))))
 const shot=async()=>sharp(await page.screenshot({type:'png'})).resize(130,281).removeAlpha().raw().toBuffer()
 const diff=(a,b)=>a.reduce((sum,v,j)=>sum+Math.abs(v-b[j]),0)/a.length
 while(list.length){
   const r=list.shift(),id=r.id,work=require('./static/scores/'+id.slice(1,3)+'/'+id+'.json')
   errors.length=0
   await page.evaluate(work=>window.postMessage({work,folio:1,t:0,p:0},location.origin),work)
   await page.waitForSelector('[data-work="'+id+'"] [data-ready=yes]')
   await page.waitForTimeout(180)
   const a=await shot()
   await page.waitForTimeout(210)
   const b=await shot()
   await page.evaluate(()=>window.postMessage({folio:1,t:0,p:.8},location.origin))
   await page.waitForTimeout(100)
   const c=await shot()
   const rec={id,collection:r.collection,rest:diff(a,b),scroll:diff(b,c),errors:[...errors]}
   if(rec.rest||rec.errors.length||!rec.scroll)console.log(rec)
   results.push(rec)
 }
 await page.close()
}
;(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
try{const results=[];await Promise.all(Array.from({length:6},()=>run(b,results)));fs.writeFileSync('reduced.json',JSON.stringify(results));console.log('collection samples',results.length,'peak change at rest',Math.max(...results.map(r=>r.rest)),'min scroll response',Math.min(...results.map(r=>r.scroll)))}
finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

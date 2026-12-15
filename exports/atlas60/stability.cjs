const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const queue=require('./audit/reactions.json').filter(x=>x.rest>0)
const rows=[],errors=[]
async function inspect(b){
 const page=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 page.on('pageerror',e=>errors.push(e.message))
 await page.goto('http://127.0.0.1:4323/?proof=1')
 await page.waitForSelector('[data-ready=true]')
 while(queue.length){
    const {id}=queue.shift(),score=require('./build/scores/'+id.slice(1,3)+'/'+id+'.json')
    await page.evaluate(score=>window.postMessage({folio:1,work:score,p:0,t:0},location.origin),score)
    await page.waitForSelector('[data-work="'+id+'"] [data-ready=yes]')
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(530)
    const a=await page.screenshot()
    await page.waitForTimeout(220)
    const c=await page.screenshot()
    rows.push({id,stable:a.equals(c)})
    if(!a.equals(c)){console.log('change',id);if(!fs.existsSync('audit/rest-a.png')){fs.writeFileSync('audit/rest-a.png',a);fs.writeFileSync('audit/rest-b.png',c)}}
 }
 await page.close()
}
;(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
try{await Promise.all(Array.from({length:6},()=>inspect(b)));console.log(rows.length,rows.filter(x=>x.stable).length,errors);fs.writeFileSync('audit/rest.json',JSON.stringify(rows));assert.equal(errors.length,0)}
finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

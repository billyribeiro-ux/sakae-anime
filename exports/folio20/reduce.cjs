const path=require('node:path'),fs=require('node:fs')
const modules='./node_modules/.pnpm',sharp=require(path.resolve(modules,fs.readdirSync(modules).find(s=>s.startsWith('sharp@')),'node_modules/sharp'))
const {chromium}=require('playwright-core')
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=metal']})
 try{
 const studies=[...new Map(require('./build/index.json').map(r=>[r.collection,r])).values()]
 const results=[],errors=[]
 await Promise.all(Array.from({length:7},async()=>{
 const p=await b.newPage({viewport:{width:390,height:844},deviceScaleFactor:.5,reducedMotion:'reduce'})
 p.on('pageerror',e=>errors.push(e.message))
 await p.goto('http://127.0.0.1:4321/?proof=1')
 await p.waitForSelector('[data-ready=true]')
 while(studies.length){
 const s=studies.shift(),w=require('./static/scenes/'+s.id+'.json')
 await p.evaluate(work=>window.postMessage({folio:1,work,p:0},location.origin),w)
 await p.locator('[data-work="'+s.id+'"]').waitFor()
 await p.evaluate(async()=>{await document.fonts.ready;await Promise.all([...document.images].map(e=>e.decode().catch(()=>{}))) });await p.waitForTimeout(1350)
 const a=await p.screenshot()
 await p.waitForTimeout(300)
 const c=await p.screenshot()
 const aa=await sharp(a).raw().toBuffer(),cc=await sharp(c).raw().toBuffer()
 const diff=aa.reduce((x,n,i)=>x+Math.abs(n-cc[i]),0)/aa.length
 if(diff>0){fs.writeFileSync('checks/'+s.id+'-1.png',a);fs.writeFileSync('checks/'+s.id+'-2.png',c)}
 results.push({id:s.id,collection:s.collection,stable:diff===0,diff})
 }
 await p.close()
 }))
 console.log('total',results.length,'errors',errors,'changing',results.filter(x=>!x.stable))
 require('node:fs').writeFileSync('reduce.json',JSON.stringify({results,errors}))
 }finally{await b.close()}
})()

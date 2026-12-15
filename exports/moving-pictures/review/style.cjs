const fs=require('fs'),crypto=require('crypto')
const h=__dirname+'/workers/102/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const entries=fs.existsSync('style.json')?require('./style.json').entries:{}
const pool=require('./artorder.json').filter(id=>{
 const raw=fs.readFileSync(h+'/src/lib/studies/'+id+'/CandidateScene.svelte','utf8')
 const family=raw.match(/h1\{[^}]*?font(?:-family)?:[^;]*?'([^']+)'/)?.[1]
 if(!family)return false
 const sha=crypto.createHash('sha256').update(raw).digest('hex')
 if(entries[id]?.sha===sha && entries[id]?.tests?.length===3 && entries[id].tests.every(r=>r.ok))return false
 entries[id]={family,sha,tests:[]}
 return true
})
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage({reducedMotion:'reduce'})
 await p.route('**/*',r=>{
   const u=new URL(r.request().url()),file=h+'/build'+(u.pathname==='/'?'/200.html':u.pathname)
   return u.host==='probe.local'&&fs.existsSync(file)?r.fulfill({path:file}):r.abort()
 })
 if(pool.length){
 await p.goto('http://probe.local/?scene='+pool[0]+'&list=1&from=0')
 await p.evaluate(ids=>sessionStorage.setItem('queue0',JSON.stringify(ids)),pool)
 for(let i=0;i<pool.length;i++){
   const id=pool[i]
   if(i)await p.keyboard.press('ArrowRight')
   const title=p.locator('[data-study="'+id+'"] h1').first()
   await title.waitFor()
   const rec=entries[id]
   for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
     await p.setViewportSize({width,height})
     const test=await title.evaluate(async(el,fam)=>{
       el.getBoundingClientRect()
       await document.fonts.ready
       const style=getComputedStyle(el)
       const range=document.createRange()
       range.selectNodeContents(el)
       const {left,right,top,bottom}=range.getBoundingClientRect()
       const loaded=Array.from(document.fonts).some(f=>f.family.includes(fam)&&f.status==='loaded')
       return {width:innerWidth,height:innerHeight,font:style.fontFamily,size:style.fontSize,loaded,left,right,top,bottom,ok:loaded&&style.fontFamily.includes(fam)&&left>=-1&&right<=innerWidth+1&&top>=-1&&bottom<=innerHeight+1}
     },rec.family)
     rec.tests.push(test)
     if(!test.ok)console.log(id,JSON.stringify(test))
   }
   if(i%25===0){console.log(i,'of',pool.length);fs.writeFileSync('style.json',JSON.stringify({entries}))}
 }
 }
 fs.writeFileSync('style.json',JSON.stringify({entries}))
 console.log('tested',Object.keys(entries).length)
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

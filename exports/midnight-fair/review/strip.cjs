const fs=require('fs'),assert=require('node:assert/strict'),crypto=require('crypto')
const h=__dirname+'/workers/100/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const motion=require('./motion.json')
;(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']})
 const samples=[]
 try{
 for(const [id,metrics] of Object.entries(motion.entries)){
 if(metrics.changed_pct>0)continue
 const p=await b.newPage({viewport:{width:1440,height:900}})
 const errors=[]
 p.on('pageerror',err=>errors.push(err.message))
 await p.route('**/*',r=>{
   const u=new URL(r.request().url())
   const f=h+'/build'+(u.pathname==='/'?'/200.html':u.pathname)
   return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
 })
 await p.goto('http://probe.local/?scene='+id)
 const svg=p.locator('[data-study] svg').first()
 await svg.waitFor()
 await p.evaluate(()=>document.fonts.ready)
 const clip=await svg.boundingBox()
 if(id.startsWith('SFT-08'))await p.locator('button.go').click()
 const frames=[],t=Date.now()
 for(let i=0;i<10;i++){
   const png=await p.screenshot({clip})
   const sha=crypto.createHash('sha256').update(png).digest('hex')
   frames.push({ms:Date.now()-t,sha})
   const dir='strips/'+id
   fs.mkdirSync(dir,{recursive:true})
   fs.writeFileSync(dir+'/'+i+'.png',png)
   await p.waitForTimeout(115)
 }
 const distinct=new Set(frames.map(r=>r.sha)).size
 console.log(id,distinct,errors)
 assert(distinct>1&&!errors.length)
 samples.push({id,distinct,frames})
 await p.close()
 }
 fs.writeFileSync('followup.json',JSON.stringify({method:'Ten screenshots of the SVG region in Chromium at 1440×900. Lily Hop was activated with Leap. The two puppets played on entry. Each PNG is hashed with SHA-256.',samples},null,2))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

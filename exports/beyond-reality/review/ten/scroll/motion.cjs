const fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require('./app/node_modules/playwright-core')
const rows=require('../manifest.json').filter(r=>r.scroll)
const chosen=[...new Set(rows.map(r=>r.team))].map(t=>rows.find(r=>r.team===t&&(!t.startsWith('product')||r.id.startsWith('SFT-09'))))
const mode=process.argv[2],stage=mode==='stage'
async function test(b,width,height){
 const p=await b.newPage({viewport:{width,height},deviceScaleFactor:.75})
 const errors=[],out=[]
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('pageerror',m=>errors.push(String(m)))
 if(stage)await p.route('**/*',r=>{
   const u=new URL(r.request().url()),f=__dirname+'/app/build'+(u.pathname==='/'?'/200.html':u.pathname)
   return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
 })
 for(const r of chosen){
   await p.goto((stage?'http://stage.local/':'http://127.0.0.1:4320/')+'?scene='+r.id)
   await p.locator('[data-study]').waitFor({state:'attached'})
   const trace=async()=>p.evaluate(async()=>{
     await document.fonts.ready
     const el=document.querySelector('.progress,.studio,.folio-press,.folio-impression,section.print')
     const root=document.querySelector('[data-study] section')
     function value(){
       if(el?.classList.contains('progress'))return Number(el.style.transform.match(/scaleX\(([^)]+)\)/)?.[1])
       return Number(el?el.style.getPropertyValue('--progress'):root.style.getPropertyValue('--fill'))
     }
     const frame=()=>new Promise(requestAnimationFrame)
     await frame();await frame()
     const distance=document.documentElement.scrollHeight-innerHeight
     const result=[]
     for(const ratio of [.37,.09]){
       const base=value(),frames=[[0,base]],start=performance.now()
       scrollTo(0,distance*ratio)
       do{await frame();frames.push([Math.round(performance.now()-start),value()])}while(performance.now()-start<590)
       const end=frames.at(-1)[1],step=Math.max(...frames.slice(1).map((v,i)=>Math.abs(v[1]-frames[i][1])))
       const monotone=frames.slice(1).every((v,i)=>(v[1]-frames[i][1])*(end-base)>=-1e-7)
       const settle=frames.find(v=>Math.abs(end-v[1])<Math.abs(end-base)*.05)?.[0]
       result.push({frames,step,settle,monotone,end})
     }
     return result
   })
   const normal=await trace()
   await p.emulateMedia({reducedMotion:'reduce'});await p.evaluate(()=>window.scrollTo(0,0));await p.waitForTimeout(65)
   const reduced=await trace()
   await p.emulateMedia({reducedMotion:'no-preference'})
   console.log(width,r.team,normal.map(x=>[x.step.toFixed(3),x.settle,x.end.toFixed(3)]),reduced[0].step.toFixed(3))
   out.push({id:r.id,team:r.team,normal,reduced})
 }
 await p.close()
 fs.writeFileSync(__dirname+'/'+mode+width+'.json',JSON.stringify({out,errors}))
 assert.deepEqual(errors,[])
}
;(async()=>{const b=await chromium.launch({args:['--use-angle=metal']});try{await Promise.all([test(b,390,844),test(b,1440,900)])}finally{await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

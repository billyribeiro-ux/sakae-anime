const fs=require('fs'),assert=require('node:assert/strict')
const h=__dirname+'/workers/101/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const ids=require('./picks.json')
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=metal','--enable-precise-memory-info']})
 try{
 const rows=[]
 for(const id of ids){
   const p=await b.newPage({viewport:{width:1440,height:900}})
   const errors=[]
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
   p.on('pageerror',e=>errors.push(e.message))
   await p.goto('http://127.0.0.1:4320/?scene='+id)
   await p.locator('[data-study]').waitFor({state:'attached'})
   await p.evaluate(()=>document.fonts.ready)
   if(id.includes('02-'))await p.evaluate(()=>window.scrollTo({top:innerHeight,behavior:'smooth'}))
   const report=await p.evaluate(async()=>{
     const stamps=[]
     const heapBefore=performance.memory.usedJSHeapSize
     for(let i=0;i<41;i++)stamps.push(await new Promise(requestAnimationFrame))
     const gaps=stamps.slice(1).map((v,i)=>+(v-stamps[i]).toFixed(1))
     const ordered=[...gaps].sort((a,b)=>a-b)
     const c=document.createElement("canvas").getContext("webgl")
     const ext=c?.getExtension("WEBGL_debug_renderer_info")
     const gpu=ext?c.getParameter(ext.UNMASKED_RENDERER_WEBGL):'unknown'
     c?.getExtension('WEBGL_lose_context')?.loseContext()
     return {gpu,gaps,median:ordered[19],p95:ordered[37],max:ordered[39],over50:gaps.filter(v=>v>50).length,heapBefore,heapAfter:performance.memory.usedJSHeapSize}
   })
   rows.push({id,...report,errors})
   console.log(id,report.median,report.p95,report.max,errors)
   await p.close()
 }
 fs.writeFileSync('live-performance.json',JSON.stringify({browser:b.version(),description:'Local server on port 4320. One sequential 1440×900 Chromium run per collection. Headless Chromium with ANGLE Metal requested, with no concurrent gallery tabs. Forty browser animation frame gaps in ms after loading each scene and fonts. Scroll page received smooth scroll. These are short scheduling samples. Heap snapshots in bytes, garbage collection not forced. Performance varies by device and load.',rows},null,2))
 assert(rows.every(r=>!r.errors.length))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

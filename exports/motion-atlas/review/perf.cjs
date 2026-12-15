const fs=require('fs'),assert=require('node:assert/strict')
const h=__dirname+'/workers/100/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const ids=['04-O419','05-O415','02-O401','01-O419','10-O424','07-O409','06-O405','08-O406','03-O401','09-O419','11-O407','11-O446'].map(k=>'SFT-'+k)
;(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist','--enable-precise-memory-info']})
 try{
 const rows=[]
 for(const id of ids){
   const p=await b.newPage({viewport:{width:1440,height:900}})
   const errors=[]
   p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
   p.on('pageerror',e=>errors.push(e.message))
   await p.route('**/*',r=>{
     const u=new URL(r.request().url())
     if(u.host!=='probe.local')return r.abort()
     if(u.pathname==='/gallery.html')return r.fulfill({contentType:'text/html',body:'<title>Index</title>'})
     let file=h+'/build'+(u.pathname==='/'?'/200.html':u.pathname)
     return fs.existsSync(file)?r.fulfill({path:file}):r.abort()
   })
   await p.goto('http://probe.local/?scene='+id)
   await p.locator('[data-study]').waitFor({state:'attached'})
   await p.evaluate(()=>document.fonts.ready)
   if(id.includes('02-'))await p.evaluate(()=>window.scrollTo({top:innerHeight,behavior:'smooth'}))
   const report=await p.evaluate(async()=>{
     const stamps=[]
     const heapBefore=performance.memory.usedJSHeapSize
     for(let i=0;i<41;i++)stamps.push(await new Promise(requestAnimationFrame))
     const gaps=stamps.slice(1).map((v,i)=>+(v-stamps[i]).toFixed(1))
     const ordered=[...gaps].sort((a,b)=>a-b)
     return {gaps,median:ordered[19],p95:ordered[37],max:ordered[39],over50:gaps.filter(v=>v>50).length,heapBefore,heapAfter:performance.memory.usedJSHeapSize}
   })
   rows.push({id,...report,errors})
   console.log(id,report.median,report.p95,report.max,errors)
   await p.close()
 }
 fs.writeFileSync('performance.json',JSON.stringify({browser:b.version(),description:'One sequential 1440×900 Chromium run per collection. Headless SwiftShader with no concurrent gallery tabs. Forty browser animation frame gaps in ms after loading each scene and fonts. Scroll page received smooth scroll. These are short scheduling samples rather than GPU render timings. Heap snapshots in bytes, garbage collection not forced. Performance varies by device and load.',rows},null,2))
 assert(rows.every(r=>!r.errors.length))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

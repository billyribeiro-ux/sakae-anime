const {chromium}=require('playwright-core'),assert=require('node:assert/strict'),fs=require('node:fs')
const songs=require('./audit/works.json').filter(p=>p.division==='concert')
const melodies=new Set()
for(const p of songs){
 const notes=p.scenes.flatMap(s=>s.notes)
 assert.ok(notes.every(n=>n>=36&&n<=84&&Number.isInteger(n)))
 assert.equal(notes.length,80)
 melodies.add(notes.join(','))
}
assert.equal(melodies.size,2500)
;(async()=>{
 const browser=await chromium.launch()
 try{
 const p=await browser.newPage()
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message))
 await p.addInitScript(()=>{
  window.AudioContext=class extends window.AudioContext{
   constructor(){super();window.ctx=this;window.probe=this.createAnalyser();window.probe.fftSize=1024}
   createGain(){
     const g=super.createGain();g.connect(window.probe);return g
   }
  }
  window.level=()=>{const a=new Float32Array(1024);window.probe.getFloatTimeDomainData(a);return Math.max(...a.map(Math.abs))}
 })
 const tests=[]
 for(const path of ['http://127.0.0.1:4324/projects/37/E37501.html','file://'+process.cwd()+'/build/projects/40/E40000.html']){
 await p.goto(path);await p.waitForSelector('canvas[data-ready=yes]')
 assert.ok(await p.evaluate(()=>!window.ctx))
 await p.locator('#act').click()
 await p.waitForFunction(()=>window.probe&&window.level()>.005,null,{timeout:5000})
 const peak=await p.evaluate(()=>window.level())
 await p.locator('#play').click()
 await p.waitForTimeout(250)
 const paused=await p.evaluate(()=>window.level())
 assert.equal(paused,0)
 await p.locator('#act').click()
 await p.waitForFunction(()=>window.ctx.state==='closed')
 tests.push({offline:path.startsWith('file'),peak,paused,closed:true})
 }
 assert.deepEqual(errors,[])
 const record={scores:melodies.size,notes:melodies.size*80,tests,errors}
 console.log(record)
 fs.writeFileSync('audit/scores.json',JSON.stringify(record))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

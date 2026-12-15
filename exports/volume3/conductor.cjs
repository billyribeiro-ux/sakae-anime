const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const dir='conductor-audit/'+process.argv[2]+'-', url='http://127.0.0.1:'+(process.env.PORT||4322)+'/?scene=V21970'
;(async()=>{
const b=await chromium.launch({args:['--use-angle=metal']})
try{
const p=await b.newPage({viewport:{width:1440,height:900}}),errors=[],times=[]
p.setDefaultTimeout(10000)
p.on('pageerror',e=>errors.push(e.message))
p.on('console',m=>{if(m.type()==='error'||m.text().includes('GL_INVALID'))errors.push(m.text())})
await p.goto(url)
await p.waitForSelector('canvas[data-ready=yes]')
const clock=p.getByLabel('Playback time')
const snap=async name=>{
  await p.waitForTimeout(100)
  await p.screenshot({path:dir+name+'.jpg',quality:94})
  assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
}
await clock.fill('41')
await p.evaluate(()=>document.fonts.ready)
await snap('41')
for(const t of [0,39,40,42,43,43.99]){
 await clock.fill(String(t));await snap(t)
}
await clock.fill('41')
for(const s of [.5,1,0]){
 await p.evaluate(s=>scrollTo(0,(document.documentElement.scrollHeight-innerHeight)*s),s)
 await p.waitForFunction(s=>Math.abs(+document.querySelector('nav').dataset.progress-s)<.001,s)
 if(s)await snap('scroll'+s)
}
await p.mouse.move(800,480);await p.mouse.down();await p.mouse.move(638,390,{steps:15});await p.mouse.up()
await snap('drag')
await p.locator('canvas').press('Home')
await p.locator('canvas').press('ArrowLeft')
await p.getByLabel('Reset view').click()
await snap('reset')
await p.getByRole('button',{name:'Play',exact:true}).click()
const pacing=await p.evaluate(()=>new Promise(resolve=>{
 const dt=[],clock=document.querySelector('nav input');let prev=0,wrap=0
 let last=+clock.value
 function frame(t){
   if(prev)dt.push(t-prev)
   if(+clock.value<last)wrap++
   last=+clock.value;prev=t
   if(dt.length<210)requestAnimationFrame(frame)
   else resolve({wrap,p50:dt.sort((a,b)=>a-b)[105],p95:dt[199],max:dt.at(-1)})
 }requestAnimationFrame(frame)
}))
console.log({pacing,errors})
assert.equal(pacing.wrap,1)
await clock.fill('41')
for(const [width,height] of [[768,1024],[390,844]]){
 await p.setViewportSize({width,height})
 await snap(width)
}
assert.deepEqual(errors,[])
fs.writeFileSync(dir+'test.json',JSON.stringify({pacing,errors}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

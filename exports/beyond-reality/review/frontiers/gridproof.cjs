const fs=require('fs'),crypto=require('crypto'),assert=require('node:assert/strict')
const {chromium}=require('./workers/101/verifiers/harness/node_modules/playwright-core')
;(async()=>{
 const b=await chromium.launch()
 try{
  const p=await b.newPage({viewport:{width:1440,height:900}})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
  await p.goto('http://127.0.0.1:4320/?scene=SFT-02-O1431')
  await p.locator('[data-study]').waitFor({state:'attached'})
  await p.evaluate(()=>document.fonts.ready)
  const frames=[]
  for(const y of [0,495,900,1440,1800]){
    await p.evaluate(top=>window.scrollTo({top,behavior:'instant'}),y)
    await p.waitForTimeout(180)
    const file='scroll-'+y+'.png'
    const img=await p.screenshot({path:file})
    frames.push({file,top:await p.evaluate(()=>scrollY),sha:crypto.createHash('sha256').update(img).digest('hex')})
  }
  assert.equal(new Set(frames.map(x=>x.sha)).size,5)
  assert.deepEqual(errors,[])
  console.log('Grid Noise 5 distinct desktop scroll frames',frames.map(x=>x.top))
  fs.writeFileSync('scroll-proof.json',JSON.stringify({id:'SFT-02-O1431',method:'Five scroll offsets at 1440 by 900 on the local server, 180 ms to settle per frame.',frames,errors},null,2))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

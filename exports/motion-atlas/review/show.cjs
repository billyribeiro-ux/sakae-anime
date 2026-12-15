const fs=require('fs'),assert=require('node:assert/strict')
const h=__dirname+'/workers/100/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const base=process.env.URL||'http://atlas.local/'
const full=process.env.URL
;(async()=>{
 const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-webgl','--ignore-gpu-blocklist']})
 try{
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
 const p=await b.newPage({viewport:{width,height},reducedMotion:'reduce',hasTouch:width<900})
 const errors=[]
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('pageerror',e=>errors.push(e.message))
 p.setDefaultTimeout(8000)
 if(!full)await p.route('**/*',r=>{
    const u=new URL(r.request().url())
    if(u.host!=='atlas.local')return r.abort()
    const f=__dirname+'/site'+(u.pathname==='/'?'/index.html':u.pathname)
    return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
 })
 await p.goto(base)
 const g=p.frameLocator('iframe')
 await g.locator('#grid article').first().waitFor()
 assert.equal(await g.locator('#grid article').count(),400)
 await g.locator('#grid img').first().evaluate(e=>e.decode())
 await p.waitForTimeout(320)
 await p.screenshot({path:'atlas'+width+'.png'})
 assert.equal(await g.locator('body').evaluate(e=>e.scrollWidth>innerWidth),false)
 await g.locator('#collection').selectOption('Sound')
 assert.equal(await g.locator('#grid article:visible').count(),15)
 await g.getByText('Phone',{exact:true}).click()
 await g.locator('#grid article:visible img').first().evaluate(e=>e.decode())
 await g.locator('article:visible button').first().click()
 await g.locator('pre').filter({hasText:'<script'}).waitFor()
 await g.locator('#close').click()
 await g.locator('#clear').click()
 await g.locator('input').fill('SFT-11-O407')
 assert.equal(await g.locator('#grid article:visible').count(),1)
 await g.locator('#grid article:visible a').click()
 await p.locator('[data-study="SFT-11-O407"]').waitFor({state:'attached'})
 await p.keyboard.press('ArrowRight')
 await p.waitForFunction(()=>document.querySelector('[data-study]')?.dataset.study!=='SFT-11-O407'&&document.querySelector('[data-study]')!==null)
 await p.keyboard.press('ArrowLeft')
 await p.locator('[data-study="SFT-11-O407"]').waitFor({state:'attached'})
 await p.keyboard.press('Escape')
 await g.locator('#grid article:visible').first().waitFor()
 assert.equal(await g.locator('#grid article:visible').count(),1)
 assert.deepEqual(errors,[])
 console.log(width,'gallery passed')
 await p.close()
 }
 if(full){
 const p=await b.newPage()
 const v=await (await p.request.get(base+'verification.json')).json()
 const list=Object.keys(v.entries)
 assert.equal(list.length,400)
 await Promise.all(Array.from({length:5},async()=>{while(list.length){
   const id=list.shift()
   const check=await (await p.request.get(base+'scenes/'+id+'/verdict.json')).json()
   assert(check.pass&&check.source_sha256===v.entries[id].source_sha256)
 }}))
 for(let name of ['evidence.html','credits.html','coverage.json','performance.json','motion.json','similarity.json','product.json','typography.json','spatial.json']){
    const r=await p.request.get(base+name)
    assert(r.ok() && (await r.body()).equals(fs.readFileSync('site/'+name)))
 }
 console.log('400 served source hashes match. Evidence documents match.')
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

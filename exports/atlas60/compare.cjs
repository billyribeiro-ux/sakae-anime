const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch()
try{
 const p=await b.newPage({viewport:{width:390,height:844}}),errors=[]
 p.setDefaultTimeout(12000)
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
 await p.goto('http://127.0.0.1:4323/evidence.html#A30001')
 await p.waitForFunction(()=>document.querySelector('figcaption').textContent.includes('CLS'))
 const ids=[...require('./build/prior.json'),...require('./build/current.json')].map(x=>x.id)
 const checked=[]
 for(const [id,v] of [['A30001',0],['F14912',5],['A48321',3],['A60000',6]]) {
   const rows=require('./build/matches/'+Math.floor(ids.indexOf(id)/1000)+'.json')[id]
   const [match,val]=v?rows[v-1]:rows.reduce((a,b)=>a[1]>b[1]?a:b)
   await p.getByLabel('Scene ID').fill(id)
   await p.getByRole('button',{name:'Inspect'}).click()
   await p.getByLabel('Compare with').selectOption(String(v))
   await p.waitForFunction(({id,match,val})=>document.querySelector('#left').href.endsWith('='+id)&&document.querySelector('#right').href.endsWith('='+match)&&document.querySelector('#score').textContent.includes(val.toFixed(6)),{id,match,val})
   await p.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())))
   assert.equal(await p.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
   if(id==='A30001')await p.screenshot({path:'audit/inspect.jpg',quality:90})
   checked.push({id,v,match,val})
 }
 assert.equal(await p.locator('#pacing tr').count(),30)
 console.log({checked,errors})
 fs.writeFileSync('audit/comparison.json',JSON.stringify({checked,errors}))
 assert.deepEqual(errors,[])
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

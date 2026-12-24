const fs=require('node:fs'),assert=require('node:assert/strict')
const {chromium}=require('./workers/101/verifiers/harness/node_modules/playwright-core')
const live=process.argv.includes('live')
const origin=live?'http://127.0.0.1:4320/':'http://draft.local/'
const root='/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site/'
const stats=require('./balance.json')
const rows=require('./records.json').map(r=>r[0])
const cats=Array.from(new Set(rows.slice(0,1600).map(r=>r.category)))
;(async()=>{
 const b=await chromium.launch()
 try{
  const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
  const errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  if(!live)await p.route('**/*',r=>{
    const u=new URL(r.request().url())
    const f=u.pathname==='/gallery.html'?'ready.html':root+u.pathname
    return fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:204})
  })
  await p.goto(origin+'gallery.html?volume=14')
  await p.locator('#grid article').last().waitFor({state:'attached'})
  for(const vol of ['14','15','13','9']){
   await p.selectOption('#volume',vol)
   const report=await p.evaluate(()=>[document.querySelector('h1').innerText,document.querySelector('output').innerText,document.documentElement.scrollWidth-innerWidth])
   console.log(report)
   assert.equal(report[2],0)
   assert(!report[0].includes('undefined'))
   if(vol==='14'||vol==='15')await p.screenshot({path:'opening-'+vol+'.png'})
  }
  const checks=await p.evaluate(({stats,cats})=>{
    const results=[]
    function run(id,selectors,count){
       document.querySelector('form').reset()
       for (const [key,v]of Object.entries(selectors))document.getElementById(key).value=v
       document.querySelector('form').dispatchEvent(new Event('input'))
       const found=document.querySelectorAll('#grid article:not([hidden])').length
       results.push({id,found,count})
    }
    for(const row of stats.table){
       for(let i=0;i<10;i++){
          const filter={dept:row.id,world:stats.worlds[i]}
          run(row.id+'-'+i,filter,40)
          run(row.id+'-'+i+' new',{...filter,volume:'14'},40-row.b[i])
          run(row.id+'-'+i+' original',{...filter,volume:'15'},row.b[i])
       }
    }
    for(const [name,b,n,f]of stats.methods)run(name,{tech:name},f)
    for(const name of cats)run(name,{collection:name,volume:'14'},25)
    return results
  },{stats,cats})
  console.log(checks.length,'matrix, technique and collection filters',checks.filter(r=>r.found!==r.count).slice(0,8))
  assert.deepEqual(checks.filter(r=>r.found!==r.count),[])
  assert.deepEqual(errors,[])
  if(live)fs.writeFileSync('filter-results.json',JSON.stringify(checks,null,1))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

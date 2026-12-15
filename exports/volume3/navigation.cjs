const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const base='http://127.0.0.1:4322/'
async function audit(browser){
 const p=await browser.newPage({viewport:{width:768,height:1024},deviceScaleFactor:.65})
 const issues=[],out=[]
 p.on('pageerror',e=>issues.push(e.message))
 p.on('console',m=>{if(m.type()==='error')issues.push(m.text())})
 await p.goto(base)
 await p.waitForSelector('article')
 for(const mode of ['all','selection']){
   if(mode==='selection')await p.locator('button').filter({hasText:'Visual selection'}).click()
   const list=require('./build/index.json'),sub=new Set(require('./build/selection.json').ids)
   const expected=list.filter(r=>mode==='all'||sub.has(r.id)).map(r=>r.id)
   const result=await p.evaluate(async(n)=>{
     const ids=[],paths=[],q=document.querySelector('footer select')
     if(n!==q.length)throw Error('page count '+q.length)
     for(let j=0;j<n;j++){
      q.value=String(j);q.dispatchEvent(new Event('change',{bubbles:true}))
      await new Promise(r=>requestAnimationFrame(r))
      for(const a of document.querySelectorAll('article a')){
        const id=new URL(a.href).searchParams.get('scene')
        ids.push(id)
        if(!a.querySelector('img').src.endsWith('/thumbs/'+id.slice(1,3)+'/'+id+'.webp'))paths.push(id)
      }
     }
     return {ids,paths,pages:q.length}
   },Math.ceil(expected.length/40))
   assert.deepEqual(result.ids,expected)
   assert.deepEqual(result.paths,[])
   out.push({mode,pages:result.pages,links:result.ids.length,unique:new Set(result.ids).size})
 }
 assert.deepEqual(issues,[])
 fs.writeFileSync('navigation.json',JSON.stringify({out,issues}))
 console.log(out)
}
;(async()=>{const b=await chromium.launch();try{await audit(b)}finally{await b.close()}})().catch(e=>{console.error(String(e).slice(0,250));process.exitCode=1})

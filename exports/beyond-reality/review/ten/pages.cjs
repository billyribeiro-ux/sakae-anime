const fs=require('node:fs'), assert=require('node:assert/strict')
const rows=require('./manifest.json')
const {chromium}=require('./show/app/node_modules/playwright-core')
;(async()=>{
 const browser=await chromium.launch({args:['--use-angle=metal']})
 const p=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e.message.slice(0,100)))
 try{
    await p.goto('http://127.0.0.1:4320/gallery.html')
    await p.waitForSelector('#grid article')
    const result=await p.evaluate(()=>{
       const $=s=>document.querySelector(s)
       const list=()=>[...document.querySelectorAll('#grid article')].map(a=>[a.dataset.id,new URL(a.querySelector('a').href).searchParams.get('scene')])
       const pages=$('#pager select').options.length,items=[],cells=[]
       for(let i=0;i<pages;i++){
          const sel=$('#pager select');sel.value=String(i);sel.dispatchEvent(new Event('change'));items.push(...list())
       }
       const d=$('#dept'),w=$('#world')
       for(const a of [...d.options].slice(1)){
          d.value=a.value
          for(const b of [...w.options].slice(1)){
            w.value=b.value;w.dispatchEvent(new Event('input',{bubbles:true}))
            const shown=list(),picker=$('#pager select')
            if(picker){picker.value='1';picker.dispatchEvent(new Event('change'));shown.push(...list())}
            cells.push([a.value,b.value,shown.map(([id])=>id)])
          }
       }
       return {pages,items,cells}
    })
    assert.equal(result.pages,125);assert.equal(result.items.length,10000)
    result.items.forEach(([k,href],i)=>{assert.equal(k,href);assert.equal(k,rows[i].id)})
    assert.equal(result.cells.length,120)
    for(const [dept,world,ids]of result.cells){
       assert.deepEqual(ids,rows.filter(r=>r.id.slice(4,6)===dept&&r.world===world).map(r=>r.id))
    }
    assert.deepEqual(errors,[])
    fs.writeFileSync('accessible.json',JSON.stringify({pages:result.pages,uniqueCards:new Set(result.items.map(a=>a[0])).size,correctPlayerLinks:result.items.length,departmentWorldCombinations:result.cells.length,errors}))
    console.log('Checked all 125 pages, 10,000 card IDs and player links, and the exact membership of all 120 department and world filters.')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

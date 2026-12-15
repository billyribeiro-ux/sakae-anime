const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const root='http://127.0.0.1:4323/',all=[...require('./build/prior.json'),...require('./build/current.json')],limit=+process.env.LIMIT||2000
async function inspect(browser){
 const p=await browser.newPage({viewport:{width:1440,height:900}})
 p.setDefaultTimeout(10000)
 const errors=[],bad=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 p.on('response',r=>{if(r.status()>=400)bad.push(r.url())})
 await p.goto(root)
 await p.waitForSelector('article')
 await p.evaluate(()=>document.fonts.ready)
 const fit=async()=>assert.ok(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&[...document.querySelectorAll('main button,main a,main select,main input')].every(el=>{const {width:w,height:h}=el.getBoundingClientRect();return w*h===0||w>=43.98&&h>=43.98})))
 for(const [width,height] of [[1440,900],[390,844],[768,1024]]){
    await p.setViewportSize({width,height})
    await p.waitForTimeout(350)
    await fit()
    await p.screenshot({path:'audit/index-'+width+'.jpg',quality:87})
 }
 if(limit<2)return
 await p.setViewportSize({width:1440,height:900});const label=p.getByLabel('Go to page')
 await label.selectOption('1999')
 await p.getByRole('searchbox').fill('F14912')
 await p.waitForSelector('article a[href="http://127.0.0.1:4321/?scene=F14912"]')
 assert.equal(await p.locator('article').count(),1)
 await p.locator('article button').click()
 await p.getByRole('searchbox').fill('')
 await p.getByLabel('Favorites',{exact:true}).click()
 assert.equal(await p.locator('article').count(),1)
 await p.locator('article button').click()
 await p.getByRole('button',{name:'All',exact:true}).click()
 await p.getByLabel('Discipline').selectOption('fluid')
 await p.waitForFunction(()=>document.querySelector('.filter small').textContent.includes('1,000'))
 await p.getByLabel('Collection',{exact:true}).selectOption({index:1})
 await p.waitForFunction(()=>document.querySelector('.filter small').textContent.includes('20 results'))
 await p.getByRole('button',{name:'All',exact:true}).click()
 for(const n of [1,2,3,4,5,6]){
   await p.locator('.tools button').nth(1+n).click()
   assert.equal(await label.locator('option').count(),334)
 }
 await p.locator('.tools button').nth(0).click()
 assert.equal(await label.locator('option').count(),1000)
 await p.getByRole('button',{name:'All',exact:true}).click()
 if(!process.env.PARTIAL){
   await p.getByRole('button',{name:'Visual range'}).click()
   assert.equal(await label.locator('option').count(),Math.ceil(require('./build/range.json').ids.length/30))
   await p.getByRole('button',{name:'All',exact:true}).click()
 }
 await p.setViewportSize({width:1440,height:900})
 await p.addStyleTag({content:".grid img{display:none!important}"})
 const items=await p.evaluate(async limit=>{
    const links=[],select=document.querySelector('footer select')
    if(select.length!==2000)throw Error('page count')
    for(let i=0;i<limit;i++){
       select.value=String(i);select.dispatchEvent(new Event('change',{bubbles:true}))
       await new Promise(r=>requestAnimationFrame(r))
       for(const link of document.querySelectorAll('article a'))links.push([link.href,link.querySelector('img').src])
    }
    return links
 },limit)
 const lookup=new Map(all.map(x=>[x.id,x])),seen=new Set()
 for(const [link,thumb] of items){
    const id=new URL(link).searchParams.get('scene'),e=lookup.get(id)
    const base=e.volume>3?root:'http://127.0.0.1:'+(4319+e.volume)+'/'
    assert.equal(link,base+'?scene='+id)
    assert.equal(thumb,base+(e.img||'thumb/'+id.slice(1,3)+'/'+id+'.webp'))
    seen.add(id)
 }
 const r={pages:limit,links:items.length,distinct:seen.size,errors,bad}
 console.log(JSON.stringify(r).slice(0,550))
 fs.writeFileSync('audit/navigation.json',JSON.stringify(r))
 assert.equal(seen.size,limit*30);assert.equal(bad.length,0);assert.equal(errors.length,0)
}
;(async()=>{const b=await chromium.launch();try{await inspect(b)}finally{await b.close()}})().catch(err=>{console.error(err);process.exitCode=1})

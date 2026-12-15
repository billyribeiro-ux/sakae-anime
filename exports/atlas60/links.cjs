const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{
const b=await chromium.launch()
try{
const p=await b.newPage({viewport:{width:390,height:844},hasTouch:true,isMobile:true}),errors=[],links=[]
p.setDefaultTimeout(10000)
p.on('pageerror',e=>errors.push(e.message))
p.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
for(const [route,total] of [['volume=7',30000],['volume=4',10000],['volume=5',10000],['volume=6',10000],['range=1',20429],['category=scroll',1000]]){
 await p.goto('http://127.0.0.1:4323/?'+route)
 await p.waitForFunction(t=>document.querySelector('.filter small')?.textContent.includes(t.toLocaleString('en-US')+' results'),total)
 const first=p.locator('article a:not([target])').first()
 const id=new URL(await first.getAttribute('href'),p.url()).searchParams.get('scene')
 await first.tap()
 await p.waitForSelector('[data-work="'+id+'"]')
 await p.waitForFunction(()=>document.querySelector('[data-ready=yes]'))
 await p.locator('nav .name').tap()
 assert.ok((await p.locator('dialog a').last().getAttribute('href')).endsWith('#'+id))
 await p.locator('dialog .close').tap()
 await p.getByLabel('All scenes',{exact:true}).tap()
 await p.waitForFunction(t=>document.querySelector('.filter small')?.textContent.includes(t.toLocaleString('en-US')+' results'),total)
 links.push({route,total,id})
 console.log(links.at(-1))
}
assert.deepEqual(errors,[])
fs.writeFileSync('audit/links.json',JSON.stringify({errors,links}))
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

const fs=require('fs'),assert=require('node:assert/strict')
const h=__dirname+'/workers/100/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const dep=h+'/node_modules/.pnpm'
const sharp=require(dep+'/'+fs.readdirSync(dep).find(x=>x.startsWith('sharp@'))+'/node_modules/sharp')
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
 const errors=[]
 const entries=[]
 p.on('pageerror',e=>errors.push(e.message))
 p.on('console',e=>{if(e.type()==='error')errors.push(e.text())})
 await p.route('**/*',r=>{
   const u=new URL(r.request().url()),file=__dirname+'/timing-build'+(u.pathname==='/'?'/200.html':u.pathname)
   return u.host==='probe.local'&&fs.existsSync(file)?r.fulfill({path:file}):r.abort()
 })
 const dir='site/actions'
 fs.mkdirSync(dir,{recursive:true})
 for(const number of [632,633,817]){
   const id='SFT-08-O'+number
   await p.goto('http://probe.local/?scene='+id)
   await p.locator('[data-study="'+id+'"]').waitFor({state:'attached'})
   await p.evaluate(()=>document.fonts.ready)
   await p.addStyleTag({content:'nav[aria-label="Scene controls"]{display:none!important}'})
   const title=await p.locator('h1').innerText()
   const a=await p.screenshot({path:dir+'/'+id+'-before.png'})
   const button=p.getByRole('button',{name:number===817?'+5':/New field/}).first()
   const action=await button.innerText()
   await button.click()
   await p.mouse.move(1,1)
   await p.waitForTimeout(420)
   const b=await p.screenshot({path:dir+'/'+id+'-after.png'})
   const [x,y]=await Promise.all([a,b].map(image=>sharp(image).removeAlpha().raw().toBuffer()))
   let changed=0
   for(let i=0;i<x.length;i+=3)if(Math.max(Math.abs(x[i]-y[i]),Math.abs(x[i+1]-y[i+1]),Math.abs(x[i+2]-y[i+2]))>8)changed++
   entries.push({id,title,action,changed})
   console.log(entries.at(-1))
   assert(changed>100)
 }
 assert.deepEqual(errors,[])
 fs.writeFileSync(dir+'/evidence.json',JSON.stringify({method:'1440×900, reduced motion. Pixel count uses maximum absolute RGB channel change above 8 of 255 after the button action.',entries},null,2))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})


const fs=require('node:fs'),crypto=require('node:crypto')
const h=__dirname+'/workers/102/verifiers/harness'
const {chromium}=require(h+'/node_modules/playwright-core')
const data=require('./studio/quota.json')
const pool=Object.keys(data)
const dir='layout'
fs.mkdirSync(dir,{recursive:true})
const hash=f=>crypto.createHash('sha256').update(fs.readFileSync(f)).digest('hex')
const widths=[[390,844],[768,1024],[1440,900]]
async function runner(){
 const browser=await chromium.launch({args:['--use-angle=metal']})
 try{
 while(pool.length){
  const batch=pool.splice(-20)
  const ctx=await browser.newContext({viewport:{width:390,height:844},deviceScaleFactor:.5})
  let results
  try{
   const p=await ctx.newPage()
   p.on('pageerror',err=>results.errors.push(err.message.slice(0,180)))
   p.on('console',err=>{if(err.type()==='error')results.errors.push(err.text().slice(0,180))})
   await p.route('**/*',r=>{
     const u=new URL(r.request().url())
     if(u.host!=='studio.local')return r.abort()
     const f=h+'/build'+(u.pathname==='/'?'/200.html':u.pathname)
     return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
   })
   for(const id of batch){
    const file=dir+'/'+id+'.json',sha=hash(h+'/src/lib/studies/'+id+'/CandidateScene.svelte')
    if(fs.existsSync(file)){
     const prev=JSON.parse(fs.readFileSync(file))
     if(sha===prev.sha&&!prev.errors.length&&!prev.flags.length)continue
    }
    results={id,sha,layouts:[],errors:[],flags:[]}
    try{
     await p.setViewportSize({width:390,height:844})
     await p.goto('http://studio.local/?scene='+id,{waitUntil:'domcontentloaded'})
     const scope=p.locator('[data-study="'+id+'"]')
     await scope.locator('h1').waitFor({timeout:14000})
     await p.evaluate(()=>document.fonts.ready)
     for(const [width,height] of widths){
       await p.setViewportSize({width,height})
       await p.evaluate(()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r))))
       const layout=await scope.evaluate(e=>{
         const flags=[],rect=n=>n.getBoundingClientRect()
         const title=e.querySelector('h1'),header=rect(title)
         const summary=e.querySelector('p')
         if(header.left<-.5||header.right>innerWidth+.5||header.top<-.5)flags.push('title bounds')
         if(title.scrollWidth>title.clientWidth+7&&getComputedStyle(title).writingMode==='horizontal-tb')flags.push('long headline')
         if(summary){
           const r=rect(summary)
           if(r.left<-.5||r.right>innerWidth+.5)flags.push('paragraph bounds')
           if(Math.min(header.right,r.right)-Math.max(header.left,r.left)>5&&Math.min(header.bottom,r.bottom)-Math.max(header.top,r.top)>5)flags.push('paragraph overlap')
         }
         const controls=Array.from(e.querySelectorAll('input,button'))
         for(const node of controls){
           const r=rect(node),x=r.x+r.width/2,y=r.y+r.height/2
           if(r.left<-.5||r.right>innerWidth+.5)flags.push('control width')
           if(Math.min(r.width,r.height)<43.99)flags.push('undersized')
           if(y>=0&&y<innerHeight&&!node.contains(document.elementFromPoint(x,y)))flags.push('blocked center')
         }
         for(const img of e.querySelectorAll('img'))if(img.complete&&!img.naturalWidth)flags.push('empty image')
         return {size:[innerWidth,innerHeight],title:[Math.round(header.width),Math.round(header.height)],controls:controls.length,flags}
       })
       results.layouts.push(layout);results.flags.push(...layout.flags.map(s=>width+' '+s))
     }
     const action=await scope.evaluate(async e=>{
        const input=e.querySelector('input[type=range]')
        const btn=e.querySelector('button[aria-expanded]')
        if(input){
           let was=e.querySelector('output').textContent
           input.value=81
           input.dispatchEvent(new Event('input',{bubbles:true}))
           await Promise.resolve()
           return ['range',was,e.querySelector('output').textContent]
        }
        if(btn){
           const was=btn.getAttribute('aria-expanded')
           btn.click()
           await Promise.resolve()
           return ['reveal',was,btn.getAttribute('aria-expanded')]
        }
        const was=e.querySelector('output')?.textContent
        window.scrollTo(0,document.documentElement.scrollHeight)
        await new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(r)))
        return ['travel',was,e.querySelector('output')?.textContent]
     })
     results.action=action
     if(action[1]===action[2])results.flags.push('control response')
     if(id.startsWith('SFT-03-O14')&&Number(id.slice(-2))>25){
        const target=scope.locator('canvas')
        results.pointer=await target.evaluate(node=>{
          const b=node.getBoundingClientRect()
          return document.elementFromPoint(b.x+b.width/2,b.y+b.height/2)===node
        })
        if(!results.pointer)results.flags.push('pointer blocked')
     }
    }catch(e){results.errors.push(e.message.slice(0,180))}
    fs.writeFileSync(file,JSON.stringify(results))
    if(results.errors.length||results.flags.length)console.log(id,results.flags,results.errors)
   }
   console.log('remaining',pool.length)
  }finally{await ctx.close()}
 }
 }finally{await browser.close()}
}
Promise.all([runner(),runner(),runner()]).catch(e=>{console.error(e);process.exitCode=1})

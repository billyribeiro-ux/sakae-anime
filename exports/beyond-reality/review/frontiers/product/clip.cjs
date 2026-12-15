const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const {chromium}=require('./lab/node_modules/playwright-core')
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const tests=fs.readdirSync('scenes').filter(id=>id.startsWith('SFT-')&&(!process.argv[2]||process.argv.slice(2).some(s=>id.startsWith(s))))
;(async()=>{
 const browser=await chromium.launch()
 const records=fs.existsSync('sizes.json')?JSON.parse(fs.readFileSync('sizes.json')):{}
 try{
 const p=await browser.newPage({reducedMotion:'reduce'})
 p.setDefaultTimeout(4200)
 await p.route('**/*',route=>{
   const url=new URL(route.request().url())
   if(url.host!=='preview.local')return route.abort()
   return route.fulfill({path:'lab/build'+(url.pathname==='/'?'/200.html':url.pathname)})
 })
 for(const id of tests){
   const hash=sha('lab/src/lib/'+id+'.svelte')
   
   const record={sha:hash,viewports:[]}
   await p.goto('http://preview.local/?scene='+id,{waitUntil:'domcontentloaded'})
   await p.locator('main h1').waitFor()
   await p.evaluate(()=>document.fonts.ready)
   for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
      await p.setViewportSize({width,height})
     const r=await p.evaluate(()=>{
       const misses=[]
       const walker=document.createTreeWalker(document.querySelector('article'),NodeFilter.SHOW_TEXT)
       for(let node=walker.nextNode();node;node=walker.nextNode()){
          const el=node.parentElement,str=node.textContent.trim()
          if(!str||el.closest('svg'))continue
          const has=el.closest('figure,section,button')
          if(!has)continue
          const range=document.createRange()
          range.selectNodeContents(node)
          for(const b of range.getClientRects()){
            if(!b.width||!b.height)continue
            if(b.top<0||b.bottom>innerHeight)el.scrollIntoView({block:'center'})
            const c=range.getBoundingClientRect()
            if(c.width>innerWidth+1||c.left< -2||c.right>innerWidth+2)misses.push('x:'+str)
            else if(c.height>30&&c.width>65&&node.textContent.length>13)continue
            else if(el.closest('button:disabled'))continue
            else if([.12,.5,.88].some(v=>{
               const at=document.elementFromPoint(c.x+c.width*v,c.y+c.height*.5)
               return !(el.contains(at)||at?.contains(el)&&at!==document.querySelector('article')&&at!==document.querySelector('main'))
            }))misses.push(str)
          }
       }
       return [...new Set(misses)]
     })
     if(r.length)console.log(id,width,JSON.stringify(r))
   }
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

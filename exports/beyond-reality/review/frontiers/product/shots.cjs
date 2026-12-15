const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const {chromium}=require('./lab/node_modules/playwright-core')
const sha=file=>crypto.createHash('sha256').update(fs.readFileSync(file)).digest('hex')
const tests=fs.readdirSync('scenes').filter(id=>id.startsWith('SFT-')&&(!process.argv[2]||process.argv.slice(2).some(s=>id.startsWith(s))))
;(async()=>{
 const browser=await chromium.launch()
 const records=fs.existsSync('shots.json')?JSON.parse(fs.readFileSync('shots.json')):{}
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
   if(records[id]?.sha===hash&&!process.env.FORCE)continue
   const record={sha:hash,viewports:[]}
   await p.goto('http://preview.local/?scene='+id,{waitUntil:'domcontentloaded'})
   await p.locator('main h1').waitFor()
   await p.evaluate(()=>document.fonts.ready)
   for(const [width,height] of [[1440,900]]){
      await p.setViewportSize({width,height})
      await p.screenshot({path:'desktop/'+id+'.png'})
      const r=await p.evaluate(()=>{
        const h=document.querySelector('main h1')
        const cutoffs=[...document.querySelectorAll('button,input')].filter(e=>{
          const b=e.getBoundingClientRect()
          return b.width>0&&(b.left<-1||b.right>innerWidth+1||Math.min(b.width,b.height)<43.99)
        }).map(b=>b.innerText.trim())
        const badWords=[]
        const walker=document.createTreeWalker(h,NodeFilter.SHOW_TEXT)
        for(let s=walker.nextNode();s;s=walker.nextNode()){
            for(const word of s.textContent.matchAll(/\S+/g)){
               const r=document.createRange()
               r.setStart(s,word.index);r.setEnd(s,word.index+word[0].length)
               if(r.getClientRects().length>1)badWords.push(word[0])
            }
        }
        return {width:innerWidth,overflow:document.documentElement.scrollWidth-innerWidth,heading:h.innerText,badWords,cutoffs}
      })
      record.viewports.push(r)
      if(r.badWords.length||r.cutoffs.length||r.overflow)console.log(id,r)
   }
   records[id]=record
   fs.writeFileSync('shots.json',JSON.stringify(records,null,2))
 }
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})


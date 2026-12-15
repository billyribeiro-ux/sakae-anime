const fs=require('node:fs')
const {chromium}=require('./app/node_modules/playwright-core')
const rows=require('../manifest.json').filter(r=>r.scroll)
const queue=[],checks={}
const dest=process.argv[2]||'stage'
const local=dest==='stage',src=local?'http://stage.local/':'http://127.0.0.1:4320/'
const waitMs=ms=>new Promise(resolve=>setTimeout(resolve,ms))
const sizes=[[390,844],[768,1024],[1440,900]]
const group=36
const pool=process.env.RETEST?rows.filter(r=>process.env.RETEST.split(',').includes(r.id)):rows
for(let i=0;i<pool.length;i+=group)queue.push({rows:pool.slice(i,i+group),size:sizes[(i/group)%3]})
const start=Date.now()
async function run(b){
 while(queue.length){
   const {rows:items,size:[width,height]}=queue.shift()
   const p=await b.newPage({viewport:{width,height},deviceScaleFactor:.56})
   const errors=[]
   p.on('console',m=>{if(m.type()==='error')errors.push(m.text().slice(0,160))})
   p.on('pageerror',m=>errors.push(String(m).slice(0,160)))
   if(local)await p.route('**/*',r=>{
      const u=new URL(r.request().url()),f=__dirname+'/app/build'+(u.pathname==='/'?'/200.html':u.pathname)
      return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
   })
   const ids=items.map(r=>r.id)
   await p.addInitScript(ids=>sessionStorage.setItem('queue100',JSON.stringify(ids)),ids)
   let fresh=true
   for(const r of items){
      try{
       if(fresh)await p.goto(src+'?scene='+r.id+'&list=1&from=100',{waitUntil:'domcontentloaded'})
       else await p.evaluate(()=>document.querySelector('[aria-label="Next scene"]').click())
       fresh=false
       const rec=await p.evaluate(async id=>{
        const frame=()=>new Promise(requestAnimationFrame),t=performance.now()
        while(!document.querySelector('[data-study="'+id+'"]')){
           if(performance.now()-t>5000)throw Error('missing '+id)
           await frame()
        }
        await frame()
        const el=document.querySelector('.progress,.studio,.folio-press,.folio-impression')
        const root=document.querySelector('[data-study] section')
        function value(){
           if(el?.classList.contains('progress'))return Number(el.style.transform.match(/scaleX\(([^)]+)\)/)?.[1])
           return Number(el?el.style.getPropertyValue('--progress'):root.style.getPropertyValue('--fill'))
        }
        const base=value()
        const distance=document.documentElement.scrollHeight-innerHeight
        scrollTo(0,distance*.48)
        const arr=[]
        for(let n=0;n<12;n++){
           await frame();arr.push(value())
           if(arr.filter(v=>v>.001&&v<.475).length>=3&&arr.at(-1)>.26)break
        }
        scrollTo(0,0)
        const peak=Math.max(...arr)
        let reverse=peak
        for(let n=0;n<8;n++){await frame();reverse=value();if(reverse<peak-.015)break}
        const valid=distance>0&&Math.abs(base)<.005&&arr.filter(v=>v>.001&&v<.475).length>=2&&peak>.15&&reverse<peak-.015
        return {width:innerWidth,base,arr,reverse,valid}
       },r.id)
       checks[r.id]={...rec,errors:errors.splice(0)}
      }catch(e){fresh=true;checks[r.id]={errors:[...errors.splice(0),String(e).slice(0,100)]}}
      if(!checks[r.id].valid||checks[r.id].errors.length)console.log(r.id,JSON.stringify(checks[r.id]))
   }
   await p.close()
   console.log(Object.keys(checks).length,Date.now()-start)
 }
}
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=metal','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
 try{await Promise.all(Array.from({length:Number(process.env.WORKERS||9)},()=>run(b)))}finally{await b.close()}
 fs.writeFileSync(__dirname+'/'+dest+'-sweep.json',JSON.stringify(checks))
 const bad=Object.values(checks).filter(r=>!r.valid||r.errors.length)
 console.log('failed',bad.length)
 if(bad.length)process.exitCode=1
})().catch(e=>{console.error(e);process.exitCode=1})

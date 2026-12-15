const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict'),crypto=require('node:crypto')
const group=process.argv[2],jobs=require('./audit/files-'+group+'.json').slice(0,+process.env.LIMIT||2500)
const base='http://127.0.0.1:4324/',results=[],errors=[],start=Date.now()
async function test(b){
 const p=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:.2,reducedMotion:'reduce'})
 p.on('pageerror',e=>errors.push(e.message));p.on('console',m=>{if(m.type()==='error')errors.push(m.text())})
 await p.goto(base+'check-host.html')
 await p.setContent('<body style="margin:0;overflow:hidden"></body>')
 while(jobs.length){
  const batch=jobs.splice(0,9)
  const list=await p.evaluate(async ({jobs,base})=>{
   const frame=document.createElement('iframe')
   document.body.append(frame)
   const out=[]
   for(const item of jobs){
     const key=item.id.slice(1,3)+'/'+item.id,issues=[]
     const res=await fetch(base+'projects/'+key+'.html'),buff=await res.arrayBuffer()
     const sha=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',buff))).map(b=>b.toString(16).padStart(2,'0')).join('')
     if(sha!==item.html)throw Error(item.id+' HTTP mismatch '+res.status)
     const f=new TextDecoder().decode(buff)
     frame.width='390';frame.height='844'
     const ready=new Promise(r=>frame.onload=r)
     frame.srcdoc=f
     await ready
     const doc=frame.contentDocument,canvas=doc.querySelector('canvas')
     if(!canvas?.dataset.ready)throw Error('No player '+item.id)
     for(const [w,h] of [[390,844],[768,1024],[1440,900]]){
        frame.width=w;frame.height=h
        if(doc.documentElement.scrollWidth>w||doc.documentElement.scrollHeight>h)issues.push('overflow '+w)
        for(const el of doc.querySelectorAll('header button,footer button,input')){
           const a=el.getBoundingClientRect()
           if(a.width<43.95||a.height<43.95||a.x<-.05||a.right>w+.05||a.top<0||a.bottom>h+.05)issues.push([el.id,w,a.x,a.width,a.height])
        }
     }
     const btn=id=>doc.getElementById(id)
     btn('act').click();if(btn('act').getAttribute('aria-pressed')!=='true')issues.push('action')
     btn('next').click();if(canvas.dataset.scene!=='1')issues.push('next')
     btn('prev').click();if(canvas.dataset.scene!=='0')issues.push('prev')
     btn('name').click()
     if(!btn('about').open)issues.push('info')
     const setting=btn('transitions')
     if (!setting)issues.push('missing setting')
     else for(const value of ['original','soft']){
       setting.value=value
       setting.dispatchEvent(new Event('change'))
       if(setting.value!==value)issues.push('transition style')
     }
     const chapterCount=btn('chapters').childNodes.length
     btn('chapters').lastElementChild.click()
     if(+canvas.dataset.scene!==chapterCount-1)issues.push('chapter')
     out.push({id:item.id,pages:chapterCount,issues})
   }
   frame.remove();return out
  },{jobs:batch,base})
  results.push(...list);if(results.length%252<9)console.log(results.length,Math.round((Date.now()-start)/1000))
 }
}
;(async()=>{const b=await chromium.launch({args:['--disable-gpu','--disable-background-timer-throttling','--disable-renderer-backgrounding']})
try{await Promise.all(Array.from({length:+process.env.WORKERS||7},()=>test(b)))}finally{await b.close()}
const fail=results.filter(x=>x.issues.length)
console.log(group,results.length,errors.slice(0,3),fail.length,JSON.stringify(fail.slice(0,2)))
fs.writeFileSync('audit/run-'+group+'.json',JSON.stringify({results,errors}))
assert.equal(errors.length+fail.length,0)})().catch(e=>{console.error(e);process.exit(1)})

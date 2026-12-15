const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const stage=process.argv[2]||'after',dir='checks/wind'
fs.mkdirSync(dir,{recursive:true})
const url='http://127.0.0.1:'+(process.env.PORT||4321)+'/?scene=F14912'
const record=require('./static/scenes/F14912.json')
async function test(b,width,height){
 const page=await b.newPage({viewport:{width,height}})
 const issues=[]
 page.setDefaultTimeout(4500)
 page.on('pageerror',e=>issues.push(e.message))
 page.on('console',m=>{if(m.type()==='error')issues.push(m.text())})
 await page.goto(url)
 await page.waitForSelector('.dashboard')
 await page.evaluate(()=>document.fonts.ready)
 await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight))
 await page.waitForTimeout(1000)
 const read=()=>page.evaluate(()=>{
 const el=s=>document.querySelector(s)
 const size=s=>{const b=el(s).getBoundingClientRect();return [b.x,b.y,b.width,b.height].map(Math.round)}
 const plot=el('.plot svg')
 return {metric:el('.dashboard h1').innerText,sample:el('aside .micro:nth-of-type(2)')?.textContent,plot:size('.plot'),svg:size('.plot svg'),aside:size('aside'),footer:size('.dashboard footer'),client:el('.bureau').clientHeight,content:el('.bureau').scrollHeight,overflow:el('.bureau').scrollWidth-el('.bureau').clientWidth,paths:plot.querySelectorAll('path').length,geometry:[...plot.querySelectorAll('path')].map(p=>p.getAttribute('d')).join(' '),bars:plot.querySelectorAll('[data-station]').length}
 })
 const full=await read()
 await page.screenshot({path:dir+'/'+stage+'-'+width+'.png'})
 if(stage==='after'){
   assert.equal(full.sample,'Sample 64 / 64')
   assert.equal(full.metric,'32.7km/h')
   assert.equal(full.overflow,0)
   assert.ok(full.content<=full.client+1)
   assert.ok(full.plot[3]>340)
   await page.evaluate(()=>scrollTo(0,Math.round((document.documentElement.scrollHeight-innerHeight)*62/63)))
   await page.waitForSelector('[data-sample="63"]')
   assert.equal((await read()).metric,'29.3km/h')
   await page.screenshot({path:dir+'/sample63-'+width+'.png'})
   await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight))
   await page.waitForSelector('[data-sample="64"]')
 }
 const states=[]
 for(const name of ['Full','Half','Quarter']){
   await page.getByRole('tab',{name,exact:true}).click()
   const {geometry,metric,sample,paths,bars}=await read()
   states.push({name,metric,sample,paths,bars,sameAsFull:geometry===full.geometry})
   if(stage==='after'){
     const count={Full:64,Half:32,Quarter:16}[name]
     assert.equal(paths,count*9)
     assert.equal(bars,9)
     assert.equal(sample,'Sample '+count+' / '+count)
     const samples=await page.evaluate(()=>{
       const svg=document.querySelector('.plot svg'),bounds=svg.getBoundingClientRect()
       const radius=Math.min(bounds.width,bounds.height)/2-21
       return [...svg.querySelectorAll('[data-station]')].map(group=>[...group.querySelectorAll('path')].map(path=>{
         const rect=path.getBoundingClientRect()
         if(rect.top<bounds.top||rect.bottom>bounds.bottom||rect.left<bounds.left||rect.right>bounds.right)throw Error('clipped bar')
         return Math.round(path.getTotalLength()/(radius*.74)*10000)
       }))
     })
     assert.deepEqual(samples,record.series.map(r=>r.y.slice(-count).map(v=>Math.round(v*10000))))
     for(let i=0;i<9;i++){
       const button=page.getByRole('button',{name:'Station '+(i+1),exact:true})
       await button.click()
       assert.equal(await button.getAttribute('aria-pressed'),'true')
       assert.equal((await read()).metric,(record.series[i].y.at(-1)*100).toFixed(1)+'km/h')
     }
     await page.getByRole('button',{name:'Station 1',exact:true}).click()
     await page.evaluate(()=>scrollTo(0,0))
     await page.waitForSelector('[data-sample="1"]')
     assert.equal((await read()).metric,(record.series[0].y.at(-count)*100).toFixed(1)+'km/h')
     await page.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight))
     await page.waitForSelector('[data-sample="'+count+'"]')
   }
 }
 if(stage==='after'){
   await page.getByRole('button',{name:'Reset study'}).click()
   await page.waitForSelector('[data-sample="64"]')
   assert.equal((await read()).paths,576)
   assert.deepEqual(issues,[])
 }
 const {geometry,...frame}=full
 console.log(JSON.stringify({width,frame,states,issues}))
 await page.close()
 return {width,frame,states,issues}
}
;(async()=>{const b=await chromium.launch();try{
 const out=await Promise.all([[390,844],[768,1024],[1440,900]].map(s=>test(b,...s)))
 fs.writeFileSync(dir+'/'+stage+'.json',JSON.stringify(out,null,2))
} finally {await b.close()}})().catch(e=>{console.error(e);process.exitCode=1})

const fs=require('node:fs'), assert=require('node:assert/strict'), {chromium}=require('playwright-core')
const rows=require('./audit/works.json').filter(p=>p.division==='geology'&&p.scenes.some(s=>s.kind===9))
function sample(rows){
 const c=document.createElement('canvas'),ctx=c.getContext('2d',{willReadFrequently:true,alpha:false}),results=[]
 for(const [w,h] of [[390,714],[768,900],[1440,776]]){
  c.width=Math.ceil(w/9);c.height=Math.ceil(h/9)
  ctx.setTransform(c.width/w,0,0,c.height/h,0,0)
  for(const p of rows)for(const [i,s] of p.scenes.entries()){
   if(s.kind!==9)continue
   const prev=p.scenes[(i+p.scenes.length-1)%p.scenes.length]
   const span=Math.min(Math.round(prev.blend*132)/100,prev.seconds*.36)
   const snap=dt=>{
    ctx.save()
    Studio.draw(ctx,w,h,p,s,(span+dt)/(s.seconds+span),.5,.5,0,span)
    ctx.restore()
    return ctx.getImageData(0,0,c.width,c.height).data
   }
   const a=snap(-.001), b=snap(.001)
   let delta=0
   for(let j=0;j<a.length;j++)delta+=Math.abs(a[j]-b[j])
   results.push({id:p.id,shot:i+1,w,delta:+(delta/(a.length*.75)).toFixed(5)})
  }
 }
 return results
}
;(async()=>{
 const b=await chromium.launch({args:['--disable-gpu']})
 try{
 const out={}
 for(const [label,path] of [['before','audit/soft/geology-before.js'],['after','audit/lib/geology/draw.js']]){
 const page=await b.newPage()
 await page.addScriptTag({path})
 const data=await page.evaluate(sample,rows)
 out[label]=data
 console.log(label,data.length,Math.max(...data.map(x=>x.delta)),data.filter(x=>x.delta>3).length)
 await page.close()
 }
 assert.equal(out.before.length,out.after.length)
 fs.writeFileSync('audit/debris.json',JSON.stringify(out))
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

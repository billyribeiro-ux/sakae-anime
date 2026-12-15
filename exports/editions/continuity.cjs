// Compare 1 ms on either side of each edit, including the loop, for a balanced sample.
const fs=require("node:fs"),{chromium}=require("playwright-core"),assert=require("node:assert/strict")
const rows=require('./audit/works.json')
function cuts(projects){
 const c=document.createElement("canvas"),ctx=c.getContext("2d",{willReadFrequently:true,alpha:false})
 const output=[]
 for(const [w,h] of [[390,714],[768,900],[1440,776]]){
  c.width=Math.ceil(w*.125);c.height=Math.ceil(h*.125)
  ctx.setTransform(c.width/w,0,0,c.height/h,0,0)
  for(const p of projects){
   const snap=t=>{Edition.render(ctx,w,h,p,Studio.draw,t,.5,.5,0);return ctx.getImageData(0,0,c.width,c.height).data}
   let cue=0
   for(const s of p.scenes){
    cue+=s.seconds
    const a=snap(cue-.001),b=snap(cue%p.duration+.001)
    let sum=0
    for(let j=0;j<a.length;j++)sum+=Math.abs(a[j]-b[j])
    output.push({id:p.id,width:w,cue,cut:s.cut,change:+(sum/(a.length*.75)).toFixed(5)})
   }
  }
 }
 return output
}
;(async()=>{
 const browser=await chromium.launch({args:['--disable-gpu','--disable-renderer-backgrounding']})
 const reports=[],errors=[]
 try{
 for(const group of new Set(rows.map(r=>r.division))){
 const page=await browser.newPage()
 page.on('pageerror',e=>errors.push(e.message))
 for(const path of ['audit/lib/'+group+'/draw.js','audit/player/player.js'])await page.addScriptTag({path})
 const checks=await page.evaluate(cuts,rows.filter(r=>r.division===group).filter((_,i)=>i%49===0).slice(0,50))
 reports.push(...checks)
 console.log(group,checks.length,Math.max(...checks.map(x=>x.change)))
 await page.close()
 }
 }finally{await browser.close()}
 reports.sort((a,b)=>b.change-a.change)
 assert.deepEqual(errors,[])
 console.log('Total',reports.length,'top',reports.slice(0,5))
 fs.writeFileSync("audit/continuity.json",JSON.stringify({projects:new Set(reports.map(r=>r.id)).size,errors,reports}))
})().catch(e=>{console.error(e);process.exitCode=1})

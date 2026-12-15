// A backward scrub should always return to precisely the same frame, including the overlap.
const fs=require('node:fs'), {chromium}=require('playwright-core'), assert=require('node:assert/strict')
const groups=Object.groupBy(require('./audit/works.json').slice(40000),p=>p.division)
function scrub(works){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d',{alpha:false,willReadFrequently:true})
 const failures=[]
 let checks=0
 for(const [w,h] of [[390,714],[768,900],[1440,776]]){
  canvas.width=Math.ceil(w*.125)
  canvas.height=Math.ceil(h*.125)
  c.setTransform(canvas.width/w,0,0,canvas.height/h,0,0)
  for(const p of works){
    const frame=t=>{Edition.render(c,w,h,p,Studio.draw,t,.74,.21,.58);return c.getImageData(0,0,canvas.width,canvas.height).data}
    for(const time of [p.scenes[0].seconds-.65,p.duration-.36,p.duration*.48]){
      const a=frame(time)
      frame(time*.41)
      frame(p.duration*.93)
      const b=frame(time)
      checks++
      if(a.some((v,i)=>v!==b[i]))failures.push({id:p.id,w,time})
    }
  }
 }
 return {checks,failures}
}
;(async()=>{
 const b=await chromium.launch()
 const results={},errors=[]
 try{
 for(const [group,all] of Object.entries(groups)){
   const p=await b.newPage()
   p.on('pageerror',e=>errors.push(e.message))
   for(const path of ['audit/player/player.js','audit/lib/'+group+'/draw.js'])await p.addScriptTag({path})
   results[group]=await p.evaluate(scrub,all.filter((v,i)=>i%157===0))
   console.log(group,results[group].checks,results[group].failures.length)
   await p.close()
 }
 fs.writeFileSync('audit/seek.json',JSON.stringify({results,errors}))
 assert.deepEqual(errors,[])
 assert.deepEqual(Object.values(results).flatMap(r=>r.failures),[])
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

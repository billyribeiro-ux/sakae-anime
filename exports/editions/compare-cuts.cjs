const fs=require('node:fs'),assert=require('node:assert/strict'),{chromium}=require('playwright-core')
const works=require('./audit/works.json')
const groups=[...new Set(works.map(p=>p.division))]
const cuts=[...new Set(works.flatMap(p=>p.scenes.map(s=>s.motif||s.cut)))]
function evaluate({rows,synthetic}){
 const cv=document.createElement("canvas"),c=cv.getContext("2d",{willReadFrequently:true,alpha:false})
 const measure=(w,h,p,original)=>{
   const f=synthetic?60:24,rate=synthetic?.167:.095
   cv.width=Math.round(w*rate);cv.height=Math.round(h*rate)
   c.setTransform(cv.width/w,0,0,cv.height/h,0,0)
   const draw=synthetic?(ctx,w,h,project,shot)=>{ctx.fillStyle=shot.fill;ctx.fillRect(0,0,w,h)}:Studio.draw
   const get=(time,reduce=false)=>{
    Edition.render(c,w,h,p,draw,time,.5,.5,0,reduce,original)
    return c.getImageData(0,0,cv.width,cv.height).data
   }
   let peak=0,pixel=0,prev=get(p.scenes[0].seconds-2)
   for(let j=1;j<=2*f;j++){
    const pix=get(p.scenes[0].seconds-2+j/f)
    let sum=0
    for(let k=0;k<pix.length;k+=4){
     const a=Math.abs(pix[k]-prev[k]),b=Math.abs(pix[k+1]-prev[k+1]),d=Math.abs(pix[k+2]-prev[k+2])
     pixel=Math.max(pixel,a,b,d);sum+=a+b+d
    }
    peak=Math.max(peak,4*sum/(3*pix.length))
    prev=pix
   }
   if(synthetic&&(!prev.every((value)=>value===255)||get(5.93,true).some((value,i)=>i%4!==3&&value!==0)))throw Error('endpoint')
   return {peak,pixel}
 }
 const results=[]
 for(const r of rows){
   const p=synthetic?{id:r,colors:['#000000'],duration:12,scenes:[{fill:'#000000',cut:['iris','blinds','cutaway','dissolve','slide','curtain','bands','aperture','fan','fold'].includes(r)?r:'iris',motif:r,blend:1.14,seconds:6},{fill:'#ffffff',cut:'dissolve',blend:1.14,seconds:6}]}:r
   for(const [w,h]of [[1440,776],[390,714],[768,900]]){
    const before=measure(w,h,p,true),after=measure(w,h,p,false)
    results.push({id:p.id,w,cut:p.scenes[0].motif||p.scenes[0].cut,before,after})
   }
 }
 return results
}
;(async()=>{
 const browser=await chromium.launch({args:['--disable-gpu','--disable-renderer-backgrounding']})
 const output=[],errors=[]
 try{
 const worker=async()=>{
 const page=await browser.newPage()
 page.on('pageerror',e=>errors.push(e.message))
 await page.addScriptTag({path:'audit/player/player.js'})
 while(groups.length){
  const group=groups.shift()
  await page.addScriptTag({path:'audit/lib/'+group+'/draw.js'})
  const rows=works.filter(p=>p.division===group).filter((p,i)=>i%249===0).slice(0,10)
  output.push(...await page.evaluate(evaluate,{rows}))
 }
 }
 const page=await browser.newPage()
 await page.addScriptTag({path:'audit/player/player.js'})
 const tests=await page.evaluate(evaluate,{rows:cuts,synthetic:true})
 const stats=data=>{
  const median=(scenario,prop)=>{
   const v=data.map(x=>x[scenario][prop]).sort((a,b)=>a-b)
   return (v[Math.floor((v.length-1)/2)]+v[Math.floor(v.length/2)])/2
  }
  return {n:data.length,original:median('before','peak'),soft:median('after','peak'),pixelOriginal:median('before','pixel'),pixelSoft:median('after','pixel'),lower:data.filter(x=>x.before.peak>x.after.peak).length}
 }
 console.log('Synthetic',stats(tests))
 for(const cut of cuts)console.log(cut,stats(tests.filter(x=>x.cut===cut)))
 await Promise.all(Array.from({length:6},worker))
 assert.deepEqual(errors,[])
 const results=stats(output)
 console.log('Artwork',results)
 fs.writeFileSync('audit/cuts.json',JSON.stringify({synthetic:stats(tests),art:results,tests,output}))
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

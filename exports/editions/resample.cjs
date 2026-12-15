const fs=require('node:fs'),{chromium}=require('playwright-core')
const projects=require('./audit/works.json').slice(20000)
function resample(tasks){
 const can=document.createElement('canvas'),c=can.getContext('2d',{willReadFrequently:true})
 return tasks.map(({p,j,layout})=>{
   const [w,h]=[[1440,776],[390,714],[768,900]][layout]
   can.width=168;can.height=Math.round(h*168/w)
   c.setTransform(168/w,0,0,can.height/h,0,0)
   const diffs=[]
   let first=null
   for(let i=0;i<9;i++){
     c.save();c.fillStyle=p.colors[0];c.fillRect(0,0,w,h)
     Studio.draw(c,w,h,p,p.scenes[j],.0525+i*.111,.5,.5,0);c.restore()
     const pix=c.getImageData(0,0,can.width,can.height).data
     if(first){
       let n=0
       for(let k=0;k<pix.length;k++)n+=Math.abs(first[k]-pix[k])
       diffs.push(n/(.75*pix.length))
     }else first=pix
   }
   return [p.id,p.scenes[j].name,w,+Math.max(...diffs).toFixed(4)]
 })
}
;(async()=>{
 const browser=await chromium.launch({args:['--disable-gpu']})
 const out=[]
 try{
 for(const g of new Set(projects.map(p=>p.division))){
 const proof=require('./audit/'+g+'.json')
 const todo=[]
 projects.filter(r=>r.division===g).forEach((p,i)=>{
  p.scenes.forEach((s,j)=>{
    const checks=proof[i].layouts.map(l=>l[j][1])
    const d=Math.min(...checks)
    if(d<1)todo.push({p,j,layout:checks.indexOf(d)})
  })
 })
 if(!todo.length)continue
 const page=await browser.newPage()
 await page.addScriptTag({path:'audit/lib/'+g+'/draw.js'})
 console.log(g,todo.length)
 while(todo.length)out.push(...await page.evaluate(resample,todo.splice(0,64)))
 await page.close()
 }
 }finally{await browser.close()}
 out.sort((a,b)=>a[3]-b[3])
 console.log(out.length,out.filter(x=>x[3]<.1).length,out.slice(0,6))
 fs.writeFileSync('audit/resample.json',JSON.stringify(out))
})()

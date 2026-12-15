const {chromium}=require('playwright-core'),fs=require("node:fs")
;(async()=>{
const browser=await chromium.launch()
const report={}
try{
 for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
 const p=await browser.newPage({viewport:{width,height}})
 for(const which of ['before','after']){
 await p.goto(which==='before'?'file://'+process.cwd()+'/audit/first/E00425.html':'http://127.0.0.1:4324/projects/00/E00425.html')
 await p.waitForSelector('canvas[data-ready=yes]')
 report[which+width]=await p.evaluate(()=>{
 const data=[],canvas=document.querySelector('canvas'),slider=document.querySelector('#timeline')
 const temp=document.createElement('canvas'),ctx=temp.getContext('2d',{willReadFrequently:true})
 temp.width=180;temp.height=Math.round(180*canvas.height/canvas.width)
 let prev
 const max=(l)=>Math.max(...l)
 for(let i=0;i<=31*24;i++){
  slider.value=(i===744?0:i/24);slider.dispatchEvent(new Event('input'))
  ctx.drawImage(canvas,0,0,temp.width,temp.height)
  const pix=ctx.getImageData(0,0,temp.width,temp.height).data
  if(prev){
   let sum=0
   for(let j=0;j<pix.length;j++)sum+=Math.abs(pix[j]-prev[j])
   data.push(sum/(pix.length*.75))
  }
  prev=pix
 }
 return {width:canvas.width,height:canvas.height,frames:data.length+1,worstChange:max(data),boundaryMax:[7,14,21,26,31].map(time=>max(data.slice(24*time-36,24*time))),loop:data.at(-1),stationary:data.filter(x=>x===0).length}
 })
 }
 await p.close()
 }
 console.log(report)
 fs.writeFileSync('audit/tyenn-motion.json',JSON.stringify(report))
}finally{await browser.close()}})()

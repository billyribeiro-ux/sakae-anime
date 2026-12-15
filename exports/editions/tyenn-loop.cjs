const {chromium}=require('playwright-core'),fs=require('node:fs')
;(async()=>{
 const browser=await chromium.launch()
 const out={}
 try{for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
 const p=await browser.newPage({viewport:{width,height}})
 await p.goto('http://127.0.0.1:4324/projects/00/E00425.html')
 await p.waitForSelector('canvas[data-ready=yes]')
 out[width]=await p.evaluate(()=>{
 const canvas=document.querySelector('#screen'),slider=document.querySelector('#timeline')
 const snap=t=>{
 slider.value=t;slider.dispatchEvent(new Event('input'))
 return canvas.getContext('2d').getImageData(0,0,canvas.width,canvas.height).data
 }
 const diff=(a,b)=>{let sum=0;for(let i=0;i<a.length;i++)sum+=Math.abs(a[i]-b[i]);return sum/(a.length*.75)}
 return [7,14,21,26,31].map(cue=>{
 const start=snap(cue%31)
 return {cue,previousMillisecond:diff(start,snap(cue-.001)),followingMillisecond:diff(start,snap(cue%31+.001)),end:cue===31?diff(start,snap(31)):null}
 })
 })
 await p.close()
 }}finally{await browser.close()}
 fs.writeFileSync('audit/tyenn-loop.json',JSON.stringify(out))
 console.log(out)
})()

const { chromium }=require("playwright-core"),fs=require('node:fs');
(async()=>{const browser=await chromium.launch()
try{
 for(const [width,height]of [[1440,900],[390,844],[768,1024]]){
 const page=await browser.newPage({viewport:{width,height}})
 page.on('pageerror',e=>{throw e})
 await page.goto('http://127.0.0.1:4324/projects/00/E00425.html')
 await page.waitForSelector('canvas[data-ready=yes]')
 const res=await page.evaluate(()=>{
 const t=document.querySelector('#timeline'),c=document.querySelector('canvas'),z=document.createElement('canvas'),w=innerWidth>1000?480:210,h=Math.round(w*c.height/c.width)
 z.width=w*5;z.height=h*4;const a=z.getContext('2d')
 for(const [j,start]of [0,7,14,21,26].entries())for(const [i,f]of [.025,.39,.74,.91].entries()){
 t.value=start+f*(j<3?7:5);t.dispatchEvent(new Event('input'));a.drawImage(c,w*j,h*i,w,h)
 }
 return z.toDataURL('image/jpeg',.92)})
 fs.writeFileSync('audit/'+process.argv[2]+width+'.jpg',Buffer.from(res.split(',')[1],'base64'));await page.close()
 }
}finally{await browser.close()}})()

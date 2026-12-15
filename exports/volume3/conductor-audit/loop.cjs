const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
;(async()=>{const b=await chromium.launch({args:['--use-angle=metal','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']});try{
const page=await b.newPage({viewport:{width:1440,height:900}}),errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('console',m=>{if(m.type()==='error')errors.push(m.text());console.log(m.text().slice(0,200))})
await page.goto('http://127.0.0.1:4322/?scene=V21970')
await page.waitForSelector('canvas[data-ready=yes]')
await page.getByLabel('Playback time').fill('0')
await page.getByRole('button',{name:'Play',exact:true}).click()
const result=await page.evaluate(()=>new Promise(resolve=>{
 const frames=[],slider=document.querySelector('nav input')
 let start=0,last=0,position=0,stamp=0
 function step(t){
   if(!start)start=t
   const now=+slider.value
   if(last)frames.push(t-last)
   if(t>stamp+2000){stamp=t;console.log('time, position, frames, visibility, paused '+[t-start,now,frames.length,document.visibilityState,!!document.querySelector('[aria-label=Play]')])}
   if((position>43.9&&now<1)||t-start>73000){
     const n=frames.length
     frames.sort((a,b)=>a-b)
     resolve({wallTime:t-start,position,now,frames:n,p50:frames[Math.floor(.5*n)],p95:frames[Math.floor(.95*n)],p99:frames[Math.floor(.99*n)],max:frames[n-1],above25ms:frames.filter(t=>t>25).length})
   }else{last=t;position=now;requestAnimationFrame(step)}
 }
 requestAnimationFrame(step)
}))
console.log({result,errors})
fs.writeFileSync('conductor-audit/full-loop.json',JSON.stringify({result,errors}));assert.deepEqual(errors,[])
}finally{await b.close()}})()

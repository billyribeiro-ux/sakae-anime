const {chromium}=require('playwright-core')
;(async()=>{
const b=await chromium.launch({args:['--use-angle=metal']})
try{
const page=await b.newPage({viewport:{width:1440,height:900},deviceScaleFactor:.33})
page.on('console',msg=>{if(!['info','log','debug'].includes(msg.type()))console.log(msg.type(),msg.text().slice(0,240))})
page.on('pageerror',e=>console.log('error',e.message.slice(0,240)))
await page.addInitScript(()=>{
const get=HTMLCanvasElement.prototype.getContext
window.gl=new Set()
HTMLCanvasElement.prototype.getContext=function(name,...args){
 const ctx=get.apply(this,[name,...args])
 if(ctx&&name.includes('webgl'))gl.add(ctx)
 return ctx
}
})
await page.goto('http://127.0.0.1:7653/')
await page.waitForFunction(()=>window.show)
for(let j=0;j<20;j++){
 const n=25*j+9
 await page.evaluate(i=>window.show(i),n)
 await page.waitForSelector('canvas[data-rendered="true"]',{timeout:3000})
 const active=await page.evaluate(()=>[...gl].filter(x=>!x.isContextLost()).length)
 await page.evaluate(()=>window.show(-1))
 await page.waitForSelector('canvas',{state:'detached'})
 console.log(n,active,await page.evaluate(()=>[...gl].map((x,id)=>x.isContextLost()?null:id).filter(i=>i!==null)))
}
}finally{await b.close()}
})()

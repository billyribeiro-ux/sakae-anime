const {chromium}=require("playwright-core"),fs=require('node:fs')
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage({deviceScaleFactor:.5})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e.message);if(errors.length<4)console.log(e.message)})
 p.on('console',m=>{if(m.type()!=='debug'&&errors.length<8){errors.push(m.text());console.log(m.text().slice(0,120))}})
 await p.route('http://localhost/**',route=>{let name=new URL(route.request().url()).pathname;return route.fulfill({path:'build'+(name==='/'?'/index.html':name)})})
 await p.goto("http://localhost/")
 await p.waitForFunction(()=>typeof window.switch==='function')
 for(const [w,h] of [[1440,900],[768,1024],[390,844]]){
   await p.setViewportSize({width:w,height:h})
   let fail=[]
   for(let i=0;i<45;i++){
    const result=await p.evaluate(async i=>{
      window.switch(i)
      window.motion(i%2)
      await new Promise(requestAnimationFrame)
      const box=x=>document.querySelector(x).getBoundingClientRect(),B=box('button'),T=box('h1'),A=box('figure'),H=box('header')
      return [T.top-H.bottom,B.top-T.bottom,B.top-A.bottom,A.top-H.bottom,innerWidth-T.right,T.left]
    },i)
    if(result.some(x=>x< -1))fail.push([i,result.map(Math.round)])
    if(i<6)await p.screenshot({path:w+'-'+i+'.jpg'})
   }
   console.log(w,fail.length,fail.slice(0,3))
   await p.locator('button').click()
 }
 console.log(errors.length,errors.slice(0,3))
 }finally{await b.close()}
})()

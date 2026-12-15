const {chromium}=require('./probe/node_modules/playwright-core')
const ids=require('./ids.json')
const dir=__dirname+'/probe/build'
;(async()=>{
 const b=await chromium.launch()
 try{
 const page=await b.newPage({viewport:{width:1440,height:900},reducedMotion:'reduce'})
 await page.route('**/*',route=>{
 const url=new URL(route.request().url())
 return route.fulfill({path:dir+(url.pathname==='/'?'/200.html':url.pathname)})
 })
 for(const id of ids){
   await page.goto('http://study.local/?i='+ids.indexOf(id))
   await page.locator('main').waitFor()
   const data=await page.evaluate(()=>{
     const car=document.querySelector('g.car')
     if(!car)return []
     const rail=document.querySelector('path[data-rail]')
     const pt=rail.getPointAtLength(rail.getTotalLength()*.44)
     const calc=()=>{const m=car.getCTM(),w=car.ownerSVGElement.getCTM().inverse().multiply(m);return [Math.round(w.e-pt.x),Math.round(w.f-pt.y)]}
     const orig=calc()
     car.style.offsetAnchor='0px 0px'
     const a=calc()
     car.style.offsetAnchor='auto'
     const d=calc()
     car.style.transformBox='fill-box'
     car.style.offsetAnchor='center'
     const c=calc()
     return {orig,a,d,c}
   })
   console.log(id,data)
 }
 }finally{await b.close()}
})()

const fs=require('fs'),path=require('path')
const sharp=require('/Users/billyribeiro/model-data-bank/projects/sakae-anime/verifiers/harness/node_modules/.pnpm/sharp@0.35.6_@types+node@25.9.13/node_modules/sharp')
const {chromium}=require('./probe/node_modules/playwright-core')
const ids=require('./ids.json'),tasks=ids.toReversed(),dir=__dirname+'/probe/build'
async function run(){
 const browser=await chromium.launch()
 async function next(){
 const page=await browser.newPage()
 await page.route('**/*',route=>{
  const url=new URL(route.request().url())
  if(url.host!=='study.local')return route.abort()
  return route.fulfill({path:dir+(url.pathname==='/'?'/200.html':url.pathname)})
 })
 page.setDefaultTimeout(4000)
 while(tasks.length){
  const id=tasks.shift()
  const name='SFT-'+id.slice(1,3)+'-O'+id.slice(3)
  const extra=false
  for(const [width,height] of [[390,844],[768,1024],[1440,900]]){
   try{
    await page.setViewportSize({width,height})
    await page.goto('http://study.local/?i='+ids.indexOf(id))
    await page.locator('main').waitFor()
    await page.evaluate(()=>document.fonts.ready)
    await page.waitForTimeout(65)
    const clips=await page.evaluate(()=>{
      const faults=[]
      for(const el of document.querySelectorAll('main p,main h1,main button,main output,main small')){
       const box=el.getBoundingClientRect()
       const label=el.tagName+':'+el.textContent.slice(0,15)
       if(['P','H1','OUTPUT'].includes(el.tagName)){
        const range=document.createRange()
        range.selectNodeContents(el)
        const r=range.getBoundingClientRect()
        if(r.left < -2 || r.top < -2 || r.bottom > innerHeight + 2 || r.right > innerWidth + 2)faults.push([label,'range overflow',Math.round(r.left),Math.round(r.right),Math.round(r.top),Math.round(r.bottom)])
        const area=document.elementsFromPoint(box.x+box.width/2,box.y+box.height/2)
        if(area.some(item=>item.tagName==='FIGURE'))faults.push([label,'under art'])
       }
       const inside=el.scrollWidth-el.clientWidth
       if(inside>6&&!el.querySelector('span') && el.clientWidth>0)faults.push([label,'excess',inside])
       if(box.top<0||box.left<0||box.bottom>innerHeight||box.right>innerWidth)faults.push([label, 'offscreen'])
       if(el.tagName==='BUTTON'&&document.elementFromPoint(box.x+box.width*.5,box.y+box.height*.5)!==el)faults.push([label,'unclickable'])
      }
      return faults
    })
    fs.appendFileSync("geometry.ndjson", JSON.stringify({name,width,height,clips,sha:require('crypto').createHash('sha256').update(fs.readFileSync('probe/src/lib/scenes/'+id+'.svelte')).digest('hex')})+'\n')
    if(clips.length)console.log(id,width,JSON.stringify(clips))
    if(extra&&width!==768){
      const buf=await page.screenshot({type:'jpeg',quality:79})
      await sharp(buf).resize({height:117}).png().toFile('mini/'+name+'-'+width+'.png')
    }
   }catch(e){console.log('FAIL',id,width,e.message.slice(0,80))}
  }
 }
 }
 try{await Promise.all([next()])}finally{await browser.close()}
}
run()

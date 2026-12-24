const fs=require('fs'),assert=require('node:assert/strict')
const {chromium}=require('./show/app/node_modules/playwright-core')
const stage=process.argv[2]==='stage',root='/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site'
const url=stage?'http://stage.local/':'http://127.0.0.1:4320/'
async function run(b,w,h){
 const page=await b.newPage({viewport:{width:w,height:h},hasTouch:w<900,reducedMotion:'reduce'})
 const issues=[]
 page.on('pageerror',e=>issues.push(e.message.slice(0,128)))
 page.on('console',e=>{if(e.type()==='error')issues.push(e.text().slice(0,100))})
 page.on('response',r=>{if(r.status()>=400)issues.push(r.url())})
 if(stage)await page.route('**/*',r=>{
    const u=new URL(r.request().url())
    if(u.host!=='stage.local')return r.abort()
    const p=u.pathname
    const f=p==='/gallery.html'?__dirname+p:p==='/'?__dirname+'/show/app/build/200.html':p.startsWith('/_app/')?__dirname+'/show/app/build'+p:root+p
    return fs.existsSync(f)?r.fulfill({path:f}):r.abort()
 })
 page.setDefaultTimeout(7500)
 async function gallery(dest,n){
    await page.goto(url+dest)
    const frame=page.frameLocator('iframe')
    await frame.locator('#grid article').first().waitFor()
    const count=await frame.locator('#count').innerText()
    assert.equal(count.toLowerCase(),n.toLocaleString('en-US')+' / 10,000 scenes')
    const overflow=await frame.locator('body').evaluate(()=>document.documentElement.scrollWidth-innerWidth)
    assert.equal(overflow,0)
    return frame
 }
 let frame=await gallery('',10000)
 const card=frame.locator('#grid article').first()
 await card.locator('img').evaluate(e=>e.decode())
 await page.waitForTimeout(250)
 await page.screenshot({path:'gallery-'+w+'.jpg',quality:88})
 await frame.locator('[data-size=phone]').click()
 assert.match(await card.locator('img').getAttribute('src'),/-m.webp$/)
 await frame.locator('[data-size=motion]').click()
 assert.match(await card.locator('img').getAttribute('src'),/motion/)
 await frame.locator('[data-size=desktop]').click()
 await frame.locator('#pager select').selectOption('124')
 const id=await card.getAttribute('data-id')
 await frame.locator('input').fill(id)
 assert.equal(await frame.locator('#grid article').count(),1)
 await card.locator('.star').click()
 await frame.locator('#pinned').click()
 assert.equal(await frame.locator('#grid article').count(),1)
 await card.locator('.star').click()
 await frame.locator('#blank').waitFor()
 await frame.locator('#clear').click()
 await frame.locator('#pager select').selectOption('1')
 const mid=await card.getAttribute('data-id')
 await card.locator('a').click()
 await page.locator('[data-study="'+mid+'"]').waitFor({state:'attached'})
 await page.keyboard.press('ArrowRight')
 await page.locator('[data-study]:not([data-study="'+mid+'"])').waitFor({state:'attached'})
 await page.keyboard.press('ArrowLeft')
 await page.locator('[data-study="'+mid+'"]').waitFor({state:'attached'})
 await page.keyboard.press('Escape')
 await frame.locator('#grid [data-id="'+mid+'"]').waitFor({state:'attached'})
 assert.equal(await frame.locator('#pager select').inputValue(),'1')
 frame=await gallery('?volume=100',5200)
 if(!stage){
    await card.locator('aside button').first().click()
    await frame.locator('pre').filter({hasText:'seed'}).waitFor()
    await frame.locator('#close').click()
 }
 await frame.locator('#tech').selectOption('Scroll choreography')
 assert.match(await frame.locator('#count').innerText(),/3,655/)
 await card.locator('a').click()
 await page.locator('[data-study]').waitFor({state:'attached'})
 await page.evaluate(()=>window.scrollTo(0,500))
 await page.waitForTimeout(135)
 assert.ok(await page.evaluate(()=>scrollY>0))
 await page.keyboard.press('ArrowRight')
 await page.waitForTimeout(300)
 assert.equal(await page.evaluate(()=>scrollY),0)
 await gallery('?volume=14',1600);await gallery('?volume=15',3200);await gallery('?volume=99',4800);await gallery('?volume=113',400)
 const grid=await gallery('?dept=4',834)
 await grid.locator('#world').selectOption({index:1})
 assert.match(await grid.locator('#count').innerText(),/^8[34] /)
 if(!stage){
    for(const name of ['collections','evidence']){
       await page.goto(url+'ten/'+name+'.html')
       assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth-innerWidth),0)
       await page.screenshot({path:name+'-'+w+'.jpg',quality:86})
    }
 }
 assert.deepEqual(issues,[])
 console.log('ok',w,h)
 await page.close()
}
;(async()=>{
 const b=await chromium.launch({args:['--use-angle=metal']})
 try{await Promise.all([[390,844],[768,1024],[1440,900]].map(([w,h])=>run(b,w,h)))}finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1})

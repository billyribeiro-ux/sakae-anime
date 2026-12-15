const {chromium}=require('playwright-core'),fs=require('node:fs')
const results=require('./audit/metropolis.json'),works=require('./audit/works.json').filter(r=>r.division==='metropolis')
const first=['E50308','E50796','E51445','E50273','E51977']
const samples=works.filter(p=>first.includes(p.id)).map(p=>{
 const index=p.scenes.findIndex(s=>s.view===17)
 const spread=results.find(r=>r.id===p.id).layouts[2][index][0]
 return {p,index,layout:2,spread}
})
const examples=process.argv.includes('--compare')?samples:results.flatMap((r,i)=>r.layouts.flatMap((shots,layout)=>shots.map(([spread],index)=>({spread,layout,index,p:works[i]})))).sort((a,b)=>a.spread-b.spread).slice(0,8)
;(async()=>{
 const browser=await chromium.launch()
 try{
 const page=await browser.newPage({viewport:{width:1060,height:920}})
 await page.addScriptTag({path:'audit/lib/metropolis/draw.js'})
 await page.evaluate(samples=>{
 document.body.style='display:grid;grid-template-columns:repeat(4,1fr);background:#18171a;color:#eee;font:13px monospace;gap:4px'
 for(const {p,index,layout,spread}of samples){
 const s=p.scenes[index], [w,h]=[[1440,776],[390,714],[768,900]][layout]
 const div=document.createElement('div')
 div.textContent=p.id+' '+s.name+' '+spread
 const cv=document.createElement('canvas')
 cv.style='display:block;width:255px'
 cv.width=w;cv.height=h
 const c=cv.getContext('2d')
 Studio.draw(c,w,h,p,s,.36,.5,.5,0)
 div.append(cv)
 document.body.append(div)
 }
 },examples)
 await page.screenshot({path:process.argv.includes('--compare')?'audit/lightwell-after.jpg':'audit/dimmest.jpg',quality:93,fullPage:true})
 }finally{await browser.close()}
})()

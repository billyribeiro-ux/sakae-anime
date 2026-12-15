const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict')
const {chromium}=require('playwright-core')
const works=require('./audit/works.json').filter(p=>p.division==='puzzles')
const studio=vm.runInNewContext(fs.readFileSync('audit/lib/puzzles/draw.js','utf8')+';Studio')
const sizes=[[390,714],[768,900],[1440,776]]
let rounds=0,hits=0
for(const p of works)for(const [j,s] of p.scenes.entries()){
 assert.ok(s.odd>=0&&s.odd<s.total&&Number.isInteger(s.odd))
 for(const [w,h] of sizes){
  const cols=w===768?(s.total<=9?3:4):w<h? s.total===8?2:3 : s.total===12?4:s.total===9?3:s.total>=10?5:s.total/2
  const header=Math.min(h*.14,92),rows=Math.ceil(s.total/cols)
  const dx=Math.min(w*.93/cols,(h-header)*.94/rows*1.43),dy=Math.min((h-header)*.94/rows,dx*1.3)
  for(let i=0;i<s.total;i++){
   const row=Math.floor(i/cols),n=Math.min(cols,s.total-row*cols)
   const x=w/2+dx*(i%cols-(n-1)/2),y=h/2+header*.42+dy*(row-(rows-1)/2)
   assert.ok(x>=22&&x<=w-22&&y>=22&&y<=h-22)
   s.solved=false
   studio.pick(p,j,w,h,x/w,y/h,'tap')
   assert.equal(s.guess,i)
   assert.equal(s.solved,i===s.odd)
   hits++
  }
 }
 s.solved=false;s.cursor=0
 for(let i=0;i<s.odd;i++)studio.pick(p,j,390,714,.5,.5,'d')
 studio.pick(p,j,390,714,.5,.5,'Enter')
 assert.ok(s.solved)
 rounds++
}
;(async()=>{
 const b=await chromium.launch()
 try{
 const p=await b.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'})
 await p.goto('http://127.0.0.1:4324/projects/27/E27501.html')
 const canvas=p.locator('canvas')
 await canvas.focus()
 for(const [j,s] of works[0].scenes.entries()){
  assert.equal(await canvas.getAttribute('data-scene'),String(j))
  for(let i=0;i<s.odd;i++)await p.keyboard.press('d')
  await p.keyboard.press('Enter')
  await p.screenshot({path:'audit/round'+j+'.jpg'})
  await p.keyboard.press('Enter')
 }
 assert.equal(await canvas.getAttribute('data-scene'),'0')
 console.log({rounds,hits})
 fs.writeFileSync('audit/games.json',JSON.stringify({rounds,hits,keyboardLoop:true}))
 }finally{await b.close()}
})()

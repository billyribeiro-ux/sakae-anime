const fs=require('node:fs'),path=require('node:path'),mods='./node_modules/.pnpm',sharp=require(path.resolve(mods,fs.readdirSync(mods).find(s=>s.startsWith('sharp@')),'node_modules/sharp'))
const rows=require('./audit/works.json')
;(async()=>{
 const ids=[]
 for(let a=0;a<4;a++){
  const series=rows.slice(a*2500,a*2500+2500)
  const pool=series.filter(r=>fs.existsSync('build/covers/'+r.id.slice(1,3)+'/'+r.id+'.webp'))
  const set=Array.from({length:25},(_,i)=>pool[Math.floor((i+.24)*pool.length/25)])
  ids.push(set.map(x=>x.id))
  const composite=await Promise.all(set.map(async({id},i)=>({input:await sharp('build/covers/'+id.slice(1,3)+'/'+id+'.webp').resize(212,116).png().toBuffer(),left:i%5*213,top:Math.floor(i/5)*117})))
  await sharp({create:{width:1065,height:585,channels:3,background:'#fff'}}).composite(composite).jpeg({quality:88}).toFile('audit/contact'+a+'.jpg')
 }
 fs.writeFileSync('audit/contact.json',JSON.stringify(ids))
})()

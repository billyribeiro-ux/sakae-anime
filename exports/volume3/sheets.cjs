const {chromium}=require('playwright-core'),fs=require('node:fs'),crypto=require('node:crypto'),path=require('node:path')
const modules='./node_modules/.pnpm',sharp=require(path.resolve(modules,fs.readdirSync(modules).find(s=>s.startsWith('sharp@')),'node_modules/sharp'))
sharp.concurrency(1);sharp.cache(false)
const fs2=require('./static/index.json'),all=fs2.filter(x=>fs.existsSync('images/'+x.id+'.webp')),seen=new Set()
const found=all.filter(x=>{if(seen.has(x.collection))return false;seen.add(x.collection);return true})
async function go(){
for(const g of ['scroll','art','film','cinema','spatial','enterprise','audio','gesture','shader','simulation']){
 const a=found.filter(x=>x.category===g).slice(0,25)
 if(!a.length)continue
 const items=await Promise.all(a.map(async(x,i)=>({input:await sharp('images/'+x.id+'.webp').resize(225,132).png().toBuffer(),left:i%5*226,top:Math.floor(i/5)*133})))
 await sharp({create:{width:1130,height:Math.ceil(a.length/5)*133,channels:3,background:'#111'}}).composite(items).jpeg().toFile(g+'.jpg')
 console.log(g,a.map(x=>x.id).join(' '))
}
}
go()

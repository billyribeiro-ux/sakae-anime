const fs=require('node:fs'),path=require('node:path'),mods='./node_modules/.pnpm',sharp=require(path.resolve(mods,fs.readdirSync(mods).find(s=>s.startsWith('sharp@')),'node_modules/sharp'))
const rows=require('./build/current.json'),categories=[...new Set(rows.map(x=>x.category))]
const bytes=(id,label='thumb')=>'build/'+label+'/'+id.slice(1,3)+'/'+id+'.webp'
async function run(){
 for(const g of categories){
    if(process.argv.length>2&&!process.argv.slice(2).includes(g))continue
    const pool=rows.filter(x=>x.category===g),set=[]
    for(let i=0;i<10;i++)for(let j=0;j<2;j++){
       const k=i*100+40*j+(i*7+j*11)%20
       const x=[pool[k],pool[k-k%20],pool[k-k%100]].find(r=>fs.existsSync(bytes(r.id)))
       if(x)set.push(x.id)
    }
    if(!set.length)continue
    const items=await Promise.all(set.map(async(id,i)=>({input:await sharp(bytes(id)).resize(232,136).png().toBuffer(),left:i%5*233,top:Math.floor(i/5)*137})))
    await sharp({create:{width:1165,height:548,channels:3,background:'#111'}}).composite(items).jpeg({quality:84}).toFile('audit/'+g+'.jpg')
    console.log(g,set.join(' '))
 }
}
run()

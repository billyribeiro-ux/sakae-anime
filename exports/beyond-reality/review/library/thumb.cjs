const fs=require('fs'),path=require('path')
const dep=__dirname+'/workers/100/verifiers/harness/node_modules/.pnpm'
const sharp=require(path.join(dep,fs.readdirSync(dep).find(x=>x.startsWith('sharp@')),'node_modules/sharp'))
const out=process.cwd().replace('/private/tmp/sakae7','/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site/archive/thumbs')
fs.mkdirSync(out,{recursive:true})
const rows=require('./records.json').filter(([r])=>r.volume<=2)
Promise.all(Array.from({length:6},async()=>{
while(rows.length){
 const [r,src]=rows.pop()
 for(const [fn,end,width] of [['enterprise_desktop_1440x900_t1500','',1024],['mobile_390x844_t600','-m',390]]){
  await sharp(src+'/renders/'+fn+'.png').resize({width}).webp({quality:86,effort:3}).toFile(out+'/'+r.id+end+'.webp')
 }
}
})).catch(e=>{console.error(e);process.exitCode=1})

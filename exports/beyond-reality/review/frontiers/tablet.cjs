const fs=require('fs'),path=require('path')
const dep=__dirname+'/workers/102/verifiers/harness/node_modules/.pnpm'
const sharp=require(path.join(dep,fs.readdirSync(dep).find(x=>x.startsWith('sharp@')),'node_modules/sharp'))
const dir=__dirname+'/tabletwebp'
fs.mkdirSync(dir,{recursive:true})
sharp.concurrency(2)
const tasks=[]
for(const id of require('./order.json')){
 const png='tablets/'+id+'.png',dest=dir+'/'+id+'.webp'
 if(!fs.existsSync(png)){console.log('missing',png);continue}
 if(!fs.existsSync(dest)||fs.statSync(dest).mtimeMs<fs.statSync(png).mtimeMs)tasks.push([png,dest])
}
console.log(tasks.length,'tablet previews to convert')
Promise.all(Array.from({length:2},async()=>{while(tasks.length){
 const [png,dest]=tasks.shift()
 const item=await sharp(png).webp({quality:89,effort:3}).toFile(dest)
 if(item.width!==384||item.height!==512)console.log(png,item.width,item.height)
}})).catch(e=>{console.error(e);process.exitCode=1})

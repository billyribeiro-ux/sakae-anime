const fs=require('fs'),path=require('path')
const dep=__dirname+'/workers/102/verifiers/harness/node_modules/.pnpm'
const sharp=require(path.join(dep,fs.readdirSync(dep).find(x=>x.startsWith('sharp@')),'node_modules/sharp'))
const dir=__dirname+'/thumbs'
fs.mkdirSync(dir,{recursive:true})
sharp.concurrency(2)
const tasks=[]
for (const team of ['product','type','studio','spatial']){
 const src=__dirname+'/'+team+'/scenes/'
 for(const id of fs.readdirSync(src).filter(x=>x.startsWith("SFT-"))){
   for(const [name,post,w] of [['enterprise_desktop_1440x900_t1500','',1024],['mobile_390x844_t600','-m',390]]){
    const png=src+id+'/renders/'+name+'.png'
    const dest=dir+'/'+id+post+'.webp'
    if(fs.existsSync(png)&&(!fs.existsSync(dest)||fs.statSync(dest).mtimeMs<fs.statSync(png).mtimeMs))tasks.push([png,dest,w])
   }
 }
}
console.log(tasks.length,'thumbnails to build')
Promise.all(Array.from({length:4},async()=>{while(tasks.length){
 const [png,dest,w]=tasks.shift()
 await sharp(png).resize({width:w}).webp({quality:86,effort:3}).toFile(dest)
}})).catch(e=>{console.error(e);process.exitCode=1})

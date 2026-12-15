const path=require('path'),fs=require('fs')
const sharp=require(path.resolve('verifiers/harness/node_modules/.pnpm/sharp@0.35.6_@types+node@25.9.13/node_modules/sharp'))
;(async()=>{
const args=process.argv.slice(2)
const tiles=[]
let idx=0
for(const n of args){
 const dir=__dirname+'/scenes/'+n+'/renders/'
 const left=idx%4*306,top=Math.floor(idx/4)*152
 for(const [x,fn] of [[0,'enterprise_desktop_1440x900_t1500'],[231,'mobile_390x844_t600']]){
 const png=__dirname+(x?'/tests/':'/desktop/')+n+'.png'
 if(!fs.existsSync(png)) {console.log('missing',n); continue}
 const input=await sharp(png).resize({height:142}).png().toBuffer()
 tiles.push({input,left:left+x,top})}
 idx++
}
await sharp({create:{width:1224,height:Math.ceil(idx/4)*152,channels:3,background:'#747478'}}).composite(tiles).png().toFile(__dirname+'/pairs.png')
})()

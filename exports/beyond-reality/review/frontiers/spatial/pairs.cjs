const path=require('path'),fs=require('fs')
const sharp=require(path.resolve('verifiers/harness/node_modules/.pnpm/sharp@0.35.6_@types+node@25.9.13/node_modules/sharp'))
;(async()=>{
const args=process.argv.slice(2)
const tiles=[]
let idx=0
for(const n of args){
 const dir=__dirname+'/../'+process.env.TEAM+'/scenes/'+n+'/renders/'
 const left=idx%2*314,top=Math.floor(idx/2)*154
 for(const [x,fn] of [[0,'enterprise_desktop_1440x900_t1500'],[240,'mobile_390x844_t600']]){
 const png=dir+fn+'.png'
 if(!fs.existsSync(png)) {console.log('missing',n); continue}
 const input=await sharp(png).resize({height:148}).png().toBuffer()
 tiles.push({input,left:left+x,top})}
 idx++
}
await sharp({create:{width:628,height:Math.ceil(idx/2)*154,channels:3,background:'#747478'}}).composite(tiles).png().toFile(__dirname+'/../'+process.env.TEAM+'/pairs.png')
})()

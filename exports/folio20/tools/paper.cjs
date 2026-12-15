// Print a suite of monochrome watercolor washes for the plates, one WebGL context per sheet.
const {chromium}=require('playwright-core')
const fs=require('node:fs'),path=require('node:path')
const to=path.join(__dirname,'../static/press')
fs.mkdirSync(to,{recursive:true})
async function render(){
 const b=await chromium.launch({args:['--use-angle=metal']})
 try {
 for(let k=0;k<10;k++){
 const p=await b.newPage()
 p.on('pageerror',e=>console.error(e.message))
 await p.addScriptTag({path:require.resolve('p5')})
 await p.addScriptTag({path:path.join(path.dirname(require.resolve('p5.brush')),'../dist/p5.brush.js')})
 const val=await p.evaluate(k=>new Promise((done,fail)=>{
    new p5(p=>{
     brush.instance(p)
     p.setup=()=>{
       p.pixelDensity(1)
       p.createCanvas(720,720,p.WEBGL)
       brush.load()
       p.randomSeed(7951+k)
       p.noiseSeed(897+k)
       brush.seed(k+432)
       p.noLoop()
     }
     p.draw=()=>{
      try{
       p.background(248)
       brush.noStroke()
       brush.bleed(.15)
       brush.fillTexture(.9,.8)
       for(let i=0;i<17;i++){
        brush.fill('#373334',p.random(20,82))
        const x=p.random(-450,450),y=p.random(-450,450),r=p.random(80,360)
        brush.polygon(Array.from({length:13},(_,j)=>[x+Math.sin(j*.483)*r*p.random(.55,1.05),y+Math.cos(j*.483)*r*p.random(.55,1.05)]))
       }
       brush.noFill()
       brush.set('2B','#342c27',1)
       for(let i=0;i<36;i++){
        const y=p.random(-400,400)
        brush.line(p.random(-400,250),y,p.random(-250,400),y+p.random(-68,58))
       }
       brush.reDraw()
       brush.reBlend()
       done(p.canvas.toDataURL("image/webp",.94))
      }catch(e){fail(e.stack)}
     }
    })
    setTimeout(()=>fail('timed out'),6000)
 }),k)
 const f=path.join(to,k+'.webp')
 fs.writeFileSync(f,Buffer.from(val.split(',')[1],'base64'))
 console.log(f,fs.statSync(f).size)
 await p.close()
 }
 }finally{await b.close()}
}
render()

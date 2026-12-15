const {chromium}=require('playwright-core'),fs=require('node:fs'),assert=require('node:assert/strict')
const division=process.argv[2],rows=require(process.env.FOLIO_ROWS?'./'+process.env.FOLIO_ROWS:'./audit/works.json').filter(r=>r.division===division).slice(0,+process.env.LIMIT||2500)
const deps=['audit/player/player.js','audit/lib/'+division+'/draw.js']
const starts=Date.now()
function inspect(works){
 const canvas=document.createElement('canvas'),c=canvas.getContext('2d',{willReadFrequently:true,alpha:false})
 const small=document.createElement('canvas'),q=small.getContext('2d',{willReadFrequently:true})
 small.width=42;small.height=29
 const out=document.createElement('canvas'),o=out.getContext('2d',{willReadFrequently:true})
 const digest=()=>{
  q.drawImage(canvas,0,0,42,29)
  return q.getImageData(0,0,42,29).data
 }
 const diff=(a,b)=>{
  let total=0
  for(let i=0;i<a.length;i++)total+=Math.abs(a[i]-b[i])
  return +(total*4/3/a.length).toFixed(4)
 }
 const spread=a=>{
  const m=[0,0,0],v=[0,0,0],n=a.length/4
  for(let i=0;i<a.length;i+=4)for(let j=0;j<3;j++){m[j]+=a[i+j];v[j]+=a[i+j]*a[i+j]}
  return +Math.sqrt(v.reduce((s,e,j)=>s+e/n-(m[j]/n)**2,0)/3).toFixed(3)
 }
 return works.map(p=>{
   let cover,strip,travel,action
   const layouts=[]
   for(const [w,h,r] of [[1440,900,.255],[390,844,.25],[768,1024,.21]]){
     const H=h-(w<768?130:124)
     canvas.width=Math.round(w*r);canvas.height=Math.round(H*r)
     c.setTransform(canvas.width/w,0,0,canvas.height/H,0,0)
     const pose=(s,u,x=.5,y=.5,a=0)=>{
        c.save();c.fillStyle=p.colors[0];c.fillRect(0,0,w,H)
        Studio.draw(c,w,H,p,s,u,x,y,a)
        c.restore()
        return digest()
     }
     if(w===1440){out.width=p.scenes.length*184;out.height=99}
     const shots=[]
     let last=null,start=0
     for(const [i,s] of p.scenes.entries()){
       const first=pose(s,.36)
       if(w===1440){
         if(i===0)cover=canvas.toDataURL('image/webp',.87)
         o.drawImage(canvas,i*184,0,184,99)
       }
       const change=diff(first,pose(s,.73))
       shots.push([spread(first),change,last?diff(last,first):null])
       if(w===1440){
        Edition.render(c,w,H,p,Studio.draw,start+s.seconds-s.blend*.53,.5,.5,0)
        shots.at(-1).push(spread(digest()))
       }
       if(w===390&&i===0){
         travel=diff(first,pose(s,.36,.78,.22))
         action=diff(first,pose(s,.36,.5,.5,1))
       }
       start+=s.seconds;last=first
     }
     if(w===1440)strip=out.toDataURL('image/webp',.84)
     layouts.push(shots)
   }
   return {id:p.id,layouts,cover,strip,travel,action}
 })
}
;(async()=>{
 const b=await chromium.launch({args:['--disable-gpu','--disable-renderer-backgrounding','--disable-background-timer-throttling','--disable-backgrounding-occluded-windows']})
 const errors=[],data=[]
 try{
 const save=(id,label,img)=>{
  const base='build/'+label+'/'+id.slice(1,3)
  fs.mkdirSync(base,{recursive:true});fs.writeFileSync(base+'/'+id+'.webp',Buffer.from(img.split(',')[1],'base64'))
 }
 async function worker(){
   const p=await b.newPage()
   p.on('pageerror',e=>errors.push(e.message))
   for(const path of deps)await p.addScriptTag({path})
   while(rows.length){
      const group=rows.splice(0,8)
      for(const r of await p.evaluate(inspect,group)){
        save(r.id,'covers',r.cover);save(r.id,'strips',r.strip)
        delete r.strip;delete r.cover;data.push(r)
        if(data.length%250===0)console.log(division,data.length,Math.round((Date.now()-starts)/1000))
      }
   }
 }
 await Promise.all(Array.from({length:+process.env.WORKERS||6},worker))
 }finally{await b.close()}
 const issues=data.filter(x=>x.layouts.flat().some(a=>a[0]<2||!a[1]||a[2]===0||a[3]<1))
 console.log('checked',data.length,'issues',issues.length,issues.slice(0,6).map(x=>x.id),'no action',data.filter(r=>!r.action).length,'no pointer',data.filter(r=>!r.travel).length,'errors',errors.slice(0,3))
 fs.writeFileSync('audit/'+division+'.json',JSON.stringify(data.sort((a,b)=>a.id.localeCompare(b.id))))
 assert.equal(errors.length,0)
})().catch(e=>{console.error(e);process.exit(1)})

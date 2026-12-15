const fs=require('node:fs'),crypto=require('node:crypto'),assert=require('node:assert/strict')
const filehash=buffer=>crypto.createHash('sha256').update(buffer).digest('hex')
const base='http://127.0.0.1:4323/'
const mode=process.argv[2],files=[]
const own=f=>files.push([base+f,'build/'+f])
if(mode==='original'){
 const originals=require('./audit/originals.json')
 for(const {id,volume,img} of require('./build/prior.json'))files.push(['http://127.0.0.1:'+(4319+volume)+'/'+img,originals[id]])
}else if(mode==='new'){
 for(const {id} of require('./build/current.json').sort((x,y)=>Number(['director','prism'].includes(x.group))-Number(['director','prism'].includes(y.group)))){
   for(const d of ['scores','thumb','film','checks'])own(d+'/'+id.slice(1,3)+'/'+id+(['scores','checks'].includes(d)?'.json':'.webp'))
 }
}else{
 for(const f of fs.readdirSync('build'))if(fs.statSync('build/'+f).isFile())own(f)
 for(const folder of ['matches','_app'])for(const f of fs.readdirSync('build/'+folder,{recursive:true}))if(fs.statSync('build/'+folder+'/'+f).isFile())own(folder+'/'+f)
}
async function audit(){
 let i=0,done=0,bytes=0,issues=[]
 await Promise.all(Array.from({length:18},async()=>{
  while(i<files.length){
    const [url,name]=files[i++]
    try{
      if(mode==='new'){const started=Date.now();while(!fs.existsSync(name)){if(Date.now()-started>900000)throw Error('file not ready');await new Promise(r=>setTimeout(r,800))}}
      const r=await fetch(url)
      assert.equal(r.status,200)
      const sha=crypto.createHash('sha256')
      for await(const chunk of r.body){bytes+=chunk.length;sha.update(chunk)}
      assert.equal(sha.digest('hex'),filehash(fs.readFileSync(name)))
      if(++done%10000===0)console.log(done)
    }catch(e){
      issues.push([url,e.message]);if(issues.length<=3)console.log(issues.at(-1))
    }
  }
 }))
 console.log({mode,done,bytes,issues:issues.length})
 fs.writeFileSync('audit/http-'+mode+'.json',JSON.stringify({mode,done,bytes,issues}))
 assert.equal(issues.length,0)
}
audit().catch(e=>{console.error(e);process.exitCode=1})

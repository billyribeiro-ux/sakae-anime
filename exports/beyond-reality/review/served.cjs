const assert=require('node:assert/strict'),fs=require('node:fs'),crypto=require('node:crypto')
const base=process.env.URL||'http://127.0.0.1:4320/'
const sha=bytes=>crypto.createHash('sha256').update(bytes).digest('hex')
async function grab(path){
 const response=await fetch(base+path)
 assert.equal(response.status,200,path)
 const data=Buffer.from(await response.arrayBuffer())
 assert(data.equals(fs.readFileSync('site/'+path)),path)
 return data
}
;(async()=>{
 const v=JSON.parse(await grab('verification.json')).entries
 const ids=Object.keys(v)
 assert.equal(ids.length,400)
 const motion=JSON.parse(await grab('trajectories.json')).entries
 const media=ids.flatMap(id=>['motion/'+id+'.webp','thumbs/'+id+'.webp','thumbs/'+id+'-m.webp','scenes/'+id+'/CandidateScene.svelte','scenes/'+id+'/meta.json'])
 const total=media.length,measurements=[]
 await Promise.all(Array.from({length:6},async()=>{
   while(media.length){
     const rel=media.pop()
     const bytes=await grab(rel)
     if(rel.endsWith('.webp')){
       assert.equal(bytes.subarray(8,12).toString(),'WEBP',rel)
       if(rel.startsWith('motion/'))assert.equal(motion[rel.split('/')[1].slice(0,-5)].sha256,sha(bytes))
     }else{
       const id=rel.split('/')[1],entry=v[id]
       assert.equal(sha(bytes),rel.endsWith('json')?entry.metadata_sha256:entry.autofixer.sha,rel)
     }
     measurements.push([rel,sha(bytes)])
   }
 }))
 fs.writeFileSync('served.json',JSON.stringify({base,checked:total,algorithm:'SHA-256',files:Object.fromEntries(measurements.sort())},null,1))
 console.log(total,'filmstrip, thumbnail, source and brief responses match the local snapshot')
})().catch(e=>{console.error(e);process.exitCode=1})


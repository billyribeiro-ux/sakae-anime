const fs=require('node:fs'),hash=require('node:crypto')
async function verify(){
const base='http://127.0.0.1:4321/'
const check=await (await fetch(base+'digest.json')).json()
const files=['Source.zip','Folio20.zip','index.json','matches.json','selection.json','records.csv','evidence.html'].map(p=>[p,hash.createHash('sha256').update(fs.readFileSync('build/'+p)).digest('hex')])
for(const [k,v] of Object.entries(check))files.push(['scenes/'+k+'.json',v.file],['thumbs/'+k+'.webp',v.preview],['film/'+k+'.webp',v.strip],['checks/'+k+'.json',v.proof])
let i=0
await Promise.all(Array.from({length:12},async()=>{
 while(i<files.length){
  const [url,sig]=files[i++],r=await fetch(base+url)
  const h=hash.createHash('sha256')
  for await(const bytes of r.body)h.update(bytes)
  if(!r.ok||sig!==h.digest('hex'))throw Error(url)
 }
}))
console.log('Verified',i,'HTTP responses with SHA-256. Prior gallery HTTP', (await fetch('http://127.0.0.1:4320/')).status)
}
verify().catch(e=>{console.error(e);process.exitCode=1})

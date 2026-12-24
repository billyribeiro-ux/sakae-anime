const fs=require('node:fs'), assert=require('node:assert/strict')
const root='/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site/'
const rows=require('./manifest.json')
const prefix=r=>r.team?'ten/':r.volume>=10?'frontiers/':r.volume===9?'':'archive/'
const files=rows.flatMap(r=>['.webp','-m.webp'].map(s=>prefix(r)+'thumbs/'+r.id+s))
const extra=rows.flatMap(r=>{
   const home=prefix(r),dir=home+'scenes/'+r.id+'/'
   const out=r.team?['ten/scores/'+r.id+'.json','ten/qa/'+r.id+'.json']:[...['CandidateScene.svelte','meta.json','verdict.json',...r.files||[]].map(f=>dir+f)]
   if(r.volume>=9)out.push(home+'motion/'+r.id+'.webp')
   if(r.volume>=10)out.push(home+'tablets/'+r.id+'.webp')
   return out
})
const tree=(path,prefix)=>fs.readdirSync(path,{recursive:true}).filter(k=>fs.statSync(path+'/'+k).isFile()).map(k=>prefix+k)
const chunks=tree('show/app/build/_app','_app/')
const queue=files.concat(chunks,extra,tree(root+'ten/source','ten/source/'),['gallery.html','200.html','index.html','ten/collections.html','ten/evidence.html','ten/summary.json'])
const count=queue.length
const missing=queue.filter(n=>!fs.existsSync(root+n))
if(missing.length){console.log('missing',missing.length,missing.slice(0,8));process.exit(1)}
;(async()=>{
 await Promise.all(Array.from({length:12},async()=>{
 while(queue.length){
 const name=queue.pop()
 const r=await fetch('http://127.0.0.1:4320/'+name)
 assert.equal(r.status,200,name)
 assert(Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync(root+name)),name)
 }
 }))
 console.log(count,'files verified over HTTP including',files.length,'preview images,',chunks.length,'app files and',extra.length,'inspection assets')
})().catch(e=>{console.error(e);process.exitCode=1})

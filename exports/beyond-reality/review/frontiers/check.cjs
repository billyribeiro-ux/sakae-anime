const fs=require('node:fs'),assert=require('node:assert/strict')
const rows=require('./records.json').map(([r])=>r)
const root='/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site/'
const files=rows.flatMap(r=>['','.webp'].map(s=>(r.volume>=10?'frontiers/':r.volume===9?'':'archive/')+'thumbs/'+r.id+(s||'-m.webp')))
const extra=rows.filter(r=>r.volume>=10).flatMap(r=>['frontiers/motion/'+r.id+'.webp','frontiers/tablets/'+r.id+'.webp','frontiers/scenes/'+r.id+'/CandidateScene.svelte','frontiers/scenes/'+r.id+'/verdict.json','frontiers/scenes/'+r.id+'/meta.json',...r.files.map(f=>'frontiers/scenes/'+r.id+'/'+f)])
const chunks=fs.readdirSync('./workers/101/verifiers/harness/build/_app/immutable/chunks/').map(f=>'_app/immutable/chunks/'+f)
const queue=files.concat(chunks,extra)
;(async()=>{
 await Promise.all(Array.from({length:10},async()=>{
 while(queue.length){
 const name=queue.pop()
 const r=await fetch('http://127.0.0.1:4320/'+name)
 assert.equal(r.status,200,name)
 assert(Buffer.from(await r.arrayBuffer()).equals(fs.readFileSync(root+name)),name)
 }
 }))
 console.log(files.length,'preview images and',chunks.length,'build chunks and',extra.length,'supplementary assets verified over HTTP')
})().catch(e=>{console.error(e);process.exitCode=1})

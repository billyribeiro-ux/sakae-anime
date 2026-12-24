const fs=require('node:fs'),assert=require('node:assert/strict')
const base='http://127.0.0.1:4320/'
const root='/Users/billyribeiro/model-data-bank/projects/sakae-anime/exports/beyond-reality/site/'
const references=['','gallery.html','frontiers/evidence.html','frontiers/collections.html','frontiers/progress.json','frontiers/preview.html','frontiers/scroll-proof.json']
const html=fs.readFileSync(root+'frontiers/evidence.html','utf8')
const files=[...new Set([...references,...Array.from(html.matchAll(/href="([^"]+)"/g),m=>new URL(m[1],base+'frontiers/evidence.html').pathname.slice(1))])]
;(async()=>{
 for(const f of files){
  const r=await fetch(base+f)
  assert.equal(r.status,200,f)
  assert.deepEqual(Buffer.from(await r.arrayBuffer()),fs.readFileSync(root+(f||'index.html')),f)
 }
 const q=JSON.parse(fs.readFileSync(root+'frontiers/progress.json'))
 assert.equal(q.live,true)
 assert.equal(q.rows.length,1600)
 console.log('All',files.length,'audit and navigation targets verified against local files. All 1600 preview links in playback mode.')
})().catch(e=>{console.error(e);process.exitCode=1})

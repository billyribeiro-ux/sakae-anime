const fs=require('fs'),s=require('/Users/billyribeiro/model-data-bank/projects/sakae-anime/verifiers/harness/node_modules/svelte/compiler')
const results={}
for(const f of fs.readdirSync('scenes')){const code=fs.readFileSync('scenes/'+f+'/CandidateScene.svelte','utf8');try{for(const w of s.compile(code,{filename:'CandidateScene.svelte'}).warnings){(results[w.message]??=[]).push(f)}}catch(e){console.log(f,e.message)}}
console.log(results)

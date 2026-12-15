const fs=require('fs'),crypto=require('crypto')
const hash=v=>crypto.createHash('sha256').update(v).digest('hex')
const src='show/app/src/lib/'
const metadata=require('./registry.json')
const files={},issues=[],counts={},totals={scroll:0,scenes:0,cls:0,motion:Infinity,minScroll:Infinity,heads:0,reduce:0,gl:0,manual:0},thumbs=new Set()
for (const [k,[t,f,i]] of Object.entries(metadata)){
 const name=f.replaceAll('/','_'),dir=src+name
 if(!files[f])files[f]={rows:require('./'+dir+'/works.json'),code:hash(fs.readdirSync(dir,{recursive:true}).sort().filter(q=>q!=='works.json'&&fs.statSync(dir+'/'+q).isFile()).map(q=>q+'\n'+fs.readFileSync(dir+'/'+q)).join('\n'))}
 const {rows,code}=files[f],w=rows[i]
 const fail=e=>{issues.push([k,i,f,e]);counts[f+' '+e]=(counts[f+' '+e]||0)+1}
 if(!fs.existsSync(t+'/qa/'+k+'.json')){fail('missing');continue}
 const r=JSON.parse(fs.readFileSync(t+'/qa/'+k+'.json'))
 if(code!==r.src)fail('source')
 if(hash(code+JSON.stringify(w))!==r.key)fail('digest')
 if(r.id!==k||r.index!==i||r.errors.length)fail('receipt')
 totals.scenes++
 if(w.scroll)totals.scroll++
 for (const [l,size] of Object.entries({desktop:'1440,900',phone:'390,844',tablet:'768,1024',reduce:'390,844'})){
    const v=r.layouts[l]
    if(!v||v.rect.join(',')!==size||v.errors.length||v.cls>.05||v.overflow||v.small.length||v.spread<3){fail('layout '+l);continue}
    totals.cls=Math.max(totals.cls,v.cls)
    if(v.heads.length)totals.heads++
    if(l==='desktop'){
      if(v.release.gl||v.release.raf)fail('unmount')
      if(v.gl)totals.gl++
      if(!v.motion)totals.manual++
      totals.motion=Math.min(totals.motion,Math.max(v.motion,v.delta||0))
      if(!v.motion&&!v.delta)fail('response')
    }
    if(l==='desktop'||l==='phone'){
      if(!(v.motion>0))fail("resting motion "+l)
      if(w.scroll){
         totals.minScroll=Math.min(totals.minScroll,v.delta,v.backDelta)
         if(!(v.forward>v.reverse&&v.delta>0&&v.backDelta>0))fail('scroll')
      }
      const path=t+'/thumbs/'+k+(l==='phone'?'-m':'')+'.webp'
      if(hash(fs.readFileSync(path))!==v.thumb)fail('image')
      if(thumbs.has(v.thumb))fail('duplicate image')
      thumbs.add(v.thumb)
    }
    if(l==='reduce')totals.reduce=Math.max(totals.reduce,v.restDelta)
 }
}
console.log(totals,counts)
fs.writeFileSync('issues.json',JSON.stringify(issues))
fs.writeFileSync('totals.json',JSON.stringify(totals))
if(issues.length)process.exitCode=1

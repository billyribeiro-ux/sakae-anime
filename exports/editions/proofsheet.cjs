const {chromium}=require("playwright-core"),fs=require("node:fs")
;(async()=>{
 const b=await chromium.launch()
 try{
 const page=await b.newPage({viewport:{width:1200,height:720}})
 for(const group of process.argv.slice(2)){
 fs.mkdirSync('audit/next60',{recursive:true})
 const rows=require('./audit/works.json').filter(p=>p.division===group)
 const start=+process.env.SKIP||0
 let html='<style>body{margin:0;display:grid;grid-template-columns:repeat(4,1fr);background:#131415;color:#eee;font:12px/18px monospace}img{display:block;width:100%;height:161px}</style>'
 for(let i=0;i<16;i++){
 const p=rows[i+start],id=p.id
 html+='<div><img src="data:image/webp;base64,'+fs.readFileSync('build/covers/'+id.slice(1,3)+'/'+id+'.webp').toString('base64')+'">'+id+' '+p.scenes[0].name+'</div>'
 }
 await page.setContent(html)
 await page.screenshot({path:'audit/next60/'+group+start+'.jpg',quality:94})
 }
 }finally{await b.close()}
})()

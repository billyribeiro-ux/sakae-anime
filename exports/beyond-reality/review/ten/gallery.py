from editions import *
from preview import put,out
def gallery():
 new,plans,modules=load()
 files={group(m):sorted(f.name for f in (base/m/'src').iterdir()if f.is_file() and f.name!='works.json')for m in modules}
 s=text[:text.index('const library=')]
 s=s.replace('4,800','10,000').replace('volume=14','volume=100').replace('Latest 1,600','New 5,200').replace('frontiers/collections.html','ten/collections.html').replace('frontiers/evidence.html">Balance','ten/evidence.html">Checks').replace('Volumes I — XIII','Volumes I — XXVI').replace('Full catalog audit','First 4,800').replace('New filmstrips','Volumes X–XIII filmstrips').replace('Six mobile frames around an interaction','Mobile filmstrip').replace('Search by title, library or ID','Title, tool or ID')
 s=s.replace('</style>',"""#device button,.tools button{min-width:44px;min-height:46px}#pager{display:flex;justify-content:center;gap:14px;margin:3rem 0;flex-wrap:wrap}#pager button{padding:0 1em;background:var(--ink);color:white;border-radius:8px}#pager button:disabled{opacity:.43;cursor:auto}#pager select{font-variant-numeric:tabular-nums}
 #grid.motion figure{aspect-ratio:1.88;background:#e7e4dd}
 .tools output{font-size:.76rem}#resources a{overflow-wrap:anywhere}
 .phone article aside{gap:.35em}
 @media(max-width:600px){header nav a{letter-spacing:-.02em;font-size:.77rem}#device button{font-size:.89rem}#pager{gap:6px}#pager button{padding:0 .8em}#pager select{max-width:44vw}.hero .eyebrow{font-size:.58rem}.hero h1{font-size:8.2vw}}
 </style>""").replace('<main id="grid"></main>','<main id="grid"></main><nav id="pager" aria-label="Browse pages"></nav>').replace('<button id="pinned"', '<button data-size="motion" aria-pressed="false">Motion</button><button id="pinned"')
 s+="const library="+pack(new+archive)+"\nconst files="+pack(files)+"\nconst roman="+pack(roman)+"\nconst departments="+pack(dept)+",worlds="+pack(names)+",techs="+pack(tags)+"\n"
 s+="""const volume=Number(new URLSearchParams(location.search).get('volume'))
 const initial=volume?String(volume):''
 const works=library
 for(const r of works){r.dep=r.id.slice(4,6);r.tech=r.tags.map(i=>techs[i])}
 const selector=document.querySelector('#volume')
 selector.append(new Option('New 5,200','100'),new Option('First 4,800','99'),new Option('Volumes X–XIII','14'),new Option('Original 3,200','15'))
 for(let v=26;v>=1;v--)selector.append(new Option('Volume '+roman[v],v>=14?v+87:v))
 selector.value=initial
 if(selector.selectedIndex<0)selector.value=''
 const prefix=r=>r.team?'ten/':r.volume>=10?'frontiers/':r.volume===9?'':'archive/'
 """
 s+=text[text.index('for(const r of works)r.search'):text.index('const cards=')].replace('all-scenes-2-','scene-library-3-').replace('scene-library-3-14','scene-library-3-100').replace('let current,phone=false','let current,phone=false,motion=false,pageNo=0').replace("selector.value,dep.value,tech.value]", "selector.value,dep.value,tech.value,pageNo,motion]").replace('   render()','   render(false)').replace("const el=document.createElement('article')","const el=document.createElement('article');el.dataset.id=r.id")
 s+="""const topButton=$('#top')
 topButton.onclick=()=>scrollTo(0,0)
 addEventListener('scroll',()=>topButton.hidden=scrollY<800,{passive:true})
 const step=80
 function render(reset=true){
   if(reset)pageNo=0
   const term=q.value.trim().toLowerCase(),vol=selector.value
   for(const [a,on] of [[$('#all'),!vol],[$('#latest'),vol==='100']]){if(on)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')}
   const special={'100':['New <i>Scenes</i>','Volumes XIV — XXVI　/　5,200 scenes'],'99':['First <i>Editions</i>','Volumes I — XIII　/　4,800 scenes'],'15':['Original <i>Library</i>','Volumes I — IX　/　3,200 scenes'],'14':['New <i>Frontiers</i>','Volumes X — XIII　/　1,600 scenes'],'':['Scene <i>Library</i>','Volumes I — XXVI']}
   const number=Number(vol)>100?Number(vol)-87:Number(vol)
   const [title,line]=special[vol]||[number===9?'Beyond <i>Reality</i>':'Volume <i>'+roman[number]+'</i>','Volume '+roman[number]+'　/　'+(number>2?'400':'200')+' scenes']
   $('h1').innerHTML=title;$('.eyebrow').textContent=line
   pinned.setAttribute('aria-pressed',String(onlySaved))
   pinned.querySelector('span').textContent=works.filter(r=>saved.has(r.id)).length||''
   current=works.filter(r=>{
      const match=vol==='100'?!!r.team:vol==='99'?!r.team:vol==='15'?r.volume<10:vol==='14'?r.volume>=10&&r.volume<=13:!vol||r.volume===number
      return match&&(!motion||r.volume>=9)&&(!onlySaved||saved.has(r.id))&&(!dep.value||r.dep===dep.value)&&(!tech.value||r.tech.includes(tech.value))&&r.search.includes(term)&&(!col.value||r.category===col.value)&&(!world.value||r.world===world.value)&&(!lib.value||r.libs.includes(lib.value))
   })
   grid.replaceChildren()
   const pages=Math.ceil(current.length/step)
   pageNo=Math.max(0,Math.min(pageNo,pages-1))
   for(const r of current.slice(pageNo*step,pageNo*step+step)){
      const el=card(r),img=el.querySelector('img')
      img.src=prefix(r)+(motion?'motion/':'thumbs/')+r.id+(phone?'-m':'')+'.webp'
      if(motion)img.alt=r.title+' filmstrip'
   }
   $('#blank').hidden=!!current.length
   $('output').value=current.length.toLocaleString('en-US')+' / 10,000 scenes'
   grid.classList.toggle('phone',phone)
   grid.classList.toggle('motion',motion)
   for(const b of document.querySelectorAll('[data-size]'))b.setAttribute('aria-pressed',String(b.dataset.size===(motion?'motion':phone?'phone':'desktop')))
   $('#shuffle').disabled=!current.length
   const pager=$('#pager');pager.replaceChildren()
   if(pages<=1)return
   function jump(n){pageNo=n;render(false);$('.tools').scrollIntoView({block:'start'});grid.querySelector('a')?.focus({preventScroll:true})}
   function button(text,n){
      const b=document.createElement('button');b.textContent=text;b.disabled=n<0||n>=pages;b.onclick=()=>jump(n);pager.append(b)
   }
   button('← Prev',pageNo-1)
   const pick=document.createElement('select')
   pick.setAttribute('aria-label','Page')
   for(let j=0;j<pages;j++)pick.append(new Option((j*step+1)+' – '+Math.min((j+1)*step,current.length),j))
   pick.value=pageNo;pick.onchange=()=>jump(+pick.value);pager.append(pick)
   button('Next →',pageNo+1)
 }
 """
 s+=text[text.index('function link(path'):text.index(" link(dir+'renders/enterprise")]
 s+=""" if(r.team){
    link('ten/thumbs/'+r.id+'.webp','Desktop')
    link('ten/thumbs/'+r.id+'-m.webp','Phone')
    link('ten/tablets/'+r.id+'.webp','Tablet')
    link('ten/motion/'+r.id+'.webp','Filmstrip')
    link('ten/qa/'+r.id+'.json','Browser checks')
    link('ten/scores/'+r.id+'.json','Composition')
    for(const f of files[r.team])link('ten/source/'+r.team+'/'+f+'.txt',f)
    $('#description').textContent=r.brand+'　·　'+r.world+(r.scroll?'　·　Scroll to explore':'')
    $('pre').textContent='Loading…';dialog.showModal()
    const score=await fetch('ten/scores/'+r.id+'.json').then(s=>s.json())
    if($('#identity').textContent.endsWith(r.id))$('pre').textContent=JSON.stringify(score,null,2)
    return
 }
 """
 s+=text[text.index(" link(dir+'renders/enterprise"):text.index("for(const b of document.querySelectorAll('[data-size]'))b.onclick")].replace("onlySaved=false;render()","onlySaved=false;motion=false;phone=false;render()")
 s+="""for(const b of document.querySelectorAll('[data-size]'))b.onclick=()=>{phone=b.dataset.size==='phone';motion=b.dataset.size==='motion';render(false)}
 render(false)
 if(old)requestAnimationFrame(()=>{
    const id=sessionStorage.getItem(cache+'-focus')
    sessionStorage.removeItem(cache+'-focus')
    const item=[...grid.children].find(el=>el.dataset.id===id)
    if(item)item.scrollIntoView({block:'center'})
    else scrollTo(0,old[5])
 })
 </script></body></html>"""
 put(base/'gallery.html',s)
if __name__=='__main__':gallery()

from collect import *
departments={'01':'Kinetic type','02':'Scroll cinema','03':'Shaders & image planes','04':'3D worlds','05':'GPU & canvas','06':'SVG motion','07':'Pointer physics','08':'Drag & inertia','09':'Transitions & reveals','10':'Enterprise workflows','11':'Cross-domain','14':'Repair studies'}
def htmltext():
 s=Path('../sakae7/library.html').read_text().replace('3,200','4,800').replace('Volumes I — IX','Volumes I — XIII')
 s=s.replace('href="/?volume=9">Latest 400','href="/?volume=14">Latest 1,600').replace('href="evidence.html">IX evidence','href="frontiers/evidence.html">Balance').replace('Volume IX verification ↗</a>','Volume IX verification ↗</a><a href="frontiers/evidence.html">Full catalog audit ↗</a><a href="frontiers/preview.html?format=motion">New filmstrips ↗</a>')
 s=s.replace("'VIII','IX']","'VIII','IX','X','XI','XII','XIII']").replace("volume===10?'9'","volume===14?'14'").replace('for(let v=9;',"""selector.append(new Option('Latest 1,600','14'))
for(let v=13;""").replace("r=>r.volume===9?", "r=>r.volume>=10?'frontiers/':r.volume===9?")
 s=s.replace('all-scenes-1-','all-scenes-2-').replace("all-scenes-2-9'","all-scenes-2-14'").replace("vol==='9']","vol==='14']").replace("=vol==='9'?", "=vol==='14'?'New <i>Frontiers</i>':vol==='9'?").replace("=vol?'Volume '+roman", "=vol==='14'?'Volumes X — XIII　/　1,600 scenes':vol?'Volume '+roman")
 s=s.replace("r.volume!==9","r.volume<9").replace("if(r.volume===9)","if(r.volume>=9)").replace("src='motion/'","src=prefix(r)+'motion/'").replace("link('motion/'","link(prefix(r)+'motion/'")
 s=s.replace("(vol!==''&&r.volume!==Number(vol))","(vol==='14'?r.volume<10:(vol!==''&&r.volume!==Number(vol)))")
 s=s.replace('<select aria-label="Collection"',"""<select aria-label="Department" id="dept"><option value="">All departments</option></select>
<select aria-label="Technique" id="tech"><option value="">All techniques</option></select>
<select aria-label="Collection" """)
 s=s.replace('const works=library',"""const works=library
const departments=DEPARTMENTS,worlds=WORLDS,techs=TECHNIQUES
for(const r of works){r.dep=r.id.slice(4,6);r.tech=r.tags.map(i=>techs[i])}""").replace('...r.libs,','...r.libs,...r.tech,departments[r.dep],')
 s=s.replace('choices(col,works',"""const dep=$('#dept'),tech=$('#tech'),params=new URLSearchParams(location.search)
for (const id of Object.keys(departments).sort())dep.append(new Option(id+' · '+departments[id],id))
choices(tech,techs)
choices(col,works""")
 s=s.replace('let current,phone=false',"""let current,phone=false
const dept=String(Number(params.get('dept'))).padStart(2,'0')
if(Object.hasOwn(departments,dept))dep.value=dept
if(worlds[Number(params.get('style'))-1])world.value=worlds[Number(params.get('style'))-1]
if(techs.includes(params.get('tech')))tech.value=params.get('tech')""")
 s=s.replace("onlySaved,selector.value]","onlySaved,selector.value,dep.value,tech.value]").replace("||!(r.search.includes(term)", "||(dep.value&&r.dep!==dep.value)||(tech.value&&!r.tech.includes(tech.value))||!(r.search.includes(term)")
 s=s.replace("$('#identity').textContent=r.category", "$('#identity').textContent=departments[r.dep]+'　/　'+r.category")
 s=s.replace("link(dir+'meta.json','Brief')","if(r.volume>=10)link(prefix(r)+'tablets/'+r.id+'.webp','Tablet')\n link(dir+'meta.json','Brief')")
 s=s.replace("</style></head>", """@media(min-width:1020px){form{grid-template-columns:repeat(8,minmax(0,1fr))}input{grid-column:span 1}#shuffle{grid-column:span 1}}
@media(min-width:810px) and (max-width:1019px){form{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(max-width:809px){form{grid-template-columns:1fr 1fr}input,#shuffle{grid-column:span 2}}
#grid article[hidden]{display:none!important}
</style></head>""")
 s=s.replace("volume===14?'14':''","volume===14?'14':volume===15?'15':''").replace('for(let v=13;', "selector.append(new Option('Original 3,200','15'))\nfor(let v=13;")
 s=s.replace("vol==='14'?r.volume<10:","vol==='15'?r.volume>=10:vol==='14'?r.volume<10:").replace("=vol==='14'?'New ","=vol==='15'?'Original <i>Library</i>':vol==='14'?'New ").replace("=vol==='14'?'Volumes ","=vol==='15'?'Volumes I — IX　/　3,200 scenes':vol==='14'?'Volumes ")
 s=s.replace("let current,phone=false", "let current,phone=false").replace("const dept=String", "if(params.get('collection'))col.value=params.get('collection')\nconst dept=String")
 s=s.replace('<a href="frontiers/evidence.html">Balance', '<a href="frontiers/collections.html">Collections</a><a href="frontiers/evidence.html">Balance').replace('</style></head>', '''@media(max-width:550px){header nav{gap:0;width:100%;font-size:clamp(.7rem,3.27vw,.86rem)}header{gap:.12rem}}
@media(min-width:1020px){form{grid-template-columns:1.54fr .94fr 1.06fr .94fr .92fr .99fr .83fr auto}}
@media(min-width:810px) and (max-width:1299px){form{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(min-width:1300px) and (max-width:1579px){input,select{padding-inline:.55rem;font-size:.93rem}#shuffle{padding-inline:.85rem}}
</style></head>''')
 return s
if __name__=='__main__':
 data=json.load(open('coverage.json'))
 stats=data['all']
 keys=[k for k,v in stats['techniques'].items() if v and k!='GSAP MotionPath']
 byid={r['id']:r for r in stats['entries']}
 rows=[]
 for row,path in json.load(open('records.json')):
    row['tags']=[keys.index(k) for k in byid[row['id']]['techniques'] if k in keys]
    rows.append(row)
 s=htmltext()
 for key,item in [('WORLDS',stats['world_order']),('TECHNIQUES',keys),('DEPARTMENTS',departments),('DATAROWS',rows)]:s=s.replace(key,json.dumps(item,ensure_ascii=False,separators=(',',':')).replace('</','<\\/'))
 Path('ready.html').write_text(s)

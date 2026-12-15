from pathlib import Path
p=Path('src/routes/+page.svelte')
s=Path('../folio20/src/routes/+page.svelte').read_text()
def sub(a,b):
 global s
 assert a in s,a
 s=s.replace(a,b)
def span(a,b,t):
 global s
 i=s.index(a);j=s.index(b,i)
 s=s[:i]+t+s[j:]
span("type Entry","let records","""type Entry={id:string;title:string;collection:string;group:string;category:string;duration:number;tags:string[]}
const labels:Record<string,string>={cinema:'Cinematic 3D',shader:'Shaders',simulation:'Simulation',scroll:'Scroll stories',art:'Paper theatre',film:'Film lab',enterprise:'Workspaces',spatial:'Spatial',audio:'Sound',gesture:'Gestures'}
const file=(id:string)=>'/scores/'+id.slice(1,3)+'/'+id+'.json'
const stamp=(n:number)=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0')
let time=$state(0),sequence=0
""")
sub("let edit=$state(false),selection=$state.raw<Set<string>>(new Set())","let edit=$state(false),selection=$state.raw<Set<string>>(new Set())")
sub('r.group===group','r.category===group')
sub('r.collection,r.group,...','r.collection,r.category,labels[r.category],...')
sub('folioShelf','immersiveShelf')
span('let last=0','onMount(()=>',"""let last=0,raf=0,target=0
function tick(t:number){
 raf=0
 if(!id||!score||hidden||proof)return
 const dt=last?Math.min(50,t-last):0
 last=t
 if(!paused&&!reduced)time=(time+dt*.001)%score.duration
 const a=1-Math.exp(-dt/97)
 progress=reduced?target:progress+(target-progress)*a
 if(Math.abs(target-progress)<.00015)progress=target
 if((!paused&&!reduced)||target!==progress)raf=requestAnimationFrame(tick)
 else last=0
}
function wake(){if(!raf&&!proof)raf=requestAnimationFrame(tick)}
function scrub(){
 if(!id||proof)return
 target=Math.max(0,Math.min(1,scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight)))
 wake()
}
$effect(()=>{
 if(!proof&&score&&!hidden){void paused;void reduced;wake()}
})
""")
sub("progress=e.data.p;paused=!!e.data.pause","progress=e.data.p;time=e.data.t||0;paused=!!e.data.pause;sequence++")
sub("edit=page.url.searchParams.has('edit')","edit=page.url.searchParams.has('edit');group=page.url.searchParams.get('category')||'';if(!labels[group])group=''")
sub('selection=new Set(data.ids)})','selection=new Set(data.ids)}).catch(()=>{edit=false})')
sub('progress=target=0;paused=false','progress=target=time=0;paused=false')
sub('^F(1\\d{4}|20000)$','^V(2\\d{4}|30000)$')
sub("fetch('/scenes/'+key+'.json'",'fetch(file(key)')
sub("score=w}).catch", "score=w}).catch")
sub('Ten thousand studies','The moving archive')
sub('· FOLIO','· VOLUME III')
sub('class="sample" data-ready={ready}', 'class="sample" data-ready={ready} data-sequence={sequence}')
sub('<Stage {score} {progress}', '<Stage {score} {time} {progress}')
sub('<nav aria-label="Scene navigation">','<nav aria-label="Scene navigation" data-progress={progress.toFixed(5)}>')
sub('☷','▦')
sub('<button aria-label="Save scene"',"""<label class="clock"><input type="range" aria-label="Playback time" min="0" max={score?.duration||60} step="0.01" value={time} oninput={e=>{paused=true;time=e.currentTarget.valueAsNumber}}/>{stamp(time)} / {stamp(score?.duration||0)}</label>
 <button aria-label="Save scene" """)
sub('<small>{id} / {score.collection}', '<small>{id} / {score.collection} / {score.duration.toFixed(1)} s')
span('{#if score.media}', '<a href={\'/evidence',"""<label class="scrubber">Seek in the scene <input aria-label="Seek" type="range" min="0" max={score.duration} step="0.01" value={time} oninput={e=>{paused=true;time=e.currentTarget.valueAsNumber}}/></label>
 {#if score.film}<p>Original film · {score.film.name} · {score.film.origin}</p>{/if}
 <a href={file(id)} download>Download scene ↓</a>
 """.replace("\\'","'"))
span('<header><strong>','<div class="tools">',"""<header><strong><span>✳</span> FOLIO <b>III</b></strong><a href="http://127.0.0.1:4320/">Vol. I ↗</a><a href="http://127.0.0.1:4321/">Vol. II ↗</a><a href="/evidence.html">Evidence ↗</a></header>
<div class="intro"><h1>The moving <em>archive</em></h1>
<p>{edit?selection.size.toLocaleString('en-US'):'10,000'} scenes &nbsp; / &nbsp; {sets.length} collections<br/>{group?labels[group]:'Ten disciplines'} · Volume III</p></div>
""")
sub('Distinct set ·', 'Visual selection ·')
sub("src={'/thumbs/'+card.id", "src={'/thumbs/'+card.id.slice(1,3)+'/'+card.id")
sub("alt={card.title} />", """alt={card.title} /><span class="runtime">{stamp(card.duration)}</span>""")
sub("article{position:relative}", """article{position:relative}.runtime{position:absolute;right:9px;top:9px;border-radius:3px;background:#101015c4;color:white;padding:3px 7px;font:11px/1.4 monospace}
.clock,.scrubber{display:flex;align-items:center;gap:12px;font:12px monospace}.clock input,.scrubber input{padding:0;accent-color:#ff734e}
.clock input{width:clamp(110px,19vw,340px)}.scrubber input{flex:1}
@media(max-width:760px){.clock{display:none}}""")
sub('max-width:2000px','max-width:2200px')
sub('strong span{','strong b{font:italic 21px Fair,serif}strong span{')
sub('gap:15px}', 'gap:12px}')
sub('clamp(32px,5vw,85px)','clamp(26px,3.6vw,64px)')
sub('font-size:16px;padding:0 20px','font-size:14px;padding:0 13px')
sub('7.6vw,150px','7vw,140px')
sub('100dvh - 56px','100dvh - 56px')
sub('button:hover{color:#e9572c}', 'button:hover{color:#e9572c}')
sub("nav i{", "nav i{pointer-events:none;")
sub("58px","58px") if '58px'in s else None
sub('data-sequence={sequence}','data-sequence={sequence}')
p.write_text(s)

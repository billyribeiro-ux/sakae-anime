from pathlib import Path
s=Path('../sakae5/gallery.html').read_text()
s=s[:s.index(':root{--paper:#1013')]+'''@font-face{font-family:Beyond;src:url(beyond.woff2);font-weight:100 900}
:root{--paper:#f5f4ef;--ink:#14141a;--line:#c8c7bf;--hot:#ae350e;font-family:Beyond,system-ui,sans-serif}
header{padding:.54rem 0;border-color:var(--line)}strong{font-weight:720;font-size:1.45rem}
.badge{width:35px;height:31px;border-radius:100%;clip-path:none;background:repeating-linear-gradient(110deg,#ee5725 0 4px,transparent 4px 6.5px)}
nav{font-size:1rem;font-weight:550}.eyebrow,small,output{letter-spacing:.072em;font-size:.77rem}
.hero{display:grid;position:relative;align-items:center;isolation:isolate;overflow:clip;padding-top:1.6rem}
.eyebrow{display:flex;align-items:center;gap:.82rem}.eyebrow:before{content:'';width:2rem;height:1px;background:currentColor}
h1{font:600 min(14vw,221px)/.97 Beyond,sans-serif;letter-spacing:-.077em;margin:.28em 0 .35em -.04em}
i{margin-left:.066em;font:italic 400 1.12em/.84 Fair,serif;letter-spacing:-.036em}
.hero canvas{width:100%;height:auto;display:block;z-index:-1;margin:-.4em 0}
.launch{display:flex;align-items:center;gap:1.45rem;font-size:1.04rem;font-weight:570}
#tour{border-radius:36px;background:#1c1b21;color:white;padding:0 1.35rem;gap:1.4rem;min-height:49px}
#tour span{color:#ff8754;font-size:1.48rem}
form{border-bottom:0;padding:1.3rem 0 0;gap:8px}
input,select,#shuffle{border-radius:.45rem;font-weight:510}
input,select{border-color:#d5d4cc;background:#fdfcf9}#shuffle{background:#ff622a;color:#190f0e}#shuffle span{color:inherit}
.tools{margin:.52rem 0 1.1rem}.tools output{font-size:.78rem}
#grid{display:grid;gap:2.2rem 1.7vw;grid-template-columns:1fr}
article figure{background:#deddd7;border-radius:.55rem}article h2{font-weight:610;letter-spacing:-.05em;margin-top:.75rem;overflow-wrap:anywhere}
article aside{font-size:1rem}article section small{font-size:.69rem;color:#68655e}
#grid.phone{grid-template-columns:repeat(auto-fill,minmax(min(43%,218px),1fr))}
#resources{font-size:.94rem;gap:0 1rem}
@media(min-width:660px){
 .hero{min-height:clamp(236px,25.2vw,530px);padding:1rem 0}
 .hero canvas{position:absolute;right:-.8%;width:47%;margin:0}
 h1{font-size:min(8.83vw,202px)}
 #grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:810px){.tools{justify-content:end;gap:2.4rem}.tools output{margin-right:auto}}
@media(min-width:1020px){#grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1750px){#grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(hover:hover) and (pointer:fine){#tour:hover{background:#34364f}#shuffle:hover{background:#fa895b}article>a:hover figure img{transform:scale(1.023)}}
@media(prefers-reduced-motion:no-preference){article img{transition:transform .5s cubic-bezier(.19,1,.22,1)}}
</style></head><body>
<header><strong><span class="badge"></span>Sakae Anime</strong><nav><a id="all" href="/?volume=9">All 400</a><a id="picks" href="/?volume=10">Highlights</a><a href="evidence.html">Evidence ↗</a></nav></header>
<div class="hero"><div class="label"><span class="eyebrow">Vol. IX　/　16 collections</span>
<h1>Beyond <i>Reality</i></h1>
<div class="launch"><a id="tour" href="/?scene=SFT-05-O1051&list=1&from=10">Take the tour <span>↗</span></a></div></div>
<canvas width="1260" height="680" aria-hidden="true"></canvas></div>
<script>
(()=>{
 const el=document.querySelector('.hero canvas'),ctx=el.getContext('2d'),{sin,cos,PI}=Math
 const media=matchMedia('(prefers-reduced-motion: reduce)')
 let t=.7,raf=0,enabled=true,move=0,ease=0
 el.addEventListener('pointermove',e=>move=e.offsetX/el.clientWidth-.5)
 el.addEventListener('pointerleave',()=>move=0)
 function frame(){
  ctx.clearRect(0,0,1260,680)
  ctx.save()
  ctx.translate(634,328)
  ctx.scale(1.19,.865)
  ease+=(move-ease)*.047
  const pts=[]
  for(let j=0;j<395;j++){
   const a=j*PI*2/395,h=a*2+.26*sin(t),s=a*3+.41*cos(t),r=229+75*cos(s)
   const x=r*cos(h),y=r*sin(h),z=130*sin(s+.26)
   const b=.82+.3*sin(t*.7)+ease*.8
   const u=y*cos(b)-z*sin(b),d=y*sin(b)+z*cos(b)
   pts.push({x,y:u,d,a})
  }
  const draw=pts.map(({x,y,d,a},j)=>{
    const p=pts[(j+1)%pts.length],angle=Math.atan2(p.y-y,p.x-x)
    const pow=1+d/1100
    return {x:x*pow,y:y*pow,d,angle,a,r:(67+13*cos(5*a+t))*pow,tan:Math.max(.09,Math.min(.95,Math.abs(d-p.d)*.093))}
  })
  draw.sort((a,b)=>a.d-b.d)
  ctx.rotate(-.21)
  for(const o of draw){
    ctx.save();ctx.translate(o.x,o.y);ctx.rotate(o.angle)
    const g=ctx.createLinearGradient(0,-o.r,0,o.r)
    const light=.5+.5*sin(o.a*4+t*.65)
    g.addColorStop(0,'#2b2941');g.addColorStop(.16,'#acacd6')
    g.addColorStop(.25,'#f6f5ff');g.addColorStop(.42,'#7b82bc')
    g.addColorStop(.52,'#141429');g.addColorStop(.73,light>.74?'#f46432':'#3a3c70')
    g.addColorStop(.86,'#ffc8a6');g.addColorStop(1,'#333151')
    ctx.fillStyle=g;ctx.strokeStyle='rgba(21,18,36,.72)';ctx.lineWidth=1.65
    ctx.beginPath();ctx.ellipse(0,0,o.r*o.tan,o.r,0,0,PI*2);ctx.fill();ctx.stroke()
    ctx.restore()
  }
  ctx.restore()
 }
 let last=0
 function run(ms){if(ms-last>39){t+=Math.min(.04,(ms-last)*.00046);last=ms;frame()}raf=requestAnimationFrame(run)}
 function start(){cancelAnimationFrame(raf);frame();if(!media.matches&&enabled&&!document.hidden)raf=requestAnimationFrame(run)}
 media.addEventListener('change',start)
 document.addEventListener('visibilitychange',start)
 new IntersectionObserver(([e])=>{enabled=e.isIntersecting;start()}).observe(el)
 start()
})()
</script>
'''+s[s.index('<form onsubmit'):]
s=s.replace('The Midnight Fair','Beyond Reality').replace('??8','??9').replace('volume===9','volume===10').replace("Volume VIII　✦　16 highlights","Vol. IX　/　16 highlights").replace('queue9','queue10').replace('fair-v1-9','fair-v1-10').replace('fair-v1','beyond-v1').replace('fair-stars','beyond-stars').replace('Volumes IV–VII ↗</a>','Volumes IV–VII ↗</a><a href="http://127.0.0.1:4319/">Volume VIII ↗</a>').replace(" link(dir+'meta.json'"," link('motion/'+r.id+'.webp','Filmstrip')\n link(dir+'meta.json'")
s=s.replace('<pre tabindex="0"','<a id="striplink" style="display:block;margin:.9rem 0"><img id="strip" style="display:block;width:100%" alt="Six mobile frames around an interaction"></a><pre tabindex="0"').replace(" $('#study').textContent=r.title"," $('#striplink').href=$('#strip').src='motion/'+r.id+'.webp'\n $('#study').textContent=r.title")
Path('gallery.html').write_text(s)


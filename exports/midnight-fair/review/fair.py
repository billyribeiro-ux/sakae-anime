from pathlib import Path
import math,random
random.seed(137)
s=Path('../sakae4/gallery.html').read_text()
s=s[:s.index(':root{--paper:#f9')]+s[s.index('#grid article{border:0'):s.index('#books a:focus-visible')]+s[s.index('@media(min-width:1020px)'):]
s=s[:s.index('<header>')]+'''<header><strong><span class="badge"></span>Sakae Anime</strong><nav><a href="/?volume=8" id="all">All 400</a><a href="/?volume=9" id="picks">Highlights</a><a href="evidence.html">Evidence ↗</a></nav></header>
<div class="panorama"><div class="playbill">
<span class="eyebrow">Volume VIII　✦　16 collections</span>
<h1>The Midnight <i>Fair</i></h1>
<a id="tour" href="/?scene=SFT-06-O926&list=1&from=9">Take the tour　→</a>
</div>ILLUSTRATION</div>
'''+s[s.index('<form onsubmit'):]
s=s.replace('Moving pictures','The Midnight Fair').replace('??4','??8').replace('pictures-','fair-').replace('Volume III ↗</a>','Volume III ↗</a><a href="http://127.0.0.1:4317/">Volumes IV–VII ↗</a>')
s=s[:s.index('if(volume===9)')]+'''if(volume===9) document.querySelector('.eyebrow').textContent='Volume VIII　✦　16 highlights'
document.querySelector('#tour').onclick=()=>{sessionStorage.removeItem('fair-v1-9');sessionStorage.setItem('queue9',JSON.stringify(curated))}
const works=volume===9?curated.map(id=>library.find(r=>r.id===id)):library
const selected=document.querySelector(volume===9?'#picks':'#all')
'''+s[s.index('selected?.'):]
s=s.replace('</style>',"""@font-face{font-family:Fair;src:url(fair.woff2)}@font-face{font-family:Fair;src:url(fair-i.woff2);font-style:italic}
:root{--paper:#101328;--ink:#fff1d1;--line:#45475b;--hot:#ffb470;color-scheme:dark}
header{border-color:var(--line);padding:.52rem 0}.badge{background:#ff7957;clip-path:polygon(50% 0,58% 35%,88% 12%,70% 42%,100% 50%,70% 58%,88% 88%,58% 65%,50% 100%,42% 65%,12% 88%,30% 58%,0 50%,30% 42%,12% 12%,42% 35%)}
.panorama{position:relative;isolation:isolate;overflow:hidden;padding:2.25rem 0 0}.playbill{position:relative;z-index:1}
.panorama svg{display:block;width:100%;margin:-.42rem 0 -1px auto}
h1{font:400 clamp(42px,14vw,190px)/1.1 Fair,serif;letter-spacing:-.031em;margin:.7rem 0 1.35rem -.015em}
i,.eyebrow{color:var(--hot)}.eyebrow{letter-spacing:.12em;font-size:.77rem}
#tour{background:#ff8563;color:#21182a;padding:0 1.4rem;min-height:46px;font-size:1rem;font-weight:640;mask:radial-gradient(circle at left,transparent 5px,black 5.5px) left/51% 100% no-repeat,radial-gradient(circle at right,transparent 5px,black 5.5px) right/51% 100% no-repeat}
#shuffle{background:#ffdf9e;color:var(--paper);border-radius:5px;font-weight:580}#shuffle span{color:#b32c15}
form{border-top:1px solid #ffab69;padding-top:1rem}.tools{margin:.4rem 0 .75rem}.tools output{font-size:.77rem}
@media(min-width:810px){.tools{justify-content:flex-end;gap:2rem}.tools output{margin-right:auto}}
@media(max-width:659px){.panorama{padding-top:1.5rem}}
select,input,figure,option{background:#191e37}input::placeholder{color:#bbbaca}
#device #pinned{color:var(--ink)}#device button[aria-pressed=false]{opacity:.8}aside small{color:#b4b3cc}
article h2{font:400 clamp(1.8rem,2.3vw,3.4rem)/1 Fair;letter-spacing:-.012em}article section small{color:var(--hot)}
#grid{grid-template-columns:1fr;gap:2rem 1.8vw}
#grid.phone{grid-template-columns:repeat(auto-fill,minmax(min(43%,218px),1fr))}h2{overflow-wrap:anywhere}
:focus-visible{outline-color:#ffde89}
@media(min-width:660px){.panorama{display:flex;align-items:center;min-height:clamp(260px,25vw,575px);padding:0}
.panorama svg{position:absolute;bottom:-1px;right:0;width:52%;margin:0}.playbill{padding:2.1vw 0}h1{font-size:min(7.75vw,180px)}
#grid{grid-template-columns:repeat(2,minmax(0,1fr))}}
@media(min-width:1020px){#grid{grid-template-columns:repeat(3,minmax(0,1fr))}}
@media(min-width:1750px){#grid{grid-template-columns:repeat(4,minmax(0,1fr))}}
@media(hover:hover) and (pointer:fine){a:hover,button:hover{color:#ffa16a}#tour:hover,#shuffle:hover{background:#fffbdb}}
@media(prefers-reduced-motion:no-preference){.wheel{animation:orbit 68s linear infinite}.car{animation:orbit 68s linear reverse infinite}.bulbs{animation:dash 9s linear infinite}.spark{animation:twinkle 4s ease-in-out infinite alternate}}
@keyframes orbit{to{transform:rotate(360deg)}}@keyframes dash{to{stroke-dashoffset:100}}@keyframes twinkle{to{opacity:.28}}
</style>""")
v=['''<svg aria-hidden="true" viewBox="0 0 720 365">
<defs><radialGradient id="sunset" cx=".55" cy=".93" r=".88"><stop stop-color="#ef7458"/><stop offset=".43" stop-color="#613863"/><stop offset=".78" stop-color="#222447"/><stop offset="1" stop-color="#101328"/></radialGradient>
<linearGradient id="fade"><stop stop-color="#101328"/><stop offset=".25" stop-color="#101328" stop-opacity="0"/><stop offset=".91" stop-color="#101328" stop-opacity="0"/><stop offset="1" stop-color="#101328"/></linearGradient>
<path id="star" d="M0 -10Q1 -1 7 0Q1 1 0 10Q-1 1 -7 0Q-1 -1 0 -10" fill="#fff1bc"/></defs>
<path fill="url(#sunset)" d="M0 0H720V365H0Z"/><path fill="url(#fade)" d="M0 0H720V365H0Z"/>
<path fill="#ffe5aa" d="M238 66a45 45 0 1 0 48 58A47 47 0 0 1 238 66"/>''']
for i in range(109):
 x,y=random.randint(23,702),random.randint(25,269)
 if (x-238)**2+(y-110)**2<2350:continue
 v.append(f'<use href="#star" class="spark" transform="translate({x} {y}) scale({random.choice([.15,.17,.26,.35,.72])})" style="animation-delay:-{i%7}s"/>')
for i in range(9):
 x,y,r=random.choice([150,620])+random.randint(-50,55),random.randint(219,299),random.randint(9,30)
 v.append(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#181630"/><path stroke="#181630" stroke-width="9" d="M{x} {y}V365"/>')
v.append('<g transform="translate(408 172)"><path stroke="#1c1939" stroke-width="13" fill="none" d="M-83 208L0 0 83 208"/><path stroke="#ffb876" stroke-width="3" fill="none" d="M-83 208L0 0 83 208"/><g class="wheel">')
for r,c,w in [(143,'#ff8a5a',4),(132,'#edb571',1),(108,'#ff8a5a',1),(69,'#ffe69d',2),(32,'#feaf61',2)]:
 v.append(f'<circle r="{r}" stroke="{c}" stroke-width="{w}" fill="none"/>')
for i in range(18):
 a=i*20
 v.append(f'<path transform="rotate({a})" d="M0 0L0 -143L37 -101L49 -134M0 -143L-37 -101L0 0" stroke="#ffb579" stroke-width="1.3" fill="none"/>')
v.append('<circle r="143" class="bulbs" stroke="#fffba4" stroke-width="5" stroke-dasharray="2 8" fill="none"/><circle r="22" fill="#ff7957"/><use href="#star" transform="scale(2)"/>')
for i in range(18):
 a=math.radians(20*i)
 color=['#ff724f','#f9c965','#6ed4cd'][i%3]
 v.append(f'<g transform="translate({143*math.sin(a):.3f} {143*math.cos(a):.3f})"><g class="car"><path fill="#201831" d="M-10 9L0 -2L10 9V22H-10Z"/><path fill="{color}" d="M-13 14H13L9 24H-9ZM-13 6L0 -1L13 6Z"/><path fill="#ffe6a1" d="M-8 8H-1V13H-8ZM1 8H8V13H1Z"/></g></g>')
v.append('</g></g>')
for x,k in [(110,.46),(300,.52),(666,.58),(560,1.02),(218,.87)]:
 v.append(f'<g transform="translate({x} 365) scale({k})"><path fill="#15162d" d="M-98 0V-62H98V0Z"/><path stroke="#ffd789" stroke-width="2.5" d="M0 -131V-184"/><path fill="#ff7148" d="M0 -185l49 9 -49 11Z"/>')
 for j in range(-5,5):
  a,b=j*22,(j+1)*22
  c=['#fa6949','#ffdda0'][j%2]
  v.append(f'<path fill="{c}" d="M0 -146 Q{a*.33} -84 {a} -64q11 23 22 0Q{b*.33} -84 0 -146"/>')
 v.append('<path fill="#ffae66" d="M-30 0L0 -54L30 0Z"/><path stroke="#ffeb9b" stroke-width="6" stroke-dasharray="3 9" d="M-95 -42H95"/></g>')
v.append('</svg>')
Path('gallery.html').write_text(s.replace('ILLUSTRATION',''.join(v)))

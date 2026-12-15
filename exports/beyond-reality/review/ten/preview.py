from editions import *
import time
out=site/'ten'
out.mkdir(exist_ok=True)
def put(path,content):
 temp=path.with_suffix(path.suffix+'.part')
 temp.write_text(content);temp.replace(path)
def transfer(t,k):
 for sub,dest,tail in [('thumbs','thumbs',''),('thumbs','thumbs','-m'),('strips','motion',''),('frames','tablets','')]:
    f=Path(t)/sub/(k+tail+'.webp')
    target=out/dest/f.name
    if target.exists() and target.stat().st_mtime_ns==f.stat().st_mtime_ns:continue
    target.parent.mkdir(exist_ok=True)
    tmp=target.with_suffix('.part');shutil.copy2(f,tmp);tmp.replace(target)
def preview():
 new,plans,modules=load()
 ready=[]
 for r in new:
    k=r['id'];t=plans[k][0];f=Path(t)/'qa'/(k+'.json')
    if not f.exists():continue
    qa=json.loads(f.read_text())
    if qa['errors']:continue
    transfer(t,k);ready.append([k,r['title'],r['category']])
 print(len(ready),flush=True)
 put(out/'progress.html',"""<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>In the studio · Sakae Anime</title>
 <style>@font-face{font-family:Beyond;src:url(/beyond.woff2)}*{box-sizing:border-box}body{color:#f7f4ed;background:#141418;margin:0;padding:3vw;font:16px/1.45 Beyond,system-ui}section,header{display:flex;gap:1rem;align-items:center;justify-content:space-between;flex-wrap:wrap}a,button,input{font:inherit;color:inherit;display:inline-flex;align-items:center;min-height:46px;min-width:48px;text-decoration:none}button,input{border:1px solid #777;background:none;border-radius:8px;padding:0 14px}button{cursor:pointer}button.active{background:#f5fbaf;color:black}nav{display:flex;gap:.55rem}h1{font-weight:550;font-size:clamp(36px,6vw,100px);letter-spacing:-.064em;margin:.18em 0}p{max-width:68ch;color:#c2c2c9}main{display:grid;gap:24px 16px;grid-template-columns:repeat(auto-fill,minmax(min(100%,350px),1fr));padding:28px 0}article{display:grid;gap:8px;min-width:0;align-content:start}article a{display:block}img{width:100%;display:block;background:#222}small{font:12px monospace;color:#ccc}strong{font-size:1.35rem;letter-spacing:-.035em}header{padding-bottom:.75rem;border-bottom:1px solid #555}header b{color:#ffa87d}input{width:min(100%,360px)}.phone{grid-template-columns:repeat(auto-fill,minmax(min(46%,205px),1fr))}</style>
 <header><b>SAKAE ANIME　 /　 WORK IN PROGRESS</b><a href="/">Open the live gallery ↗</a></header>
 <h1>In the studio</h1><p>These new scenes passed the browser checks. Design and similarity review is still underway, so some previews will change. Reload to see the latest captures. Select an image to enlarge it.</p>
 <section><input type=search placeholder="Find a scene or collection" aria-label="Search"><nav><button class=active>Desktop</button><button>Phone</button><button>Motion</button></nav><output></output></section><main></main>
 <script>const rows="""+pack(ready)+"""
 const main=document.querySelector('main'),q=document.querySelector('input'),btns=[...document.querySelectorAll('button')]
 let mode=0
 function draw(){
 const results=rows.filter(r=>r.join(' ').toLowerCase().includes(q.value.toLowerCase()))
 document.querySelector('output').value=results.length.toLocaleString('en-US')+' previews'
 main.replaceChildren();main.classList.toggle('phone',mode===1)
 for(const [id,title,collection]of results){
 const card=document.createElement('article'),a=document.createElement('a'),img=new Image(),name=document.createElement('strong'),m=document.createElement('small')
 img.loading='lazy';img.style.aspectRatio=['1.6','390/844','1.88'][mode];img.style.objectFit='contain';img.alt=title
 a.href=img.src=(mode===2?'motion/':'thumbs/')+id+(mode===1?'-m':'')+'.webp';name.textContent=title;m.textContent=id+' · '+collection
 a.append(img);card.append(a,name,m);main.append(card)
 }}
 btns.forEach((b,i)=>b.onclick=()=>{mode=i;btns.forEach(x=>x.classList.toggle('active',x===b));draw()});q.oninput=draw;draw()
 </script></html>""")
if __name__=='__main__':
 while True:
    preview()
    if 'watch' not in sys.argv or Path('finish').exists():break
    time.sleep(55)

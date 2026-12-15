from art import *
import ast
movies=ast.literal_eval('['+Path('movie.py').read_text().split('movies=[')[1].split(']\ndef frame')[0]+']')
def short(i,movie):
 title,desc,pal=movie
 dep,n,wid=locate('portholes',i)
 data=Path('films')/(str(i)+'.webm')
 if not data.exists():return
 clip=data.read_bytes()
 assert len(clip)>15000
 code="""<script lang="ts">
 import type { Attachment } from 'svelte/attachments';
 import { untrack } from 'svelte';
 import source from './plate';
 let expanded=$state(false);
 let paused=$state(true);
 let toggle=()=>{};
 const project:Attachment<HTMLVideoElement> = film=>{
   const reduce=matchMedia('(prefers-reduced-motion: reduce)');
   const sync=()=>{
     if(document.hidden||untrack(()=>paused))film.pause();
     else void film.play().catch(()=>{if(film.isConnected)paused=true});
   };
   const preference=()=>{
     paused=reduce.matches;
     sync();
   };
   toggle=()=>{paused=!paused;sync()};
   preference();
   reduce.addEventListener('change',preference);
   document.addEventListener('visibilitychange',sync);
   return ()=>{
     toggle=()=>{};
     reduce.removeEventListener('change',preference);
     document.removeEventListener('visibilitychange',sync);
     film.pause();
     film.removeAttribute('src');
     film.load();
   };
 };
</script>

<main class={{expanded}}>
 <header><span><i></i> Short films　 /　NO</span><span>24 fps　　00:04</span></header>
 <section>
   <figure>
     <video src={source} aria-label="CAPTION" muted loop playsinline preload="auto" {@attach project}></video>
   </figure>
   <article><h1>TITLE</h1><p>CAPTION</p></article>
 </section>
 <footer>
   <button onclick={()=>expanded=!expanded} aria-expanded={expanded}>{expanded?'Close frame　−':'Open frame　＋'}</button>
   <button onclick={()=>toggle()}>{paused?'Play ▶':'Pause Ⅱ'}</button>
 </footer>
</main>
<style>
 main{background:oklch(from ~0 l c h);color:~4;min-height:100dvh;box-sizing:border-box;padding:2.8dvh 5vw;display:grid;grid-template-rows:auto 1fr auto;overflow:clip;font:500 16px/1.3 system-ui;position:relative;isolation:isolate}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:.8em}
 header{font:11px monospace;text-transform:uppercase;letter-spacing:.07em}
 i{width:11px;height:11px;background:~3;border-radius:50%;display:inline-block;margin-right:.7em}
 h1{font:FONTWT clamp(2rem,SIZEvw,8rem)/.94 'FONTFACE',serif;letter-spacing:-.05em;margin:0}
 p{font-size:clamp(1rem,1.5vw,1.4rem);max-width:25ch;margin:.92em 0 0;text-wrap:balance}
 section{display:grid;place-items:center;align-content:center;gap:4dvh;padding:3dvh 0}
 figure{margin:0;position:relative;width:min(90vw,52dvh);aspect-ratio:1;clip-path:WINDOW}
 video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 article{width:min(87vw,52dvh)}
 footer{padding-top:1em;border-top:1px solid color-mix(in oklch,~4 40%,transparent)}
 button{min-height:48px;padding:0 1.2em;border:1px solid ~4;background:none;font:600 15px system-ui;cursor:pointer;color:inherit;border-radius:RADIUSpx}
 button:first-child{background:~4;color:~0}
 @media(min-width:830px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;gap:4vw}
   figure{width:min(47vw,74dvh)}
   article{width:37vw}
   h1{font-size:min(BIGvw,17dvh)}
   ALT
 }
 main.expanded figure{clip-path:FULL;scale:1.035}
 main.expanded article{translate:0 .55em}
 @media(prefers-reduced-motion:no-preference){figure,article{transition:clip-path .85s cubic-bezier(.72,.04,.12,1),scale .72s,translate .82s}}
 @media(hover:hover) and (pointer:fine){button:hover{outline:3px solid ~3;outline-offset:3px}}
</style>"""
 mask=[('circle(43%)','circle(72%)'),('inset(5% 9% round 45% 45% 0 0)','inset(0% 0% round 0% 0% 0 0)'),('inset(16% 0 round 7%)','inset(0% 0 round 0%)'),('polygon(15% 0,100% 0,85% 100%,0 100%)','polygon(0 0,100% 0,100% 100%,0 100%)'),('inset(0 4% round 50% 50% 49% 0)','inset(0 0 round 0% 0% 0% 0)')][i%5]
 alt=['figure{order:1}article{border-left:4px solid ~3;padding-left:2vw}', 'article{text-align:center}p{margin-inline:auto}', 'figure{order:1}article{align-self:end;padding-bottom:8dvh}', 'article{align-self:start;text-align:right;padding-top:8dvh}p{margin-left:auto}', 'figure{order:1}article{align-self:start;padding-top:5dvh}', 'section{grid-template-columns:1fr}figure,article{grid-area:1/1}article{justify-self:end;text-align:right;width:33vw}figure{justify-self:start}p{margin-left:auto}', 'figure{order:1}article{justify-self:start;text-align:center}p{margin-inline:auto}', 'article{align-self:end;padding-bottom:6dvh;border-top:2px solid;padding-top:2em}', 'figure{order:1}article{display:flex;align-items:start;gap:2em;flex-direction:column-reverse}', 'article p{border-top:1px solid;padding-top:1em}'][i%10]
 for key,val in {'NO':str(i+1).zfill(2),'CAPTION':desc,'WINDOW':mask[0],'FULL':mask[1],'ALT':alt,'RADIUS':str([30,0,8][i%3]),'SIZE':str(round(min(18,114/len(title)),2)),'BIG':str(round(min(10,53/max(map(len,title.split()))),2))}.items():code=code.replace(key,val)
 d=save(dep,n,'portholes',title,wid,'Design a short film reveal for this supplied silent four-second loop. '+desc+' Build a controllable aperture and an accessible play or pause button.','Frame a miniature film in a moving aperture. Use a cubic-bezier reveal with a fixed playback surface. Pause on visibility loss and respect reduced motion until the viewer presses Play.',colorize(code,pal.split()),media={'file':'plate.ts','format':'video/webm','attribution':'Original procedural animation for this scene','frames':96,'fps':24,'size':[576,576],'sha256':hashlib.sha256(clip).hexdigest()},font=[0,9,2,1,6,5,0,7,8,4][wid])
 if d:
    (d/'plate.ts').write_text("export default 'data:video/webm;base64,"+base64.b64encode(clip).decode()+"';\n")
    (d/'ready').touch()
for i,row in enumerate(movies):short(i,row)

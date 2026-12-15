<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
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
 <header><span><i></i> Short films　 /　07</span><span>24 fps　　00:04</span></header>
 <section>
   <figure>
     <video src={source} aria-label="Two paper kites meet above the hills." muted loop playsinline preload="auto" {@attach project}></video>
   </figure>
   <article><h1>Kites</h1><p>Two paper kites meet above the hills.</p></article>
 </section>
 <footer>
   <button onclick={()=>expanded=!expanded} aria-expanded={expanded}>{expanded?'Close frame　−':'Open frame　＋'}</button>
   <button onclick={()=>toggle()}>{paused?'Play ▶':'Pause Ⅱ'}</button>
 </footer>
</main>
<style>
 main{background:oklch(from #15314b l c h);color:#fff6c2;min-height:100dvh;box-sizing:border-box;padding:2.8dvh 5vw;display:grid;grid-template-rows:auto 1fr auto;overflow:clip;font:500 16px/1.3 system-ui;position:relative;isolation:isolate}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:.8em}
 header{font:11px monospace;text-transform:uppercase;letter-spacing:.07em}
 i{width:11px;height:11px;background:#f06f41;border-radius:50%;display:inline-block;margin-right:.7em}
 h1{font:730 clamp(2rem,18vw,8rem)/.94 'Bricolage Grotesque Variable',serif;letter-spacing:-.05em;margin:0}
 p{font-size:clamp(1rem,1.5vw,1.4rem);max-width:25ch;margin:.92em 0 0;text-wrap:balance}
 section{display:grid;place-items:center;align-content:center;gap:4dvh;padding:3dvh 0}
 figure{margin:0;position:relative;width:min(90vw,52dvh);aspect-ratio:1;clip-path:inset(5% 9% round 45% 45% 0 0)}
 video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 article{width:min(87vw,52dvh)}
 footer{padding-top:1em;border-top:1px solid color-mix(in oklch,#fff6c2 40%,transparent)}
 button{min-height:48px;padding:0 1.2em;border:1px solid #fff6c2;background:none;font:600 15px system-ui;cursor:pointer;color:inherit;border-radius:30px}
 button:first-child{background:#fff6c2;color:#15314b}
 @media(min-width:830px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;gap:4vw}
   figure{width:min(47vw,74dvh)}
   article{width:37vw}
   h1{font-size:min(10vw,17dvh)}
   figure{order:1}article{justify-self:start;text-align:center}p{margin-inline:auto}
 }
 main.expanded figure{clip-path:inset(0% 0% round 0% 0% 0 0);scale:1.035}
 main.expanded article{translate:0 .55em}
 @media(prefers-reduced-motion:no-preference){figure,article{transition:clip-path .85s cubic-bezier(.72,.04,.12,1),scale .72s,translate .82s}}
 @media(hover:hover) and (pointer:fine){button:hover{outline:3px solid #f06f41;outline-offset:3px}}
</style>

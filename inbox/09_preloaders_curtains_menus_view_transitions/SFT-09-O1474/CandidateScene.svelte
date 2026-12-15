<script lang="ts">
  import '@fontsource-variable/newsreader';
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
 <header><span><i></i> Short films　 /　09</span><span>24 fps　　00:04</span></header>
 <section>
   <figure>
     <video src={source} aria-label="A little red ferry threads a chain of islands." muted loop playsinline preload="auto" {@attach project}></video>
   </figure>
   <article><h1>Eastbound</h1><p>A little red ferry threads a chain of islands.</p></article>
 </section>
 <footer>
   <button onclick={()=>expanded=!expanded} aria-expanded={expanded}>{expanded?'Close frame　−':'Open frame　＋'}</button>
   <button onclick={()=>toggle()}>{paused?'Play ▶':'Pause Ⅱ'}</button>
 </footer>
</main>
<style>
 main{background:oklch(from #142345 l c h);color:#fff1cc;min-height:100dvh;box-sizing:border-box;padding:2.8dvh 5vw;display:grid;grid-template-rows:auto 1fr auto;overflow:clip;font:500 16px/1.3 system-ui;position:relative;isolation:isolate}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:.8em}
 header{font:11px monospace;text-transform:uppercase;letter-spacing:.07em}
 i{width:11px;height:11px;background:#e8402c;border-radius:50%;display:inline-block;margin-right:.7em}
 h1{font:570 clamp(2rem,12.67vw,8rem)/.94 'Newsreader Variable',serif;letter-spacing:-.05em;margin:0}
 p{font-size:clamp(1rem,1.5vw,1.4rem);max-width:25ch;margin:.92em 0 0;text-wrap:balance}
 section{display:grid;place-items:center;align-content:center;gap:4dvh;padding:3dvh 0}
 figure{margin:0;position:relative;width:min(90vw,52dvh);aspect-ratio:1;clip-path:polygon(15% 0,100% 0,85% 100%,0 100%)}
 video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
 article{width:min(87vw,52dvh)}
 footer{padding-top:1em;border-top:1px solid color-mix(in oklch,#fff1cc 40%,transparent)}
 button{min-height:48px;padding:0 1.2em;border:1px solid #fff1cc;background:none;font:600 15px system-ui;cursor:pointer;color:inherit;border-radius:8px}
 button:first-child{background:#fff1cc;color:#142345}
 @media(min-width:830px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;gap:4vw}
   figure{width:min(47vw,74dvh)}
   article{width:37vw}
   h1{font-size:min(5.89vw,17dvh)}
   figure{order:1}article{display:flex;align-items:start;gap:2em;flex-direction:column-reverse}
 }
 main.expanded figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%);scale:1.035}
 main.expanded article{translate:0 .55em}
 @media(prefers-reduced-motion:no-preference){figure,article{transition:clip-path .85s cubic-bezier(.72,.04,.12,1),scale .72s,translate .82s}}
 @media(hover:hover) and (pointer:fine){button:hover{outline:3px solid #e8402c;outline-offset:3px}}
</style>

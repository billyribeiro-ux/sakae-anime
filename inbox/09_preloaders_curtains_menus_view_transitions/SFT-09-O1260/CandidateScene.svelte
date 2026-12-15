<script lang="ts">
  import '@fontsource-variable/newsreader';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#9cc7b3"/>
    <circle cx="263" cy="288" r="231" fill="#eb6b32"/>
    <path d="M122 557L188 296L95 80L273 171Q401 165 423 287L575 320L482 384L345 394L402 566Z" fill="#281c24"/>
    <path d="M213 512L259 375L345 394L402 566Z" fill="#f7e7b3"/>
    <circle cx="353" cy="258" r="27" fill="#f7e7b3"/>
    <circle cx="364" cy="258" r="14" fill="#281c24"/>
    <circle cx="536" cy="328" r="26" fill="#eb6b32"/></svg>`);
</script>

<main class={{ open }}>
 <header>Column　／　05 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A curious ear breaks the silhouette of a racing dog." width="600" height="600"/></figure>
   <div><h1>Hound</h1><p>A curious ear breaks the silhouette of a racing dog.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f7e7b3 l c h);color:#281c24;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#eb6b32;clip-path:polygon(12% 0,100% 0,88% 100%,0 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(52deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:570 clamp(2.45rem,17vw,7rem)/.91 'Newsreader Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#281c24;color:#f7e7b3;border:none;cursor:pointer;border-radius:40px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 3s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #eb6b32}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(11.2vw,17dvh)}
   section{grid-template-columns:1fr 1fr}figure{order:1}div{border-top:6px solid;padding-top:2em}
 }
</style>

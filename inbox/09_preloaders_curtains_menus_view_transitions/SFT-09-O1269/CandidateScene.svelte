<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#f29e3f"/>
    <circle cx="238" cy="212" r="163" fill="#f6dca4"/>
    <path d="M0 379H71V271H198V376L398 357V231H505V293H600V600H0Z" fill="#e95832"/>
    <path d="M0 428Q273 348 600 488V600H0Z" fill="#22202a"/>
    <path d="M301 473V139Q331 93 351 139V246Q407 241 398 183Q421 148 437 183Q453 287 351 294V473Z" fill="#22202a"/>
    <path d="M313 349Q203 368 214 250Q231 213 259 250Q249 304 312 294Z" fill="#22202a"/></svg>`);
</script>

<main class={{ open }}>
 <header>Growth　／　14 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A lone saguaro holds up the western sky." width="600" height="600"/></figure>
   <div><h1>Badlands</h1><p>A lone saguaro holds up the western sky.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f6dca4 l c h);color:#22202a;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#e95832;clip-path:inset(10% 0 round 2% 44%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(169deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,14.88vw,7rem)/.91 'Bricolage Grotesque Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#22202a;color:#f6dca4;border:none;cursor:pointer;border-radius:40px;font:inherit}
 .open figure{clip-path:inset(0% 0 round 0% 0%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 4s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #e95832}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(7.0vw,17dvh)}
   section{align-items:start}figure{order:1}div{padding-top:1em}
 }
</style>

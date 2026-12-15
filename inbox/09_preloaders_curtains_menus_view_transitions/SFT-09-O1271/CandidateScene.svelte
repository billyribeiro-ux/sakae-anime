<script lang="ts">
  import '@fontsource-variable/space-grotesk';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#f2d9a9"/>
    <circle cx="350" cy="271" r="214" fill="#ec6d3c"/>
    <path d="M311 493Q52 412 87 182Q110 78 263 111L278 184L320 116Q494 45 509 235Q516 408 311 493Z" fill="#153728"/>
    <path d="M272 211L142 150L289 249L156 244L293 292L167 325L298 331L291 527H313L320 350L452 316L317 316L445 225L310 274L367 156L299 228Z" fill="#469362"/>
    <circle cx="216" cy="199" r="12" fill="#f2d9a9"/>
    <ellipse cx="372" cy="346" rx="17" ry="9" fill="#f2d9a9"/></svg>`);
</script>

<main class={{ open }}>
 <header>Stencil　／　16 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A single leaf opens against a sunlit wall." width="600" height="600"/></figure>
   <div><h1>Monstera</h1><p>A single leaf opens against a sunlit wall.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f2d9a9 l c h);color:#153728;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#ec6d3c;clip-path:inset(3% 6% round 46% 46% 0 0);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(20deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,14.88vw,7rem)/.91 'Space Grotesk Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#153728;color:#f2d9a9;border:none;cursor:pointer;border-radius:0px;font:inherit}
 .open figure{clip-path:inset(0% 0% round 0% 0% 0 0)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 6s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #ec6d3c}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(7.0vw,17dvh)}
   figure{justify-self:end}div{align-self:end}
 }
</style>

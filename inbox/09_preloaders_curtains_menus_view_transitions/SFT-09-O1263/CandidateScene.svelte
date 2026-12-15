<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#342036"/>
    <path d="M87 98Q344 7 545 193L433 526H137L209 352Z" fill="#91344c"/>
    <path d="M141 129Q381 22 487 202L387 491H176L247 340Z" fill="#c76644"/>
    <path d="M201 172Q352 64 440 213L354 444L225 429L281 330Z" fill="#f4d2a6"/>
    <path d="M75 375L341 321L236 478H127Z" fill="#342036"/>
    <circle cx="311" cy="272" r="8" fill="#342036"/>
    <path d="M304 279H318L323 326H301Z" fill="#342036"/></svg>`);
</script>

<main class={{ open }}>
 <header>Mirror　／　08 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A tiny climber looks down through a limestone opening." width="600" height="600"/></figure>
   <div><h1>Cavern</h1><p>A tiny climber looks down through a limestone opening.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f4d2a6 l c h);color:#342036;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#c76644;clip-path:polygon(0 26%,72% 0,100% 74%,28% 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(91deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,17vw,7rem)/.91 'Rethink Sans Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#342036;color:#f4d2a6;border:none;cursor:pointer;border-radius:40px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 6s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #c76644}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(9.33vw,17dvh)}
   figure{border-radius:50%}div{text-align:right;justify-self:end}p{margin-left:auto}
 }
</style>

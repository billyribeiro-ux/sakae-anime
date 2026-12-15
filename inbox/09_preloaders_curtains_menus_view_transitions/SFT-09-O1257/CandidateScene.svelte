<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#dc392d"/>
    <ellipse cx="236" cy="386" rx="173" ry="106" fill="#fffff2"/>
    <path d="M296 399Q205 166 407 128L418 157Q277 191 347 390Z" fill="#fffff2"/>
    <ellipse cx="421" cy="139" rx="48" ry="27" fill="#fffff2"/>
    <path d="M429 138L566 145L465 158Z" fill="#191f2a"/>
    <circle cx="437" cy="134" r="6" fill="#191f2a"/>
    <path d="M74 323Q267 309 343 478Q104 447 74 323" fill="#191f2a"/>
    <path d="M191 469H201V580H191Z" fill="#f7f0d4"/></svg>`);
</script>

<main class={{ open }}>
 <header>Garden　／　02 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A crane bends its long neck over a red pond." width="600" height="600"/></figure>
   <div><h1>Tancho</h1><p>A crane bends its long neck over a red pond.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f7f0d4 l c h);color:#191f2a;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#dc392d;clip-path:circle(45%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(13deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:400 clamp(2.45rem,17vw,7rem)/.91 'Instrument Serif',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#191f2a;color:#f7f0d4;border:none;cursor:pointer;border-radius:40px;font:inherit}
 .open figure{clip-path:circle(73%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 4s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #dc392d}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(9.33vw,17dvh)}
   figure{order:1}div{align-self:end}h1{writing-mode:vertical-rl;font-size:min(10dvh,10.67dvh)}
 }
</style>

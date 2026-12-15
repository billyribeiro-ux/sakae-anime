<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#112f4d"/>
    <circle cx="315" cy="309" r="230" fill="#309ba3"/>
    <circle cx="315" cy="309" r="206" fill="#112f4d"/>
    <circle cx="315" cy="309" r="167" fill="#309ba3"/>
    <circle cx="315" cy="309" r="154" fill="#112f4d"/>
    <path d="M115 393Q59 169 375 123Q498 251 195 382L108 525L85 418L13 369Z" fill="#f04d21"/>
    <path d="M204 219Q367 143 341 295Q251 345 204 219" fill="#f7e7cb"/>
    <circle cx="335" cy="168" r="14" fill="#f7e7cb"/>
    <circle cx="337" cy="164" r="6" fill="#112f4d"/>
    <path d="M303 255Q408 278 403 363L300 314Z" fill="#f04d21"/></svg>`);
</script>

<main class={{ open }}>
 <header>Cinder　／　10 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A carp jumps through broken circles of water." width="600" height="600"/></figure>
   <div><h1>Leaping koi</h1><p>A carp jumps through broken circles of water.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f7e7cb l c h);color:#112f4d;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#f04d21;clip-path:polygon(12% 0,100% 0,88% 100%,0 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(117deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:400 clamp(2.45rem,10.82vw,7rem)/.91 'Instrument Serif',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#112f4d;color:#f7e7cb;border:none;cursor:pointer;border-radius:0px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 4s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #f04d21}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(8.0vw,17dvh)}
   section{gap:5vw}figure{justify-self:center}div{border-left:1px solid;padding-left:2em}
 }
</style>

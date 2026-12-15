<script lang="ts">
  import '@fontsource-variable/syne';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#e44431"/>
    <path d="M74 548V251A226 198 0 1 1 526 251V548Z" fill="#fce2af"/>
    <path d="M128 548V255A172 146 0 1 1 472 255V548Z" fill="#1e2536"/>
    <path d="M290 80H310V220H290Z" fill="#fce2af"/>
    <circle cx="300" cy="435" r="37" fill="#fce2af"/>
    <path d="M170 428Q218 383 216 278Q221 142 336 194Q393 201 394 300Q396 392 443 428Z" fill="#dd8020"/>
    <path d="M235 319H371V337H235Z" fill="#fce2af"/></svg>`);
</script>

<main class={{ open }}>
 <header>Spectrum　／　22 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A bronze bell hangs between two stone arches." width="600" height="600"/></figure>
   <div><h1>Bell tower</h1><p>A bronze bell hangs between two stone arches.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #fce2af l c h);color:#1e2536;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#dd8020;clip-path:circle(45%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(98deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,11.9vw,7rem)/.91 'Syne Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#1e2536;color:#fce2af;border:none;cursor:pointer;border-radius:0px;font:inherit}
 .open figure{clip-path:circle(73%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 4s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #dd8020}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(11.2vw,17dvh)}
   figure{order:1}div{align-self:end}h1{writing-mode:vertical-rl;font-size:min(10dvh,6.4dvh)}
 }
</style>

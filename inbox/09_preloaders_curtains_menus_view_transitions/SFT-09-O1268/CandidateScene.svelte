<script lang="ts">
  import '@fontsource-variable/syne';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#e19ccc"/>
    <path d="M0 305L600 192V600H0Z" fill="#fef6c7"/>
    <circle cx="162" cy="396" r="114" fill="#131c33"/>
    <circle cx="435" cy="396" r="114" fill="#131c33"/>
    <circle cx="162" cy="396" r="86" fill="#fef6c7"/>
    <circle cx="435" cy="396" r="86" fill="#fef6c7"/>
    <path fill="none" d="M162 396L251 253L307 396L162 396L387 282L435 396" stroke="#ff5837" stroke-width="9"/>
    <path d="M229 262Q245 140 371 137L328 210L409 266L394 282L284 225L260 261Z" fill="#131c33"/>
    <circle cx="411" cy="154" r="46" fill="#ff5837"/>
    <path d="M229 262L349 286L313 402L286 396L300 312L219 286Z" fill="#131c33"/></svg>`);
</script>

<main class={{ open }}>
 <header>Spectrum　／　13 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A track cyclist leans into the bend." width="600" height="600"/></figure>
   <div><h1>Velodrome</h1><p>A track cyclist leans into the bend.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #fef6c7 l c h);color:#131c33;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#ff5837;clip-path:polygon(0 26%,72% 0,100% 74%,28% 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(156deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,13.22vw,7rem)/.91 'Syne Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#131c33;color:#fef6c7;border:none;cursor:pointer;border-radius:0px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 3s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #ff5837}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(6.22vw,17dvh)}
   figure{order:1}div{text-align:center;justify-self:center}p{margin-inline:auto}
 }
</style>

<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#f69546"/>
    <circle cx="373" cy="325" r="156" fill="#b2e7ed"/>
    <path d="M0 393H600V600H0Z" fill="#f2473b"/>
    <path d="M161 547Q299 271 173 187Q338 289 208 548Z" fill="#172441"/>
    <path d="M171 194Q42 258 26 326Q42 194 166 165Q84 168 21 129Q147 91 192 155Q271 35 383 102Q256 112 194 166Q358 123 426 249Q289 175 171 194Z" fill="#172441"/>
    <path d="M0 500Q209 431 600 526V600H0Z" fill="#172441"/></svg>`);
</script>

<main class={{ open }}>
 <header>Index　／　20 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A warm wind bends a palm across the shore." width="600" height="600"/></figure>
   <div><h1>Sirocco</h1><p>A warm wind bends a palm across the shore.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #b2e7ed l c h);color:#172441;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#f2473b;clip-path:polygon(12% 0,100% 0,88% 100%,0 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(72deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,17vw,7rem)/.91 'Archivo Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#172441;color:#b2e7ed;border:none;cursor:pointer;border-radius:40px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 6s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #f2473b}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(8.0vw,17dvh)}
   section{gap:5vw}figure{justify-self:center}div{border-left:1px solid;padding-left:2em}
 }
</style>

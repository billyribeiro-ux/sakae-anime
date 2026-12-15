<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#3397b7"/>
    <path d="M0 114H600V123H0Z" fill="#f8ebbc"/>
    <path d="M0 468H600V477H0Z" fill="#f8ebbc"/>
    <circle cx="375" cy="260" r="55" fill="#101f3b"/>
    <path d="M114 325Q238 243 329 276L357 334L258 344L110 392L30 394L30 362Z" fill="#101f3b"/>
    <path d="M317 308L412 324L572 254L587 272L433 370L311 341Z" fill="#101f3b"/>
    <path d="M177 323L25 306V275L217 279Z" fill="#101f3b"/>
    <circle cx="365" cy="251" r="44" fill="#f1603f"/>
    <path d="M410 253H337V269H410Z" fill="#101f3b"/>
    <path d="M129 297H189L208 362L155 377Z" fill="#f1603f"/></svg>`);
</script>

<main class={{ open }}>
 <header>Garden　／　15 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A diver slips under the last lane rope." width="600" height="600"/></figure>
   <div><h1>Lap pool</h1><p>A diver slips under the last lane rope.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f8ebbc l c h);color:#101f3b;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#3397b7;clip-path:polygon(12% 0,100% 0,88% 100%,0 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(7deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:400 clamp(2.45rem,14.88vw,7rem)/.91 'Instrument Serif',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#101f3b;color:#f8ebbc;border:none;cursor:pointer;border-radius:7px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 5s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #3397b7}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(12vw,17dvh)}
   section{grid-template-columns:1fr 1fr}figure{order:1}div{border-top:6px solid;padding-top:2em}
 }
</style>

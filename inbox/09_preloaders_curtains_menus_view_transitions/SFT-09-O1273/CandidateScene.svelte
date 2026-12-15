<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#171934"/>
    <circle cx="301" cy="280" r="230" fill="#4e4c9e"/>
    <circle cx="414" cy="142" r="43" fill="#f3dfc4"/>
    <circle cx="158" cy="183" r="7" fill="#f3dfc4"/>
    <circle cx="218" cy="120" r="4" fill="#f3dfc4"/>
    <circle cx="142" cy="258" r="13" fill="#f3dfc4"/>
    <path d="M238 456L281 333H299L274 456H365L308 333H332L409 456H600V600H0V456Z" fill="#171934"/>
    <path d="M139 320L422 156L471 251L167 370Z" fill="#df7829"/>
    <path d="M121 334L143 321L166 358L145 376Z" fill="#f3dfc4"/>
    <path d="M401 162L442 140L496 241L455 268Z" fill="#171934"/>
    <circle cx="301" cy="323" r="36" fill="#171934"/></svg>`);
</script>

<main class={{ open }}>
 <header>Cinder　／　18 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A copper telescope seeks the evening star." width="600" height="600"/></figure>
   <div><h1>Observatory</h1><p>A copper telescope seeks the evening star.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f3dfc4 l c h);color:#171934;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#df7829;clip-path:polygon(0 26%,72% 0,100% 74%,28% 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(46deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:400 clamp(2.45rem,10.82vw,7rem)/.91 'Instrument Serif',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#171934;color:#f3dfc4;border:none;cursor:pointer;border-radius:7px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 4s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #df7829}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(5.09vw,17dvh)}
   figure{border-radius:50%}div{text-align:right;justify-self:end}p{margin-left:auto}
 }
</style>

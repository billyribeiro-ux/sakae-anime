<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#81a7c1"/>
    <circle cx="384" cy="243" r="167" fill="#d23828"/>
    <path d="M111 508H469V569H111Z" fill="#141c32"/>
    <path d="M159 191H411V514H159Z" fill="#f8efc7"/>
    <path d="M193 219H215V502H193Z" fill="#141c32"/>
    <path d="M250 219H272V502H250Z" fill="#141c32"/>
    <path d="M309 219H331V502H309Z" fill="#141c32"/>
    <path d="M365 219H387V502H365Z" fill="#141c32"/>
    <path d="M111 126H466V205H111Z" fill="#f8efc7"/>
    <path d="M129 143H446V165H129Z" fill="#141c32"/></svg>`);
</script>

<main class={{ open }}>
 <header>Object　／　11 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A fluted column stands before a perfect red circle." width="600" height="600"/></figure>
   <div><h1>Pillar</h1><p>A fluted column stands before a perfect red circle.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f8efc7 l c h);color:#141c32;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#d23828;clip-path:inset(3% 6% round 46% 46% 0 0);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(130deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,17vw,7rem)/.91 'Plus Jakarta Sans Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#141c32;color:#f8efc7;border:none;cursor:pointer;border-radius:40px;font:inherit}
 .open figure{clip-path:inset(0% 0% round 0% 0% 0 0)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 5s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #d23828}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(9.33vw,17dvh)}
   section{grid-template-columns:1fr}figure,div{grid-area:1/1}div{justify-self:end;text-align:right;max-width:42vw}p{margin-left:auto}
 }
</style>

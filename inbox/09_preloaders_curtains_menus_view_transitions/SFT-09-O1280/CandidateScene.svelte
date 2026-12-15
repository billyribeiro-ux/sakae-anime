<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#6995ab"/>
    <circle cx="301" cy="311" r="220" fill="#f7edc7"/>
    <path d="M11 456L560 379L590 399L22 486Z" fill="#182838"/>
    <circle cx="289" cy="286" r="138" fill="#182838"/>
    <circle cx="377" cy="203" r="96" fill="#182838"/>
    <path d="M422 191L542 204L448 223Z" fill="#182838"/>
    <path d="M238 327L44 372L191 385Z" fill="#182838"/>
    <ellipse cx="355" cy="294" rx="98" ry="101" fill="#e5412d"/>
    <circle cx="404" cy="178" r="12" fill="#f7edc7"/>
    <path d="M212 318Q156 190 289 222Q343 278 212 318Z" fill="#182838"/></svg>`);
</script>

<main class={{ open }}>
 <header>Growth　／　25 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A red robin perches on a snowy branch." width="600" height="600"/></figure>
   <div><h1>Winter song</h1><p>A red robin perches on a snowy branch.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f7edc7 l c h);color:#182838;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#e5412d;clip-path:polygon(12% 0,100% 0,88% 100%,0 100%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(137deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,10.82vw,7rem)/.91 'Bricolage Grotesque Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#182838;color:#f7edc7;border:none;cursor:pointer;border-radius:0px;font:inherit}
 .open figure{clip-path:polygon(0 0,100% 0,100% 100%,0 100%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 3s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #e5412d}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(9.33vw,17dvh)}
   section{grid-template-columns:1fr 1fr}figure{order:1}div{border-top:6px solid;padding-top:2em}
 }
</style>

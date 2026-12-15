<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#f8dfaf"/>
    <circle cx="293" cy="300" r="250" fill="#f27528"/>
    <path d="M153 571V260A142 142 0 1 1 437 260V571Z" fill="#192b27"/>
    <circle cx="222" cy="225" r="51" fill="#fbf5dc"/>
    <path d="M258 202H491Q592 202 581 354L260 319Z" fill="#f27528"/>
    <path d="M504 205Q592 216 580 354L516 345Z" fill="#192b27"/>
    <circle cx="220" cy="220" r="17" fill="#192b27"/>
    <circle cx="227" cy="214" r="5" fill="#fbf5dc"/></svg>`);
</script>

<main class={{ open }}>
 <header>Growth　／　01 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A toucan balances a beak as bright as the morning sun." width="600" height="600"/></figure>
   <div><h1>Toco</h1><p>A toucan balances a beak as bright as the morning sun.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f8dfaf l c h);color:#192b27;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#f27528;clip-path:inset(3% 6% round 46% 46% 0 0);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(0deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,17vw,7rem)/.91 'Bricolage Grotesque Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#192b27;color:#f8dfaf;border:none;cursor:pointer;border-radius:0px;font:inherit}
 .open figure{clip-path:inset(0% 0% round 0% 0% 0 0)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 3s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #f27528}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(12vw,17dvh)}
   section{grid-template-columns:1fr}figure,div{grid-area:1/1}div{justify-self:end;text-align:right;max-width:42vw}p{margin-left:auto}
 }
</style>

<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#609088"/>
    <circle cx="207" cy="233" r="163" fill="#d74f30"/>
    <circle cx="401" cy="400" r="145" fill="#d74f30"/>
    <circle cx="207" cy="233" r="117" fill="#fce6c8"/>
    <circle cx="401" cy="400" r="106" fill="#fce6c8"/>
    <circle cx="207" cy="233" r="92" fill="#361f24"/>
    <circle cx="401" cy="400" r="82" fill="#361f24"/>
    <path d="M202 152Q269 148 279 201L242 181Z" fill="#609088"/>
    <circle cx="372" cy="417" r="35" fill="#d74f30"/>
    <ellipse cx="340" cy="254" rx="33" ry="18" fill="#fce6c8"/>
    <ellipse cx="481" cy="484" rx="42" ry="20" fill="#fce6c8"/></svg>`);
</script>

<main class={{ open }}>
 <header>Object　／　21 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A pair of espresso cups leaves a trace on the table." width="600" height="600"/></figure>
   <div><h1>Coffee break</h1><p>A pair of espresso cups leaves a trace on the table.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #fce6c8 l c h);color:#361f24;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#d74f30;clip-path:inset(3% 6% round 46% 46% 0 0);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(85deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,9.92vw,7rem)/.91 'Plus Jakarta Sans Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#361f24;color:#fce6c8;border:none;cursor:pointer;border-radius:7px;font:inherit}
 .open figure{clip-path:inset(0% 0% round 0% 0% 0 0)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 3s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #d74f30}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(9.33vw,17dvh)}
   section{grid-template-columns:1fr}figure,div{grid-area:1/1}div{justify-self:end;text-align:right;max-width:42vw}p{margin-left:auto}
 }
</style>

<script lang="ts">
  import '@fontsource-variable/fraunces';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#6bb8a5"/>
    <path d="M100 161H500L440 545H160Z" fill="#fbe7bc"/>
    <path d="M143 279H457L421 513H179Z" fill="#242244"/>
    <circle cx="241" cy="348" r="74" fill="#e63139"/>
    <circle cx="361" cy="383" r="69" fill="#e63139"/>
    <path fill="none" d="M235 329Q242 96 419 75Q302 156 352 389" stroke="#e63139" stroke-width="8"/>
    <path d="M262 155Q158 174 151 64Q239 82 262 155" fill="#242244"/>
    <circle cx="319" cy="270" r="16" fill="#fbe7bc"/>
    <circle cx="276" cy="468" r="14" fill="#fbe7bc"/>
    <circle cx="205" cy="323" r="9" fill="#fbe7bc"/>
    <circle cx="336" cy="362" r="10" fill="#fbe7bc"/></svg>`);
</script>

<main class={{ open }}>
 <header>Folio　／　17 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="Twin cherries drop into a glass of fizz." width="600" height="600"/></figure>
   <div><h1>Cherry soda</h1><p>Twin cherries drop into a glass of fizz.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #fbe7bc l c h);color:#242244;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#e63139;clip-path:circle(45%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(33deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:570 clamp(2.45rem,10.82vw,7rem)/.91 'Fraunces Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#242244;color:#fbe7bc;border:none;cursor:pointer;border-radius:40px;font:inherit}
 .open figure{clip-path:circle(73%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 3s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #e63139}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(9.33vw,17dvh)}
   section{display:grid;grid-template-columns:1fr}figure,div{grid-area:1/1}figure{justify-self:end}div{z-index:1;max-width:43vw}
 }
</style>

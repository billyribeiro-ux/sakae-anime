<script lang="ts">
  import '@fontsource-variable/archivo';
 let open=$state(false);
 const print='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600"><path d="M0 0H600V600H0Z" fill="#15152c"/>
    <circle cx="415" cy="166" r="117" fill="#e6836b"/>
    <circle cx="452" cy="123" r="120" fill="#15152c"/>
    <circle cx="164" cy="190" r="8" fill="#707ccc"/>
    <circle cx="199" cy="100" r="4" fill="#707ccc"/>
    <circle cx="334" cy="387" r="6" fill="#707ccc"/>
    <path d="M124 538Q124 360 200 317L159 167L255 227H325L402 174L377 316Q446 372 401 541Z" fill="#f7ebcc"/>
    <circle cx="244" cy="286" r="16" fill="#15152c"/>
    <circle cx="335" cy="286" r="16" fill="#15152c"/>
    <path d="M270 313H308L289 330Z" fill="#e6836b"/>
    <path d="M404 460Q558 392 478 296Q602 388 450 513Z" fill="#f7ebcc"/></svg>`);
</script>

<main class={{ open }}>
 <header>Index　／　07 <span>Moving editions</span></header>
 <section>
   <figure><img src={print} alt="A white cat observes the dark side of the moon." width="600" height="600"/></figure>
   <div><h1>Luna</h1><p>A white cat observes the dark side of the moon.</p></div>
 </section>
 <footer><small>●　●　●　●</small><button aria-expanded={open} onclick={()=>open=!open}>{open?'Close print　−':'Open print　↗'}</button></footer>
</main>
<style>
 @property --gate{syntax:"<percentage>";inherits:false;initial-value:0%}
 main{box-sizing:border-box;display:grid;min-height:100dvh;grid-template-rows:auto 1fr auto;background:oklch(from #f7ebcc l c h);color:#15152c;overflow:clip;position:relative;isolation:isolate;padding:3dvh 5vw;font:600 16px/1.35 system-ui}
 header,footer{display:flex;align-items:center;justify-content:space-between;gap:1em}
 header,small{font:12px monospace;letter-spacing:.06em;text-transform:uppercase}
 header{border-bottom:1px solid;padding-bottom:1em}
 section{display:grid;align-content:center;justify-items:center;gap:2em;padding:5dvh 0}
 figure{position:relative;width:min(87vw,50dvh);margin:0;aspect-ratio:1;background:#707ccc;clip-path:circle(45%);transition:clip-path .75s cubic-bezier(.7,0,.2,1)}
 figure:after{content:'';position:absolute;inset:0;background:repeating-linear-gradient(78deg,transparent 0 3px,#0e081238 3px 4px);mix-blend-mode:multiply}
 img{display:block;width:100%;height:100%;mask-image:radial-gradient(circle,black calc(50% + var(--gate)),transparent calc(50.6% + var(--gate)));--gate:9%;transition:--gate .7s}
 h1{margin:0;font:730 clamp(2.45rem,17vw,7rem)/.91 'Archivo Variable',serif;letter-spacing:-.055em}
 p{font-size:clamp(1rem,1.6vw,1.6rem);max-width:29ch;text-wrap:balance;margin:1em 0 0}
 button{min-height:50px;padding:0 1.32em;background:#15152c;color:#f7ebcc;border:none;cursor:pointer;border-radius:0px;font:inherit}
 .open figure{clip-path:circle(73%)}
 .open img{--gate:26%}
 .open div{transform:translateY(-.5em)}
 @media(prefers-reduced-motion:no-preference){
   img{animation:drift 5s ease-in-out infinite alternate}
   div{transition:transform .75s}
   @keyframes drift{from{transform:scale(1.03) rotate(-2deg)}to{transform:scale(1.16) rotate(4deg)}}
 }
 @media(prefers-reduced-motion:reduce){figure,img{transition:none}}
 @media(hover:hover) and (pointer:fine){button:hover{box-shadow:0 0 0 4px #707ccc}}
 @media(min-width:840px) and (orientation:landscape){
   section{grid-template-columns:1fr 1fr;align-items:center;justify-items:start;gap:3vw}
   figure{width:min(43vw,72dvh)}
   h1{font-size:min(12vw,17dvh)}
   section{display:grid;grid-template-columns:1fr}figure,div{grid-area:1/1}figure{justify-self:end}div{z-index:1;max-width:43vw}
 }
</style>

<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a glowing grotto">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#3e8896"/><stop offset=".72" stop-color="#b9e5b9"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#3e8896"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><g class="sail"><circle cx="182" cy="163" r="160" fill="#ffd152"/>{#each Array(67) as _, i (i)}<circle cx={i*153%1200-300} cy={(i*i*91)%332} r={i%4*.75} fill="#ffd152"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 392L-388 379L-296 522L-205 455L-113 443L-21 486L71 432L162 422L254 387L346 398L438 340L529 338L621 270L713 319L805 310L896 283L988 215L1080 298L1080 990" fill="#1a5267"/><path d="M-500 402H1160V980H-500" fill="#1a5267"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#ffd152" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><path d="M-500 -50H1137V650H-500ZM115 375Q250 537 535 379Q434 129 359 137Q202 117 115 375" fill="#102631"/><g class="tick"><circle cx="261" cy="319" r="28" fill="#ffd152"/>
    <circle cx="304" cy="292" r="10" fill="#ffd152"/>
    <circle cx="291" cy="234" r="6" fill="#ffd152"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 586L-360 550L-240 596L-120 576L0 550L120 546L240 526L360 534L480 509L600 536L720 491L840 476L960 477L1080 521L1080 990" fill="#102631"/></g>
 </svg>
 </figure>
 <footer>
 <span>Paper journeys　　 28</span>
 <h1>Trove</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </footer>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ffd152 l c h);background:#102631;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#102631}
 svg{display:block;width:100%;height:100%}
 footer{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#102631;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Rethink Sans Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ffd152;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 figure{inset:4vw 4vw 24dvh;border-radius:45vw 45vw 0 0}
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}footer{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} figure{inset:4vw 45% 4vw 6vw;border-radius:50% 50% 0 0}footer{align-self:center;justify-self:end}h1{font-size:8vw}label{flex-direction:column}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.2600000000000002s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

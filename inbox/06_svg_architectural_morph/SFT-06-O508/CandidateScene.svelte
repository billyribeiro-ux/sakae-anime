<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a gateway to a flooded garden">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#928589"/><stop offset=".72" stop-color="#f3b280"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#928589"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="197" cy="227" r="110" fill="#f94f27"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#f3b280" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 382L-388 446L-296 509L-205 497L-113 373L-21 362L71 406L162 357L254 414L346 289L438 398L529 371L621 284L713 372L805 287L896 361L988 316L1080 334L1080 990" fill="#725066"/><path d="M-500 402H1160V980H-500" fill="#725066"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#f94f27" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}><path d="M186 449L211 201H245L232 449" fill="#f94f27"/>
    <path d="M414 449L389 201H355L368 449" fill="#f94f27"/>
    <path d="M144 255H456V275H144" fill="#f94f27"/>
    <path d="M141 182Q292 213 459 182L444 213Q292 239 156 213" fill="#f94f27"/>
    <path d="M118 168Q300 195 482 168L459 187Q300 212 141 187" fill="#251c30"/><g class="tick"><circle cx="300" cy="250" r="23" fill="#f94f27"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 539L-360 573L-240 560L-120 552L0 586L120 569L240 549L360 540L480 516L600 523L720 543L840 542L960 471L1080 524L1080 990" fill="#251c30"/></g>
 </svg>
 </section>
 <footer>
 <span>Paper journeys　　 08</span>
 <h1>Mizu</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </footer>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #f94f27 l c h);background:#251c30;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#251c30}
 svg{display:block;width:100%;height:100%}
 footer{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#251c30;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Rethink Sans Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#f94f27;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 footer{text-align:center}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}footer{background:none}h1{font-size:min(11vw,18dvh)} section{inset:0 0 0 36%}footer{align-self:center;width:36%;box-sizing:border-box;padding:4vw}label{flex-direction:column;align-items:start}h1{font-size:8vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.2600000000000002s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

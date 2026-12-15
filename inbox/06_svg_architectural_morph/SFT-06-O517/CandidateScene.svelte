<script lang="ts">
  import '@fontsource-variable/unbounded';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="coastal parasols">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#74baec"/><stop offset=".72" stop-color="#fde6ce"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#74baec"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="263" cy="191" r="152" fill="#f54c3a"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#fde6ce" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 512L-382 413L-285 378L-188 415L-90 470L8 440L105 403L202 357L300 460L398 290L495 311L592 379L690 314L788 256L885 221L982 305L1080 199L1080 990" fill="#329aab"/><path d="M-500 402H1160V980H-500" fill="#329aab"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#f54c3a" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}>{#each Array(3) as _, i (i)}<g transform={"translate("+(88+i*198)+" "+(460+i*-36)+")"}><path d="M-4 0v-107h9V0" fill="#233651"/>
    <path d="M-91 -95Q0 -200 91 -95" fill="#f54c3a"/>
    <path d="M-34 -95Q0 -202 34 -95" fill="#fde6ce"/></g>{/each}<g class="tick">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#233651" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 537L-350 604L-220 570L-90 599L40 538L170 573L300 572L430 535L560 522L690 473L820 475L950 482L1080 510L1080 990" fill="#233651"/>{#each Array(55) as _, i (i)}<g transform={"translate("+((i*171)%1180-290)+" "+(500+i*5%115)+")"}><path d="M0 0l6 63" stroke="#329aab" stroke-width="3"/><circle r={i%6+4} fill="#f54c3a"/></g>{/each}</g>
 </svg>
 </section>
 <header>
 <span>Paper journeys　　 17</span>
 <h1>Mare</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #f54c3a l c h);background:#233651;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#233651}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#233651;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Unbounded Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#f54c3a;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 header{text-align:right}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}header{background:none}h1{font-size:min(11vw,18dvh)} header{grid-template-columns:1fr auto;align-items:end;background:linear-gradient(transparent,#233651 46%);padding-top:9dvh}h1{font-size:8vw}span{grid-row:2}label{grid-row:1;grid-column:2;padding:.2em 1em;background:#233651}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.7300000000000004s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

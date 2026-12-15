<script lang="ts">
  import '@fontsource-variable/fraunces';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="an orange grove by the sea">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#e8c46c"/><stop offset=".72" stop-color="#ffe8cd"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#e8c46c"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="320" cy="211" r="131" fill="#fa672b"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#ffe8cd" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 395L-393 431L-307 426L-220 491L-133 483L-47 441L40 355L127 354L213 363L300 339L387 383L473 280L560 316L647 247L733 343L820 278L907 270L993 320L1080 289L1080 990" fill="#367970"/><path d="M-500 402H1160V980H-500" fill="#367970"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#fa672b" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}>{#each Array(5) as _, i (i)}<g transform={"translate("+(58+i*119)+" "+(439+i*-5)+")"}><path d="M-6 2V-97h13V0" fill="#183328"/>
    <circle cx="0" cy="-95" r="69" fill="#183328"/>
    <circle cx="-23" cy="-125" r="13" fill="#fa672b"/>
    <circle cx="19" cy="-85" r="18" fill="#fa672b"/>
    <circle cx="-35" cy="-78" r="14" fill="#fa672b"/></g>{/each}<g class="tick">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#183328" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 601L-369 618L-257 614L-146 616L-34 541L77 602L189 586L300 515L411 527L523 497L634 471L746 536L857 491L969 502L1080 502L1080 990" fill="#183328"/>{#each Array(55) as _, i (i)}<g transform={"translate("+((i*171)%1180-290)+" "+(500+i*5%115)+")"}><path d="M0 0l6 63" stroke="#367970" stroke-width="3"/><circle r={i%6+4} fill="#fa672b"/></g>{/each}</g>
 </svg>
 </figure>
 <article>
 <span>Paper journeys　　 19</span>
 <h1>Pomelo</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </article>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fa672b l c h);background:#183328;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#183328}
 svg{display:block;width:100%;height:100%}
 article{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#183328;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Fraunces Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fa672b;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}article{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} article{grid-template-columns:1fr auto;align-items:end}span{grid-column:1/-1}label{padding:.5em 1.4em;background:#183328}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.79s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

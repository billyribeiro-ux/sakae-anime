<script lang="ts">
  import '@fontsource-variable/rethink-sans';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="an alpine cable car">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#554e79"/><stop offset=".72" stop-color="#e5937a"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#554e79"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="277" cy="160" r="141" fill="#fff4d7"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#e5937a" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 588L-388 478L-296 373L-205 401L-113 574L-21 417L71 499L162 294L254 432L346 386L438 199L529 407L621 360L713 257L805 222L896 251L988 343L1080 384L1080 990" fill="#775985"/><path d="M-480 990L-480 511L-360 488L-240 471L-120 522L0 483L120 513L240 436L360 468L480 401L600 388L720 416L840 449L960 374L1080 416L1080 990" fill="#242036"/></g>
 <g transform={'translate('+distance+' 0)'}><path fill="none" d="M-300 141L931 257" stroke="#242036" stroke-width="6"/>
    <path fill="none" d="M-300 144L931 260" stroke="#242036" stroke-width="3"/><g class="sail"><path d="M291 212V321H303V213" fill="#242036"/>
    <path d="M221 425V313Q303 268 383 313V425" fill="#242036"/>
    <path d="M235 323H366V377H235" fill="#fff4d7"/>
    <path d="M292 308H306V413" fill="#242036"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 575L-360 553L-240 548L-120 564L0 542L120 593L240 586L360 506L480 514L600 510L720 476L840 537L960 547L1080 549L1080 990" fill="#242036"/>{#each Array(5) as _, i (i)}<g transform={"translate("+(-187+i*68)+" "+(565+i*-13)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#242036"/>
    <path d="M-4 2V20H4V0" fill="#242036"/></g>{/each}{#each Array(5) as _, i (i)}<g transform={"translate("+(513+i*68)+" "+(552+i*9)+")"}><path d="M0 0L-55 0L-24 -37L-44 -37L-20 -74L-30 -74L0 -144L31 -74L20 -74L44 -37L24 -37L55 0" fill="#242036"/>
    <path d="M-4 2V20H4V0" fill="#242036"/></g>{/each}</g>
 </svg>
 </div>
 <section>
 <span>Paper journeys　　 18</span>
 <h1>Cedar</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </section>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fff4d7 l c h);background:#242036;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#242036}
 svg{display:block;width:100%;height:100%}
 section{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#242036;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Rethink Sans Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fff4d7;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){div{inset:0}section{background:none}h1{font-size:min(11vw,18dvh)} div{inset:0 28% 0 0}section{justify-self:end;text-align:end;align-self:center;padding:3vw;max-width:22vw;justify-items:end}h1{writing-mode:vertical-rl;font-size:12dvh}label{flex-direction:column}input{width:17vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.2600000000000002s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

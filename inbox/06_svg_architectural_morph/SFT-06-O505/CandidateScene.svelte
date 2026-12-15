<script lang="ts">
  import '@fontsource-variable/archivo';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a hillside pagoda">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#192546"/><stop offset=".72" stop-color="#b0576d"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#192546"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="202" cy="241" r="63" fill="#ffb868"/>{#each Array(67) as _, i (i)}<circle cx={i*153%1200-300} cy={(i*i*91)%332} r={i%4*.75} fill="#ffb868"/>{/each}</g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 498L-369 513L-257 588L-146 420L-34 508L77 452L189 326L300 403L411 357L523 394L634 174L746 158L857 165L969 355L1080 254L1080 990" fill="#403954"/><path d="M-480 990L-480 523L-369 456L-257 454L-146 466L-34 513L77 470L189 487L300 450L411 406L523 433L634 435L746 414L857 386L969 430L1080 435L1080 990" fill="#151f32"/></g>
 <g transform={'translate('+distance+' 0)'}>{#each Array(3) as _, i (i)}<g transform={"translate("+(300+i*0)+" "+(241+i*71)+")"}><path d="M-87 0Q-58 11 0 -49Q59 11 87 0L66 14H-65" fill="#151f32"/>
    <path d="M-38 12h76v51h-76" fill="#151f32"/>
    <path d="M-25 20H25V34H-25" fill="#ffb868"/></g>{/each}<path d="M298 147L306 218H294" fill="#151f32"/><g class="sail">{#each Array(7) as _, i (i)}<path transform={"translate("+(240+26*i)+" "+(188+Math.sin(i)*28)+")"} d="M-14 -6Q-1 -5 0 4Q3 -3 13 -6" stroke="#151f32" stroke-width="3" fill="none"/>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 545L-376 599L-272 612L-168 621L-64 551L40 584L144 547L248 550L352 560L456 540L560 510L664 486L768 476L872 539L976 511L1080 480L1080 990" fill="#151f32"/></g>
 </svg>
 </section>
 <header>
 <span>Paper journeys　　 05</span>
 <h1>Onsen</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </header>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ffb868 l c h);background:#151f32;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#151f32}
 svg{display:block;width:100%;height:100%}
 header{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#151f32;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Archivo Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ffb868;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 header{text-align:right}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}header{background:none}h1{font-size:min(11vw,18dvh)} header{grid-template-columns:1fr auto;align-items:end;background:linear-gradient(transparent,#151f32 46%);padding-top:9dvh}h1{font-size:8vw}span{grid-row:2}label{grid-row:1;grid-column:2;padding:.2em 1em;background:#151f32}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 4.32s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

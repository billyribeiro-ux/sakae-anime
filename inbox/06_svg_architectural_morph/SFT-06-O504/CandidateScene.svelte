<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
 let distance=$state(0);
</script>
<main>
 <figure>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a hot air balloon crossing dunes">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#659ca7"/><stop offset=".72" stop-color="#fce3a8"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#659ca7"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="302" cy="245" r="120" fill="#fff3ce"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#fce3a8" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 415L-360 385L-240 445L-120 446L0 347L120 332L240 405L360 251L480 246L600 264L720 205L840 249L960 366L1080 359L1080 990" fill="#ab5343"/><path d="M-480 990L-480 447L-360 529L-240 459L-120 465L0 474L120 447L240 441L360 455L480 396L600 454L720 421L840 385L960 376L1080 380L1080 990" fill="#282131"/></g>
 <g transform={'translate('+distance+' 0)'}><g class="tick"><ellipse cx="290" cy="227" rx="94" ry="104" fill="#282131"/>
    <ellipse cx="290" cy="227" rx="62" ry="106" fill="#fff3ce"/>
    <ellipse cx="290" cy="227" rx="22" ry="106" fill="#fce3a8"/>
    <path d="M267 355h45v29h-45" fill="#282131"/>
    <path fill="none" d="M230 304L272 364H312L350 305" stroke="#282131" stroke-width="3"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 558L-369 583L-257 575L-146 586L-34 575L77 538L189 566L300 513L411 491L523 520L634 509L746 513L857 530L969 533L1080 552L1080 990" fill="#282131"/></g>
 </svg>
 </figure>
 <footer>
 <span>Paper journeys　　 04</span>
 <h1>Haven</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </footer>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fff3ce l c h);background:#282131;font:500 14px system-ui}
 figure{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#282131}
 svg{display:block;width:100%;height:100%}
 footer{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#282131;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Bricolage Grotesque Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fff3ce;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 figure{inset:4vw 4vw 24dvh;border-radius:45vw 45vw 0 0}
 @media(min-width:800px) and (orientation:landscape){figure{inset:0}footer{background:none}h1{font-size:min(11vw,18dvh)} figure{inset:4vw 45% 4vw 6vw;border-radius:50% 50% 0 0}footer{align-self:center;justify-self:end}h1{font-size:8vw}label{flex-direction:column}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 3.79s alternate infinite ease-in-out}
 .tick{animation:bob 2.4s alternate infinite ease-in-out}
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

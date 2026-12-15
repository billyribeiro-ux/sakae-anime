<script lang="ts">
  import '@fontsource-variable/archivo';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a gondola and domes">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#b4a283"/><stop offset=".72" stop-color="#f59e5a"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#b4a283"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="168" cy="260" r="141" fill="#fff6d3"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#f59e5a" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 485L-369 441L-257 506L-146 471L-34 409L77 354L189 399L300 435L411 267L523 311L634 370L746 259L857 338L969 251L1080 217L1080 990" fill="#92535d"/><path d="M-500 402H1160V980H-500" fill="#92535d"/>{#each Array(29) as _, i (i)}<path class="wake" d={"M"+(-200+(i*177)%960)+" "+(429+i*6)+"h"+(i*2+14)} stroke="#fff6d3" stroke-width="3" opacity=".75"/>{/each}</g>
 <g transform={'translate('+distance+' 0)'}>{#each Array(3) as _, i (i)}<g transform={"translate("+(196+i*67)+" "+(393+i*-23)+")"}><path d="M0 0V-80Q30 -151 62 -80V0" fill="#342638"/>
    <path d="M26 -63h10v30H26" fill="#fff6d3"/></g>{/each}<path d="M323 375V306Q347 181 377 181Q434 250 422 306V375" fill="#342638"/><g class="sail"><path d="M111 414Q280 449 482 395L413 444H167" fill="#342638"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 609L-376 567L-272 549L-168 616L-64 608L40 546L144 568L248 510L352 515L456 533L560 506L664 490L768 475L872 541L976 491L1080 543L1080 990" fill="#342638"/></g>
 </svg>
 </div>
 <article>
 <span>Paper journeys　　 15</span>
 <h1>Canal</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </article>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fff6d3 l c h);background:#342638;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#342638}
 svg{display:block;width:100%;height:100%}
 article{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#342638;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Archivo Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fff6d3;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 div{inset:3vw 3vw 20dvh}article{gap:.5em}
 @media(min-width:800px) and (orientation:landscape){div{inset:0}article{background:none}h1{font-size:min(11vw,18dvh)} article{align-self:start;justify-self:end;text-align:right;background:#342638;padding:2.4vw}h1{font-size:6.4vw}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 4.32s alternate infinite ease-in-out}
 
 
 .wake{animation:glide 2.1s alternate-reverse infinite}
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

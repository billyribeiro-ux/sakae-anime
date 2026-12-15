<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a train on a Roman viaduct">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#c1ceb6"/><stop offset=".72" stop-color="#f6bc73"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#c1ceb6"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="300" cy="152" r="150" fill="#ffe5cf"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#f6bc73" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 479L-324 490L-168 582L-12 435L144 406L300 262L456 242L612 210L768 354L924 256L1080 385L1080 990" fill="#905246"/><path d="M-480 990L-480 466L-360 494L-240 507L-120 528L0 440L120 432L240 483L360 450L480 443L600 377L720 399L840 375L960 389L1080 397L1080 990" fill="#15211f"/></g>
 <g transform={'translate('+distance+' 0)'}>{#each Array(11) as _, i (i)}<g transform={"translate("+(0+i*118)+" "+(0+i*0)+")"}><path d="M-290 362H-170V545H-192V435A42 44 0 0 0 -276 435V545H-290" fill="#15211f"/></g>{/each}<g class="sail">{#each Array(6) as _, i (i)}<g transform={"translate("+(72+i*66)+" "+(329+i*0)+")"}><path d="M0 0h60v34H0" fill="#15211f"/>
    <path d="M8 7h44v11H8" fill="#ffe5cf"/></g>{/each}</g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 597L-338 572L-196 623L-55 572L87 587L229 572L371 547L513 494L655 472L796 542L938 512L1080 483L1080 990" fill="#15211f"/><path d="M-500 493Q295 600 1100 472V899H-500" fill="#905246"/></g>
 </svg>
 </section>
 <article>
 <span>Paper journeys　　 11</span>
 <h1>Arco</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </article>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #ffe5cf l c h);background:#15211f;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#15211f}
 svg{display:block;width:100%;height:100%}
 article{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#15211f;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:400 clamp(3rem,16vw,10rem)/1 'Instrument Serif',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#ffe5cf;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 article{text-align:right}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}article{background:none}h1{font-size:min(11vw,18dvh)} article{grid-template-columns:1fr auto;align-items:end;background:linear-gradient(transparent,#15211f 46%);padding-top:9dvh}h1{font-size:8vw}span{grid-row:2}label{grid-row:1;grid-column:2;padding:.2em 1em;background:#15211f}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.2s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

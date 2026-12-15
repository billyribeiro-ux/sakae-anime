<script lang="ts">
  import '@fontsource-variable/newsreader';
 let distance=$state(0);
</script>
<main>
 <section>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a skier below the ridge">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#4f94e5"/><stop offset=".72" stop-color="#f0e8c9"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#4f94e5"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><circle cx="201" cy="168" r="156" fill="#fffff4"/><g class="sail">{#each Array(9) as _, i (i)}<ellipse cx={i*337%1100-300} cy={104+(i*i*87)%197} rx={43+i*8} ry={3+i%5} fill="#f0e8c9" opacity=".57"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 458L-376 483L-272 474L-168 434L-64 508L40 450L144 446L248 370L352 329L456 265L560 282L664 296L768 223L872 254L976 332L1080 278L1080 990" fill="#8daed1"/></g>
 <g transform={'translate('+distance+' 0)'}><path d="M-310 139L929 526L930 671H-318" fill="#fffff4"/><g class="sail"><circle cx="310" cy="277" r="15" fill="#172551"/>
    <path fill="none" d="M293 294L265 329L312 340L290 375" stroke="#172551" stroke-width="9"/>
    <path fill="none" d="M304 289L339 337" stroke="#172551" stroke-width="9"/>
    <path fill="none" d="M217 355L355 400" stroke="#172551" stroke-width="8"/>
    <path fill="none" d="M286 313L214 367" stroke="#172551" stroke-width="3"/></g></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 551L-338 555L-196 605L-55 576L87 556L229 560L371 569L513 480L655 518L796 530L938 484L1080 491L1080 990" fill="#172551"/></g>
 </svg>
 </section>
 <aside>
 <span>Paper journeys　　 26</span>
 <h1>Sierra</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </aside>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fffff4 l c h);background:#172551;font:500 14px system-ui}
 section{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#172551}
 svg{display:block;width:100%;height:100%}
 aside{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#172551;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:570 clamp(3rem,16vw,10rem)/1 'Newsreader Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fffff4;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 aside{text-align:center}
 @media(min-width:800px) and (orientation:landscape){section{inset:0}aside{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} section{inset:0 0 0 36%}aside{align-self:center;width:36%;box-sizing:border-box;padding:4vw}label{flex-direction:column;align-items:start}h1{font-size:8vw} aside{background:none}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 2.2s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

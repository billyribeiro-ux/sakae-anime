<script lang="ts">
  import '@fontsource-variable/syne';
 let distance=$state(0);
</script>
<main>
 <div>
 <svg viewBox="0 0 600 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label="a comet above a crater">
 <defs><linearGradient id="sky" x1="0" y1="0" x2="0.1" y2="1"><stop stop-color="#211a3f"/><stop offset=".72" stop-color="#7749af"/></linearGradient></defs>
 <rect x="-1200" y="-500" width="3000" height="1600" fill="#211a3f"/><rect x="-1200" width="3000" height="600" fill="url(#sky)"/>
 <g transform={'translate('+distance*.19+' 0)'}><g class="sail"><circle cx="328" cy="269" r="137" fill="#fcce85"/>{#each Array(67) as _, i (i)}<circle cx={i*153%1200-300} cy={(i*i*91)%332} r={i%4*.75} fill="#fcce85"/>{/each}</g></g>
 <g transform={'translate('+distance*.45+' 0)'}><path d="M-480 990L-480 550L-398 361L-316 434L-234 407L-152 572L-69 543L13 384L95 377L177 306L259 307L341 360L423 215L505 328L587 204L669 268L752 135L834 334L916 306L998 272L1080 247L1080 990" fill="#3b2859"/><path d="M-480 990L-480 501L-338 467L-196 495L-55 526L87 453L229 420L371 443L513 461L655 375L796 416L938 450L1080 450L1080 990" fill="#100b23"/></g>
 <g transform={'translate('+distance+' 0)'}><g class="sail"><path d="M249 241L529 21L269 256" fill="#fcce85"/>
    <circle cx="249" cy="253" r="17" fill="#fcce85"/></g><ellipse cx="318" cy="429" rx="181" ry="46" fill="#100b23"/>
    <ellipse cx="303" cy="421" rx="116" ry="17" fill="#3b2859"/></g>
 <g transform={'translate('+distance*1.7+' 0)'}><path d="M-480 990L-480 560L-376 560L-272 584L-168 597L-64 594L40 541L144 521L248 538L352 573L456 502L560 494L664 498L768 528L872 508L976 504L1080 546L1080 990" fill="#100b23"/></g>
 </svg>
 </div>
 <aside>
 <span>Paper journeys　　 30</span>
 <h1>Hoshi</h1>
 <label>Pan the scene<input aria-label="Pan the scene" type="range" min="-58" max="58" bind:value={distance}/></label>
 </aside>
</main>
<style>
 main{position:relative;isolation:isolate;display:grid;box-sizing:border-box;min-height:100dvh;overflow:clip;color:oklch(from #fcce85 l c h);background:#100b23;font:500 14px system-ui}
 div{margin:0;position:absolute;inset:0 0 19dvh;overflow:hidden;background:#100b23}
 svg{display:block;width:100%;height:100%}
 aside{display:grid;gap:1.2em;position:relative;align-self:end;padding:4dvh 6vw;background:#100b23;color:#fff8e7}
 span{font:500 11px monospace;text-transform:uppercase;letter-spacing:.1em}
 h1{font:730 clamp(3rem,16vw,10rem)/1 'Syne Variable',serif;margin:0;letter-spacing:-.052em}
 label{display:flex;align-items:center;justify-content:space-between;gap:1em;cursor:pointer}
 input{min-height:44px;width:min(45vw,200px);accent-color:#fcce85;margin:0;cursor:ew-resize}
 @media(hover: hover) and (pointer: fine){input:hover{filter:brightness(1.2)}}
 
 @media(min-width:800px) and (orientation:landscape){div{inset:0}aside{background:linear-gradient(transparent,#000c 60%)}h1{font-size:min(11vw,18dvh)} div{inset:0 28% 0 0}aside{justify-self:end;text-align:end;align-self:center;padding:3vw;max-width:22vw;justify-items:end}h1{writing-mode:vertical-rl;font-size:12dvh}label{flex-direction:column}input{width:17vw} aside{background:none}}
 @media(prefers-reduced-motion:no-preference){
 .sail{animation:glide 4.32s alternate infinite ease-in-out}
 
 
 
 @keyframes glide{from{transform:translateX(-43px)}to{transform:translateX(45px)}}
 @keyframes bob{from{transform:translateY(6px)}to{transform:translateY(-9px)}}
 @keyframes turn{to{transform:rotate(360deg)}}}
</style>

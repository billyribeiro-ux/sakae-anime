<script lang="ts">
  import '@fontsource-variable/archivo';
  let chart = $state(false);

  function survey(svg:SVGSVGElement) {
    const rail=svg.querySelector('path[data-rail]') as SVGPathElement;
    const length=rail.getTotalLength();
    svg.querySelectorAll('[data-stop]').forEach((mark,index)=>{
      const point=rail.getPointAtLength(index*length/6);
      mark.setAttribute('transform','translate('+point.x+' '+point.y+')');
    });
  }
</script>

<main class={{chart}}>
  <header><small>Atlas route 17</small><h1>Freight</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Box yard to Dock 3" role="img" {@attach survey}>
      {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*148)+' '+(j*0)+')'}><rect x="-361" y="-198" width="129" height="437" rx="5" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}
      <path data-rail="" d="M-231 134L-93 10H57L241 -119" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-231 134L-93 10H57L241 -119" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:7},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===6?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><rect x="-63" y="-36" width="126" height="72" rx="4" fill="var(--ink)" stroke="var(--paper)" stroke-width="5" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*21)+' '+(j*0)+')'}><rect x="-48" y="-22" width="11" height="43" rx="2" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
    </svg>
  </section>
  <aside>Box yard<br/>→ Dock 3</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(85.4% 0.080 15.0); --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"panel panel" "title title" "control chart";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:var(--shade);border:5px solid}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-231 134L-93 10H57L241 -119");offset-distance:44%;offset-rotate:auto;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"panel title" "panel chart" "panel control";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}aside{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 4.3s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

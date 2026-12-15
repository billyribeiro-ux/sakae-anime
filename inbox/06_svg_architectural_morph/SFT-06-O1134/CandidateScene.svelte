<script lang="ts">
  import '@fontsource-variable/unbounded';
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
  <header><small>Atlas route 09</small><h1>Slalom</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Wind wall to Finish" role="img" {@attach survey}>
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*101)+' '+(j*0)+')'}><rect x="-288" y="-251" width="36" height="510" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <path data-rail="" d="M-134 -168L161 -98L-123 -3L126 91L-138 191" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-134 -168L161 -98L-123 -3L126 91L-138 191" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:7},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===6?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><circle cx="0" cy="0" r="49" fill="var(--spot)" stroke="var(--ink)" stroke-width="6"/><circle cx="0" cy="0" r="21" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
    </svg>
  </section>
  <aside>Wind wall<br/>→ Finish</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(74.9% 0.152 233.0); --paper: oklch(67.3% 0.217 34.5); --ink: oklch(18.5% 0.020 293.5); --spot: oklch(96.6% 0.032 87.3); --shade: oklch(30.1% 0.104 313.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"chart control" "panel panel" "title title";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:var(--light);border-radius:2rem}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-134 -168L161 -98L-123 -3L126 91L-138 191");offset-distance:44%;offset-rotate:auto;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"chart panel" "title panel" "control panel";grid-template-columns:32fr 68fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}aside{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 5.1s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

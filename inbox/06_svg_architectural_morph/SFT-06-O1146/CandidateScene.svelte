<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let chart = $state(false);

  function survey(svg:SVGSVGElement) {
    const rail=svg.querySelector('path[data-rail]') as SVGPathElement;
    const length=rail.getTotalLength();
    svg.querySelectorAll('[data-stop]').forEach((mark,index)=>{
      const point=rail.getPointAtLength(index*length/10);
      mark.setAttribute('transform','translate('+point.x+' '+point.y+')');
    });
  }
</script>

<main class={{chart}}>
  <header><small>Atlas route 21</small><h1>Stone Wheel</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Quarry to North wall" role="img" {@attach survey}>
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*117)+' '+(j*0)+')'}><path d="M-353 298V-184Q-303 -247 -250 -184V298" fill="none" stroke="var(--shade)" stroke-width="12" /></g>
        {/each}
      <path data-rail="" d="M-251 -125L-66 59L33 -42L228 133" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-251 -125L-66 59L33 -42L228 133" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:11},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===10?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><circle cx="0" cy="0" r="49" fill="var(--spot)" stroke="var(--ink)" stroke-width="6"/><circle cx="0" cy="0" r="21" fill="var(--paper)" stroke="none" stroke-width="0"/>{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><path d="M0 -48V-25" fill="none" stroke="var(--ink)" stroke-width="7" /></g>
        {/each}</g>
    </svg>
  </section>
  <aside>Quarry<br/>→ North wall</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(80.4% 0.144 74.8); --paper: oklch(89.6% 0.036 81.3); --ink: oklch(30.0% 0.020 66.9); --spot: oklch(53.3% 0.093 74.9); --shade: oklch(61.3% 0.036 71.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:linear-gradient(137deg,var(--shade),transparent 49%);border-bottom:9px solid}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-251 -125L-66 59L33 -42L228 133");offset-distance:44%;offset-rotate:auto;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"title panel" "chart panel" "control panel";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 5.46s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

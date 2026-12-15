<script lang="ts">
  import '@fontsource-variable/fraunces';
  let chart = $state(false);

  function survey(svg:SVGSVGElement) {
    const rail=svg.querySelector('path[data-rail]') as SVGPathElement;
    const length=rail.getTotalLength();
    svg.querySelectorAll('[data-stop]').forEach((mark,index)=>{
      const point=rail.getPointAtLength(index*length/8);
      mark.setAttribute('transform','translate('+point.x+' '+point.y+')');
    });
  }
</script>

<main class={{chart}}>
  <header><small>Atlas route 03</small><h1>Night Heron</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Estuary to Reed bed" role="img" {@attach survey}>
      <circle cx="73" cy="-2" r="171" fill="var(--light)" stroke="none" stroke-width="0"/><path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--spot)" stroke="none" stroke-width="0" />
      <path data-rail="" d="M-237 66Q-98 -263 54 -103T251 -5" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-237 66Q-98 -263 54 -103T251 -5" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:9},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===8?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><path d="M-69 -8Q-43 -37 21 -21Q65 -14 47 11Q7 64 -69 -8" fill="var(--spot)" stroke="var(--ink)" stroke-width="5" /><path d="M-32 21L-48 -67L9 5Z" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="34" cy="-4" r="6" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
    </svg>
  </section>
  <aside>Estuary<br/>→ Reed bed</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(80.0% 0.103 352.6); --paper: oklch(90.7% 0.015 33.1); --ink: oklch(28.3% 0.046 341.6); --spot: oklch(45.4% 0.150 8.1); --shade: oklch(69.1% 0.088 35.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"chart control" "panel panel" "title title";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:linear-gradient(to top,var(--shade) 11%,transparent 11%);}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-237 66Q-98 -263 54 -103T251 -5");offset-distance:44%;offset-rotate:0deg;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"title chart control" "panel panel panel";grid-template-columns:30fr 44fr 26fr;grid-template-rows:auto 1fr;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}aside{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 4.8s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

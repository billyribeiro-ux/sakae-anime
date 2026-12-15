<script lang="ts">
  import '@fontsource-variable/unbounded';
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
  <header><small>Atlas route 19</small><h1>Flip Side</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Label A to Label B" role="img" {@attach survey}>
      <circle cx="0" cy="0" r="223" fill="var(--ink)" stroke="none" stroke-width="0"/>{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--paper)" stroke-width="2" fill="none"/>
        {/each}<circle cx="0" cy="0" r="85" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <path data-rail="" d="M-177 0A177 177 0 1 0 177 0A177 177 0 1 0 -177 0" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-177 0A177 177 0 1 0 177 0A177 177 0 1 0 -177 0" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:9},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===8?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><path d="M0 -58 10 -26 37 -44 24 -14 57 -10 28 5 50 29 18 21 20 55 0 28 -20 55 -18 21 -50 29 -28 5 -57 -10 -24 -14 -37 -44 -10 -26Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="7" /></g>
    </svg>
  </section>
  <aside>Label A<br/>→ Label B</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(74.9% 0.152 233.0); --paper: oklch(20.0% 0.002 106.6); --ink: oklch(96.8% 0.034 103.4); --spot: oklch(64.4% 0.221 34.0); --shade: oklch(88.2% 0.201 120.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"title title" "panel panel" "chart control";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:repeating-linear-gradient(36deg,var(--spot) 0 36px,var(--shade) 36px 54px);}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-177 0A177 177 0 1 0 177 0A177 177 0 1 0 -177 0");offset-distance:44%;offset-rotate:auto;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"chart panel" "title panel" "control panel";grid-template-columns:32fr 68fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}aside{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 5.8s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

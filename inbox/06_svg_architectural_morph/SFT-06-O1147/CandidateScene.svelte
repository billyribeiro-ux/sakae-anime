<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let chart = $state(false);

  function survey(svg:SVGSVGElement) {
    const rail=svg.querySelector('path[data-rail]') as SVGPathElement;
    const length=rail.getTotalLength();
    svg.querySelectorAll('[data-stop]').forEach((mark,index)=>{
      const point=rail.getPointAtLength(index*length/11);
      mark.setAttribute('transform','translate('+point.x+' '+point.y+')');
    });
  }
</script>

<main class={{chart}}>
  <header><small>Atlas route 22</small><h1>Pine Trail</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Ridge to Gate" role="img" {@attach survey}>
      {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*106)+' '+(j*0)+')'}><path d="M-387 183L-327 -185L-275 183Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <path data-rail="" d="M-217 96L-65 -43L6 42L152 -114L210 -126" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-217 96L-65 -43L6 42L152 -114L210 -126" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:12},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===11?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><path d="M0 -43 16 -22 41 -13 26 8 25 35 0 27 -25 35 -26 8 -41 -13 -16 -22Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="6" /><circle cx="0" cy="0" r="14" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
    </svg>
  </section>
  <aside>Ridge<br/>→ Gate</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(82.9% 0.096 59.2); --paper: oklch(24.6% 0.018 214.9); --ink: oklch(88.8% 0.035 112.5); --spot: oklch(72.0% 0.175 30.9); --shade: oklch(63.9% 0.039 151.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"title title" "panel panel" "chart control";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:radial-gradient(ellipse,var(--light),transparent 65%);border-radius:40% 40% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-217 96L-65 -43L6 42L152 -114L210 -126");offset-distance:44%;offset-rotate:auto;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"panel title" "panel chart" "panel control";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}aside{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 5.23s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let chart = $state(false);

  function survey(svg:SVGSVGElement) {
    const rail=svg.querySelector('path[data-rail]') as SVGPathElement;
    const length=rail.getTotalLength();
    svg.querySelectorAll('[data-stop]').forEach((mark,index)=>{
      const point=rail.getPointAtLength(index*length/13);
      mark.setAttribute('transform','translate('+point.x+' '+point.y+')');
    });
  }
</script>

<main class={{chart}}>
  <header><small>Atlas route 16</small><h1>Moon Cab</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Stairwell to Stage door" role="img" {@attach survey}>
      <circle cx="0" cy="-32" r="177" fill="var(--shade)" stroke="none" stroke-width="0"/>{#each Array.from({length:51},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}
      <path data-rail="" d="M-227 -138V83Q-227 177 -113 174H75Q218 153 218 27V-136" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-227 -138V83Q-227 177 -113 174H75Q218 153 218 27V-136" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:14},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===13?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><rect x="-67" y="-14" width="143" height="54" rx="23" fill="var(--spot)" stroke="none" stroke-width="0" /><rect x="-39" y="-47" width="79" height="57" rx="18" fill="var(--spot)" stroke="none" stroke-width="0" /><circle cx="-39" cy="38" r="12" fill="var(--ink)" stroke="var(--paper)" stroke-width="3"/><circle cx="-39" cy="38" r="4" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="41" cy="38" r="12" fill="var(--ink)" stroke="var(--paper)" stroke-width="3"/><circle cx="41" cy="38" r="4" fill="var(--light)" stroke="none" stroke-width="0"/></g>
    </svg>
  </section>
  <aside>Stairwell<br/>→ Stage door</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(92.6% 0.101 91.7); --paper: oklch(21.8% 0.039 278.3); --ink: oklch(96.9% 0.037 88.5); --spot: oklch(65.9% 0.174 33.4); --shade: oklch(46.6% 0.102 352.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"title title" "panel panel" "chart control";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:linear-gradient(9deg,var(--shade) 25%,transparent 25%);}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-227 -138V83Q-227 177 -113 174H75Q218 153 218 27V-136");offset-distance:44%;offset-rotate:0deg;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"title panel" "chart panel" "control panel";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 5.6s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

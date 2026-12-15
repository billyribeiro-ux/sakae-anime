<script lang="ts">
  import '@fontsource-variable/fraunces';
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
  <header><small>Atlas route 13</small><h1>Bee Trail</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Flower to Clover bank" role="img" {@attach survey}>
      {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--shade)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}<circle cx="0" cy="0" r="89" fill="var(--light)" stroke="none" stroke-width="0"/>
      <path data-rail="" d="M-222 75C-184 -287 138 -177 97 36C65 221 -148 68 -4 -6L226 -104" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-222 75C-184 -287 138 -177 97 36C65 221 -148 68 -4 -6L226 -104" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:11},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===10?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*55)+' '+(j*0)+')'}><ellipse cx="-28" cy="-42" rx="29" ry="41" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
        {/each}<ellipse cx="0" cy="0" rx="54" ry="33" fill="var(--spot)" stroke="var(--paper)" stroke-width="6"/><path d="M-12 -29V29M14 -29V29" fill="none" stroke="var(--paper)" stroke-width="9" /></g>
    </svg>
  </section>
  <aside>Flower<br/>→ Clover bank</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(80.0% 0.103 352.6); --paper: oklch(27.0% 0.051 144.9); --ink: oklch(94.7% 0.104 105.3); --spot: oklch(83.5% 0.138 73.3); --shade: oklch(57.9% 0.090 149.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"title title" "panel panel" "chart control";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:radial-gradient(ellipse,var(--shade),transparent 72%);}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-222 75C-184 -287 138 -177 97 36C65 221 -148 68 -4 -6L226 -104");offset-distance:44%;offset-rotate:0deg;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"title chart control" "panel panel panel";grid-template-columns:30fr 44fr 26fr;grid-template-rows:auto 1fr;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}aside{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 6.6s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

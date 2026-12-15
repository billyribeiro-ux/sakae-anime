<script lang="ts">
  import '@fontsource-variable/newsreader';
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
  <header><small>Atlas route 08</small><h1>Lake Wind</h1></header>
  <section>
    <svg viewBox="-360 -270 720 540" aria-label="Steps to Vineyard" role="img" {@attach survey}>
      <path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 56)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}
      <path data-rail="" d="M-217 145Q48 116 122 -30Q259 -230 -189 -174" fill="none" stroke="var(--paper)" stroke-width="11"/>
      <path d="M-217 145Q48 116 122 -30Q259 -230 -189 -174" fill="none" stroke="var(--ink)" stroke-width="4" stroke-dasharray="10 7"/>
      {#each Array.from({length:14},(_,j)=>j) as step (step)}
        <g data-stop="">
          <circle r={step===0||step===13?11:5} fill="var(--ink)" stroke="var(--paper)" stroke-width="2"/>
          <text x="0" y="-22" text-anchor="middle">{step+1}</text>
        </g>
      {/each}
      <g class="car"><path d="M-63 11H58L40 41H-37Z" fill="var(--ink)" stroke="var(--paper)" stroke-width="3" /><path d="M-45 3L6 -68V3ZM17 -47L55 3H17Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="3" /></g>
    </svg>
  </section>
  <aside>Steps<br/>→ Vineyard</aside>
  <button aria-pressed={chart} onclick={()=>chart=!chart}>{chart?'Hide stops':'Map stops'}</button>
</main>

<style>
  main { --light:oklch(97.3% 0.061 100.4); --paper: oklch(85.0% 0.020 72.5); --ink: oklch(27.9% 0.027 359.7); --spot: oklch(42.3% 0.100 34.4); --shade: oklch(50.6% 0.041 68.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;box-sizing:border-box;overflow:clip;grid-template-areas:"panel panel" "title title" "control chart";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 4vw;height:100dvh}
  header {grid-area:title;align-self:center}
  h1 {font-size:clamp(2rem,9vw,5rem);line-height:1;letter-spacing:-.035em;margin:.12em 0 0}
  small {font:600 clamp(.78rem,1.3vw,1.5rem) system-ui;text-transform:uppercase;letter-spacing:.1em}
  aside {grid-area:chart;align-self:center;font:500 clamp(1.04rem,2.8vw,2.7rem)/1.15 system-ui}
  section {position:relative;min-height:0;grid-area:panel;overflow:hidden;background:linear-gradient(24deg,var(--shade),transparent 36%);border-radius:18rem 18rem 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  text {font:800 22px system-ui;fill:var(--ink);stroke:var(--paper);stroke-width:6;paint-order:stroke;opacity:0}
  .chart text {opacity:1}
  .chart .car {opacity:.4}
  .car {offset-path:path("M-217 145Q48 116 122 -30Q259 -230 -189 -174");offset-distance:44%;offset-rotate:0deg;offset-anchor:0px 0px}
  button {grid-area:control;align-self:center;min-height:8dvh;padding:.5em;font-size:clamp(1rem,1.6vw,1.8rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:940px) {
    main {grid-template-areas:"title chart control" "panel panel panel";grid-template-columns:30fr 44fr 26fr;grid-template-rows:auto 1fr;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(4.55vw,10dvh)}aside{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .car {animation:ride 7.1s ease-in-out alternate infinite}
    text {transition:opacity .42s}
    @keyframes ride {from{offset-distance:0%}to{offset-distance:100%}}
  }
  
</style>

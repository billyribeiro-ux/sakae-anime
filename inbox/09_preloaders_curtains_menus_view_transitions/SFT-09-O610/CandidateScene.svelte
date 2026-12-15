<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const stops = ['Lighthouse','Pool','Jetty'];
  const distance = [0,1871,4158];
  const coordinates = [[68, 382], [279, 254], [273, 526]];
  let active = $state(0);
</script>

<main>
  <header>
    <span>Walking atlas　/　10</span>
    <h1>Glow Beach</h1>
  </header>
  <div aria-hidden="true">
    <svg viewBox="0 0 600 600">
      <g class="land">
        <path d="M-200 810V145Q91 275 249 63T630 77V810Z" fill="var(--shade)"/>{#each Array.from({length:46},(_,index)=>index) as j (j)}
          <path d="M-74 0Q0 -10 83 0Q0 6 -74 0" fill="var(--ink)" transform={'translate('+(j*227%1390)+' '+(335+j*17%137)+') scale('+(1+.52*Math.cos(j*3))+')'}/>
        {/each}
      </g>
      <path d="M68 382Q126 46 279 254T525 227Q562 487 273 526" stroke="var(--paper)" stroke-width="23" fill="none"/>
      <path class="trail" d="M68 382Q126 46 279 254T525 227Q562 487 273 526" stroke="var(--ink)" stroke-width="9" stroke-dasharray="21 11" fill="none"/>
      {#each coordinates as point,j (j)}
        <circle cx={point[0]} cy={point[1]} r="19" fill="var(--ink)" stroke="var(--paper)" stroke-width="7"/>
      {/each}
      <g class="pin" style:transform={'translate('+coordinates[active][0]+'px,'+coordinates[active][1]+'px)'}>
        <circle r="42" stroke="var(--paper)" stroke-width="7" fill="var(--ink)"/>
        <text x="0" y="16" text-anchor="middle" fill="var(--paper)" font-size="46">{active+1}</text>
      </g>
    </svg>
  </div>
  <article aria-live="polite">
    {#key active}
      <h2>{stops[active]}</h2>
      <span>Station 0{active+1}　·　{distance[active]} m</span>
    {/key}
  </article>
  <nav aria-label="Stations">
    {#each stops as station,k (station)}
      <button aria-pressed={k===active} onclick={()=>active=k}>{station}</button>
    {/each}
  </nav>
</main>

<style>
  main { --paper: oklch(91.2% 0.050 300.6); --ink: oklch(23.6% 0.064 299.1); --spot: oklch(55.0% 0.209 326.9); --shade: oklch(52.6% 0.185 275.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; padding:5dvh 6vw; gap:3dvh; height:100dvh; box-sizing:border-box; grid-template-areas:"head" "route" "caption" "nav"; grid-template-rows:auto 1fr auto auto; overflow:clip }
  header { grid-area:head }
  h1,h2 { font-weight:inherit; margin:.18em 0; line-height:1 }
  h1 { font-size:clamp(1.8rem,6vw,5rem) }
  h2 { font-size:clamp(1.4rem,3.5vw,4rem) }
  span { font:500 clamp(.8rem,1.12vw,1.3rem)/1.15 system-ui; letter-spacing:.08em; text-transform:uppercase }
  div { grid-area:route; align-self:center; justify-self:center; aspect-ratio:1; height:100%; max-width:100%; max-height:84vw; min-height:0; position:relative; overflow:clip; background:color-mix(in oklch,var(--paper),var(--shade) 16%); border-radius:50% }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  article { grid-area:caption; align-self:center; text-align:left }
  nav { grid-area:nav;display:flex;gap:6px }
  button { padding:.25em; font-size:clamp(.82rem,1.21vw,1.6rem); overflow-wrap:anywhere }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
  nav { flex-direction:column } button{text-align:left;font-size:clamp(1.1rem,2vw,2.4rem); min-height:6dvh; border-width:0 0 1px; border-radius:0}
  @media (min-width:960px) {
    main { grid-template-areas:"head route" "caption route" "nav route"; grid-template-rows:auto 1fr auto; grid-template-columns:46fr 54fr; padding:6dvh 5vw; column-gap:6vw }
    div { height:min(45vw,84dvh) }
    h1 { font-size:5.4vw }
  }
  @media (prefers-reduced-motion:no-preference) {
    .land { transform-origin:center; animation:land 5s ease-in-out infinite alternate }
    .pin { transition:transform .72s cubic-bezier(.26,.8,.24,1.08) }
    .trail { animation:dash 1s linear infinite }
    h2 { animation:settle .6s ease-out }
    @keyframes dash { to {stroke-dashoffset:-64} }
    @keyframes land { to {rotate:6deg} }
    @keyframes settle { from { translate:0 .3em; opacity:.5 } }
  }
</style>

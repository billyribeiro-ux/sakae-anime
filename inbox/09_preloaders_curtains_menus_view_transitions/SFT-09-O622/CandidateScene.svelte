<script lang="ts">
  import '@fontsource-variable/archivo';
  const stops = ['Wharf','Terrace','Garden'];
  const distance = [0,707,1571];
  const coordinates = [[54, 337], [286, 425], [541, 78]];
  let active = $state(0);
</script>

<main>
  <header>
    <span>Walking atlas　/　22</span>
    <h1>River Mile</h1>
  </header>
  <div aria-hidden="true">
    <svg viewBox="0 0 600 600">
      <g class="land">
        {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <rect width="83" height={591-123*(j%4)} x={j*109-16} y="0" fill="var(--shade)"/>
        {/each}
      </g>
      <path d="M54 337H177V159H286V425H420V78H541" stroke="var(--paper)" stroke-width="23" fill="none"/>
      <path class="trail" d="M54 337H177V159H286V425H420V78H541" stroke="var(--ink)" stroke-width="9" stroke-dasharray="21 11" fill="none"/>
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
  main { --paper: oklch(94.0% 0.041 108.7); --ink: oklch(20.9% 0.008 95.4); --spot: oklch(50.5% 0.116 157.8); --shade: oklch(77.7% 0.147 51.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
  div { grid-area:route; align-self:center; justify-self:center; aspect-ratio:1; height:100%; max-width:100%; max-height:84vw; min-height:0; position:relative; overflow:clip; background:color-mix(in oklch,var(--paper),var(--shade) 16%); border:3px solid; border-radius:clamp(.5rem,3vw,4rem) }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  article { grid-area:caption; align-self:center; text-align:left }
  nav { grid-area:nav;display:flex;gap:6px }
  button { padding:.25em; font-size:clamp(.82rem,1.21vw,1.6rem); overflow-wrap:anywhere }
  button[aria-pressed=true] { background:var(--ink); color:var(--paper) }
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
    @keyframes land { to {translate:5% 0} }
    @keyframes settle { from { translate:0 .3em; opacity:.5 } }
  }
</style>

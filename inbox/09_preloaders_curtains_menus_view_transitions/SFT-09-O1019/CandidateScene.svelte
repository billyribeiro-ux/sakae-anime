<script lang="ts">
  import '@fontsource-variable/unbounded';
  const settings = ['Rip', 'Reverse', 'Wash'];
  const captions = ['A torn strip jumps a sprocket', 'The type returns in reverse', 'The edges lose contrast'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　19</small>
    <h1>Frame Tear</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain18"><feTurbulence type="fractalNoise" baseFrequency=".74" numOctaves="2" seed="21"/></filter>
        <pattern id="dust18" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain18)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*111)+')'}><text x="0" y="-129" text-anchor="middle" textLength="497" lengthAdjust="spacingAndGlyphs" font-size="144" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 0 -129)" >CUT</text></g>
        {/each}<path d="M-419 101L-117 -27L3 54L78 -43L409 19" fill="none" stroke="var(--spot)" stroke-width="54" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*463)+')'}><rect x="-440" y="-259" width="906" height="56" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:22},(_,index)=>index) as k (k)}
          <rect x={-462+k*43} y="-247" width="23" height="31" rx="4" fill="var(--paper)"/>
        {/each}</g>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust18)"/>
    </svg>
  </figure>
  <article aria-live="polite">{#key exposure}<p>{captions[exposure]}</p>{/key}</article>
  <nav aria-label="Print setting">
    {#each settings as label,k (label)}
      <button aria-pressed={exposure===k} onclick={()=>exposure=k}>{label}</button>
    {/each}
  </nav>
</main>

<style>
  main { --light:oklch(56.5% 0.175 29.1); --paper: oklch(88.9% 0.174 100.3); --ink: oklch(18.4% 0.038 291.9); --spot: oklch(64.7% 0.240 31.8); --shade: oklch(64.8% 0.128 81.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"plate plate" "title title" "caption caption" "knobs knobs";grid-template-rows:1fr auto auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(60deg,var(--shade) 43%,transparent 43%);}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:invert(1)}
  [data-exposure="2"] figure {filter:saturate(.38) contrast(.68)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"title plate" "caption plate" "knobs plate";grid-template-rows:auto 1fr auto;grid-template-columns:29fr 71fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    nav{flex-direction:column}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 3.18s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:skewX(-21deg) translateX(-45px)}}
  }
  
</style>

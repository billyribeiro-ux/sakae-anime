<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const settings = ['Fog', 'Clear', 'Flash'];
  const captions = ['Violet emulsion catches fire', 'The sky turns green', 'Narrow bands of amber'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　05</small>
    <h1>Light Leak</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain4"><feTurbulence type="fractalNoise" baseFrequency=".60" numOctaves="2" seed="7"/></filter>
        <pattern id="dust4" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain4)"/>
        </pattern>
      </defs>
      <g class="stock">
        <circle cx="-61" cy="-73" r="111" fill="var(--light)" stroke="none" stroke-width="0"/><path d="M-490 154L-329 -102L-211 61L-88 -64L-17 27L134 -143L237 -39L289 -88L449 113V393H-490Z" fill="var(--paper)" stroke="none" stroke-width="0" />{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*49)+' '+(j*0)+')'}><rect x="107" y="-332" width="32" height="710" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust4)"/>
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
  main { --light:oklch(85.3% 0.124 73.9); --paper: oklch(23.3% 0.093 306.4); --ink: oklch(93.9% 0.043 83.2); --spot: oklch(64.4% 0.218 356.2); --shade: oklch(48.7% 0.200 292.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title title" "plate plate" "caption caption" "knobs knobs";grid-template-rows:auto 1fr auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(125deg,var(--shade),var(--spot) 77%,var(--light));border-radius:12rem 0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:hue-rotate(111deg)}
  [data-exposure="2"] figure {filter:sepia(.84) contrast(1.35)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"plate title" "plate caption" "plate knobs";grid-template-rows:auto 1fr auto;grid-template-columns:61fr 39fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    nav{flex-direction:column}header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 3.46s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:translateX(-37px) skewX(-7deg)}}
  }
  
</style>

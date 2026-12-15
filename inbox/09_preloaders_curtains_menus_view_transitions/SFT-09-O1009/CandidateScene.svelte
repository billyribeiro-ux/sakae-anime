<script lang="ts">
  import '@fontsource-variable/unbounded';
  const settings = ['Leader', 'Ink', 'Wash'];
  const captions = ['A countdown on torn film', 'Black ink in reverse', 'Porous paper fibres'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　09</small>
    <h1>Cut Leader</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain8"><feTurbulence type="fractalNoise" baseFrequency=".64" numOctaves="2" seed="11"/></filter>
        <pattern id="dust8" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain8)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*21.176)+' 0 0)'}><rect x="-18" y="-377" width="33" height="201" rx="1" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="0" r="149" fill="var(--spot)" stroke="var(--ink)" stroke-width="9"/><text x="0" y="82" text-anchor="middle" textLength="196" lengthAdjust="spacingAndGlyphs" font-size="242" fill="var(--ink)" stroke="none" stroke-width="0" transform="rotate(0 0 82)" >3</text><path d="M0 -389V395M-440 0H440" fill="none" stroke="var(--ink)" stroke-width="4" />
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust8)"/>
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
  main { --light:oklch(86.9% 0.199 124.7); --paper: oklch(63.3% 0.206 33.7); --ink: oklch(20.5% 0.022 296.9); --spot: oklch(92.7% 0.072 97.2); --shade: oklch(38.7% 0.123 15.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title title" "plate plate" "caption caption" "knobs knobs";grid-template-rows:auto 1fr auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:repeating-linear-gradient(89deg,var(--paper) 0 20px,var(--spot) 20px 22px);}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:invert(1)}
  [data-exposure="2"] figure {filter:grayscale(.92) contrast(.72)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"plate title" "plate caption" "plate knobs";grid-template-rows:auto 1fr auto;grid-template-columns:61fr 39fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    nav{flex-direction:column}header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 3.18s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:rotate(21deg)}}
  }
  
</style>

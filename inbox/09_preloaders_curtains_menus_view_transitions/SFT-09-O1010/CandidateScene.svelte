<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const settings = ['Wet', 'Dry', 'Blue'];
  const captions = ['Mercury pools in a glass tray', 'The white salts dry', 'A cool blue stain'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　10</small>
    <h1>Mercury Bath</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain9"><feTurbulence type="fractalNoise" baseFrequency=".65" numOctaves="2" seed="12"/></filter>
        <pattern id="dust9" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain9)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:26},(_,index)=>index) as j (j)}
          <circle cx={j*181%520-264} cy={j*93%432-212} r={11+j*19%52} fill="var(--spot)" stroke="var(--ink)" stroke-width="3"/>
        {/each}<circle cx="0" cy="0" r="94" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="-20" cy="-27" r="49" fill="var(--light)" stroke="none" stroke-width="0"/>
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust9)"/>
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
  main { --light:oklch(100.0% 0.000 180.0); --paper: oklch(22.3% 0.024 219.9); --ink: oklch(91.9% 0.048 223.5); --spot: oklch(60.2% 0.097 240.4); --shade: oklch(49.4% 0.049 229.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title caption" "plate plate" "knobs knobs";grid-template-rows:auto 1fr auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:conic-gradient(from 15deg,var(--light),var(--spot),var(--paper),var(--shade),var(--ink));border:11px solid var(--shade);border-radius:3rem}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:grayscale(1) brightness(1.39)}
  [data-exposure="2"] figure {filter:hue-rotate(30deg) saturate(2)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"title plate" "caption plate" "knobs plate";grid-template-rows:auto 1fr auto;grid-template-columns:29fr 71fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    nav{flex-direction:column}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 3.46s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:rotate(9deg) translateY(28px)}}
  }
  
</style>

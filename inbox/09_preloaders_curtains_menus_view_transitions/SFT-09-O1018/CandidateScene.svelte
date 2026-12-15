<script lang="ts">
  import '@fontsource-variable/newsreader';
  const settings = ['Ore', 'Dust', 'Ink'];
  const captions = ['Steam rolls from a quarry', 'A pale mineral trace', 'Deep pools of ink'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　18</small>
    <h1>Silver Quarry</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain17"><feTurbulence type="fractalNoise" baseFrequency=".73" numOctaves="2" seed="20"/></filter>
        <pattern id="dust17" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain17)"/>
        </pattern>
      </defs>
      <g class="stock">
        <path d="M-490 154L-329 -102L-211 61L-88 -64L-17 27L134 -143L237 -39L289 -88L449 113V393H-490Z" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="1" cy="-77" r="89" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*36)+')'}><path d="M-391 78L-68 26L122 103L413 44" fill="none" stroke="var(--shade)" stroke-width="27" /></g>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust17)"/>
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
  main { --light:oklch(93.3% 0.052 94.1); --paper: oklch(85.0% 0.033 73.5); --ink: oklch(29.0% 0.023 49.7); --spot: oklch(71.6% 0.104 80.3); --shade: oklch(58.8% 0.058 56.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title caption" "plate plate" "knobs knobs";grid-template-rows:auto 1fr auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(17deg,var(--ink),transparent);border-radius:37% 37% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:contrast(.72) grayscale(.9)}
  [data-exposure="2"] figure {filter:invert(.93) sepia(.33)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"plate title" "plate caption" "plate knobs";grid-template-rows:auto 1fr auto;grid-template-columns:61fr 39fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    nav{flex-direction:column}header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 2.90s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:translate(-18px,-31px) scale(1.1)}}
  }
  
</style>

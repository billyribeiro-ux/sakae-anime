<script lang="ts">
  import '@fontsource-variable/fraunces';
  const settings = ['Print', 'Invert', 'Tone'];
  const captions = ['A fern in a contact frame', 'The leaf turns to shadow', 'A warm paper test'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　03</small>
    <h1>Garden Proof</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain2"><feTurbulence type="fractalNoise" baseFrequency=".58" numOctaves="2" seed="5"/></filter>
        <pattern id="dust2" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain2)"/>
        </pattern>
      </defs>
      <g class="stock">
        <g transform="rotate(18)">{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate(0 '+(-198+j*24)+') scale('+(.44+.4*Math.sin(j*.18))+')'}><path d="M0 0Q81 -111 179 -123Q163 -51 0 0M0 0Q-81 -111 -179 -123Q-163 -51 0 0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}<rect x="-4" y="-254" width="9" height="618" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust2)"/>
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
  main { --light:oklch(89.1% 0.062 101.5); --paper: oklch(32.3% 0.049 238.6); --ink: oklch(94.6% 0.041 98.1); --spot: oklch(43.0% 0.047 193.5); --shade: oklch(46.7% 0.066 145.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"plate plate" "title title" "caption caption" "knobs knobs";grid-template-rows:1fr auto auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:radial-gradient(ellipse,var(--shade),transparent 79%);border:1px solid var(--ink)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:invert(.96)}
  [data-exposure="2"] figure {filter:sepia(.87)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"title plate" "caption plate" "knobs plate";grid-template-rows:auto 1fr auto;grid-template-columns:29fr 71fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    nav{flex-direction:column}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 2.90s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:rotate(-12deg)}}
  }
  
</style>

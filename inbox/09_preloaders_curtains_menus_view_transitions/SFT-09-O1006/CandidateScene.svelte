<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const settings = ['Rush', 'Still', 'After'];
  const captions = ['The last train smears into a ribbon', 'Rails in the mist', 'Light left on the platform'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　06</small>
    <h1>Platform Zero</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain5"><feTurbulence type="fractalNoise" baseFrequency=".61" numOctaves="2" seed="8"/></filter>
        <pattern id="dust5" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain5)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*174)+' '+(j*0)+')'}><rect x="-412" y="-91" width="129" height="119" rx="8" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*19)+')'}><rect x="-463" y="41" width="913" height="5" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*171)+' '+(j*0)+')'}><rect x="-403" y="-322" width="23" height="643" rx="2" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*463)+')'}><rect x="-440" y="-259" width="906" height="56" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" />{#each Array.from({length:22},(_,index)=>index) as k (k)}
          <rect x={-462+k*43} y="-247" width="23" height="31" rx="4" fill="var(--paper)"/>
        {/each}</g>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust5)"/>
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
  main { --light:oklch(74.5% 0.153 61.8); --paper: oklch(17.0% 0.027 293.9); --ink: oklch(92.3% 0.057 75.6); --spot: oklch(66.3% 0.217 29.9); --shade: oklch(42.6% 0.103 356.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title caption" "plate plate" "knobs knobs";grid-template-rows:auto 1fr auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(6deg,var(--paper) 30%,var(--shade) 71%,var(--paper));border-block:3px solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:grayscale(1)}
  [data-exposure="2"] figure {filter:sepia(.75) blur(1px)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"plate plate plate" "title caption knobs";grid-template-rows:1fr auto;grid-template-columns:3fr 3fr 4fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    article{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 2.34s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:translateX(67px) skewX(-6deg)}}
  }
  
</style>

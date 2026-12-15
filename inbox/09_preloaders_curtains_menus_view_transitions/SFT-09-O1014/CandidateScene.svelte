<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const settings = ['Rush', 'Dust', 'Haze'];
  const captions = ['Orbit lines from a survey reel', 'The white lines darken', 'Vapour fills the frame'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　14</small>
    <h1>Orbital Reel</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain13"><feTurbulence type="fractalNoise" baseFrequency=".69" numOctaves="2" seed="16"/></filter>
        <pattern id="dust13" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain13)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:87},(_,index)=>index) as j (j)}
          <circle cx={j*137%771-383} cy={j*223%607-305} r={.75+j%4} fill="var(--ink)"/>
        {/each}{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><ellipse cx="0" cy="0" rx="224" ry="87" fill="none" stroke="var(--shade)" stroke-width="4"/></g>
        {/each}<circle cx="0" cy="0" r="71" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="17" cy="-10" r="66" fill="var(--paper)" stroke="none" stroke-width="0"/>
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust13)"/>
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
  main { --light:oklch(91.4% 0.152 136.8); --paper: oklch(18.1% 0.046 261.2); --ink: oklch(91.9% 0.019 90.5); --spot: oklch(86.6% 0.099 192.3); --shade: oklch(56.6% 0.114 256.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title caption" "plate plate" "knobs knobs";grid-template-rows:auto 1fr auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(45deg,var(--shade),transparent 50%);}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:invert(1)}
  [data-exposure="2"] figure {filter:blur(1px) brightness(1.43)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"title knobs" "plate plate" "caption caption";grid-template-rows:auto 1fr auto;grid-template-columns:1fr 1fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    article{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 3.18s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:rotate(29deg)}}
  }
  
</style>

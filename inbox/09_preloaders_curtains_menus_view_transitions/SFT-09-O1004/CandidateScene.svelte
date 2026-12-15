<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const settings = ['Frame', 'Night', 'Burn'];
  const captions = ['Tracking a white flare', 'Infrared pass', 'Heat fog fills the lens'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　04</small>
    <h1>Launch Strip</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain3"><feTurbulence type="fractalNoise" baseFrequency=".59" numOctaves="2" seed="6"/></filter>
        <pattern id="dust3" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain3)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:42},(_,index)=>index) as j (j)}
          <circle cx={j*137%771-383} cy={j*223%607-305} r={.75+j%4} fill="var(--light)"/>
        {/each}{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <ellipse cx="8" cy="71" rx={45+45*j} ry={23+j*17} fill="none" stroke="var(--shade)" stroke-width="1"/>
        {/each}<path d="M-209 157L89 -118L-84 112Z" fill="var(--light)" stroke="none" stroke-width="0" /><circle cx="91" cy="-122" r="23" fill="var(--ink)" stroke="none" stroke-width="0"/>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*463)+')'}><rect x="-440" y="-259" width="906" height="56" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:22},(_,index)=>index) as k (k)}
          <rect x={-462+k*43} y="-247" width="23" height="31" rx="4" fill="var(--paper)"/>
        {/each}</g>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust3)"/>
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
  main { --light:oklch(84.9% 0.129 77.3); --paper: oklch(19.9% 0.050 275.8); --ink: oklch(96.8% 0.049 114.8); --spot: oklch(73.5% 0.164 41.5); --shade: oklch(43.6% 0.085 274.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"caption caption" "plate plate" "title title" "knobs knobs";grid-template-rows:auto 1fr auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(18deg,var(--shade),transparent 46%);}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:hue-rotate(108deg)}
  [data-exposure="2"] figure {filter:saturate(2.8) brightness(1.23)}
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
    @keyframes drift {to{transform:translate(32px,-24px)}}
  }
  
</style>

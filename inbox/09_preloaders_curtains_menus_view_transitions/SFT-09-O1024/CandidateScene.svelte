<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  const settings = ['Scan', 'Night', 'Flare'];
  const captions = ['The tower disappears into noise', 'A darkroom pass', 'The transmitter flares again'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　24</small>
    <h1>Signal Lost</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain23"><feTurbulence type="fractalNoise" baseFrequency=".79" numOctaves="2" seed="26"/></filter>
        <pattern id="dust23" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain23)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*103)+' '+(j*0)+')'}><rect x="-424" y="-45" width="14" height="455" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /><rect x="-454" y="-19" width="74" height="11" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="-112" r="113" fill="none" stroke="var(--spot)" stroke-width="18"/><circle cx="0" cy="-112" r="64" fill="none" stroke="var(--spot)" stroke-width="9"/><path d="M-73 258L0 -134L79 258Z" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:31},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*21)+')'}><rect x="-420" y="-297" width="938" height="5" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust23)"/>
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
  main { --light:oklch(63.8% 0.223 11.6); --paper: oklch(26.2% 0.032 258.3); --ink: oklch(95.5% 0.025 172.0); --spot: oklch(86.3% 0.227 133.6); --shade: oklch(45.1% 0.114 287.3);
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
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(75deg,var(--paper),var(--shade) 61%,var(--paper));border-radius:18px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:invert(1)}
  [data-exposure="2"] figure {filter:brightness(1.6) saturate(1.68)}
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
    @keyframes drift {to{transform:translateY(-16px)}}
  }
  
</style>

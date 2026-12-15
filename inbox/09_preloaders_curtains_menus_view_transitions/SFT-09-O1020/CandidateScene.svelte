<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  const settings = ['Soft', 'Deep', 'Clear'];
  const captions = ['Blue circles on wet glass', 'Shadows close around the drops', 'Amber light catches the glass'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　20</small>
    <h1>Soft Focus</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain19"><feTurbulence type="fractalNoise" baseFrequency=".75" numOctaves="2" seed="22"/></filter>
        <pattern id="dust19" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain19)"/>
        </pattern>
      </defs>
      <g class="stock">
        {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <circle cx={j*139%551-279} cy={j*61%413-213} r={23+j*11%74} fill="var(--ink)" opacity=".27" stroke="var(--light)" stroke-width="11"/>
        {/each}<circle cx="56" cy="-44" r="84" fill="var(--light)" stroke="none" stroke-width="0"/>
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust19)"/>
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
  main { --light:oklch(98.4% 0.003 228.8); --paper: oklch(27.0% 0.069 262.3); --ink: oklch(88.9% 0.059 238.5); --spot: oklch(62.8% 0.153 276.0); --shade: oklch(53.0% 0.145 265.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"caption caption" "plate plate" "title title" "knobs knobs";grid-template-rows:auto 1fr auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:radial-gradient(ellipse,var(--spot),var(--shade) 50%,var(--paper));border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:contrast(2.2)}
  [data-exposure="2"] figure {filter:sepia(.8) brightness(1.2)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"caption plate" "title plate" "knobs plate";grid-template-rows:auto 1fr auto;grid-template-columns:36fr 64fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    header{align-self:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 3.46s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:rotate(17deg) scale(1.12)}}
  }
  
</style>

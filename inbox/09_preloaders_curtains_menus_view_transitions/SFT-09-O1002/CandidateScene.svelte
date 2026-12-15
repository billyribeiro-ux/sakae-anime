<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const settings = ['Salt', 'Silver', 'Fade'];
  const captions = ['A lone ferry crosses the inlet', 'The vanished shore returns', 'Salt gathers along the hull'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　02</small>
    <h1>Salt Print</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain1"><feTurbulence type="fractalNoise" baseFrequency=".57" numOctaves="2" seed="4"/></filter>
        <pattern id="dust1" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain1)"/>
        </pattern>
      </defs>
      <g class="stock">
        <circle cx="-88" cy="-112" r="94" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*25)+')'}><path d="M-461 32Q-354 -18 -247 33T-26 29T193 31T417 34" fill="none" stroke="var(--shade)" stroke-width="12" /></g>
        {/each}<path d="M-169 16H155L106 91H-113Z" fill="var(--ink)" stroke="none" stroke-width="0" /><path d="M-94 2L-9 -158V2ZM10 -115L109 2H10Z" fill="var(--ink)" stroke="none" stroke-width="0" />
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust1)"/>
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
  main { --light:oklch(93.9% 0.039 87.6); --paper: oklch(89.9% 0.047 89.6); --ink: oklch(28.1% 0.013 93.9); --spot: oklch(52.3% 0.095 46.2); --shade: oklch(61.7% 0.044 98.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title caption" "plate plate" "knobs knobs";grid-template-rows:auto 1fr auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(to top,var(--shade),transparent 41%);border-radius:50% 50% 3px 3px}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:invert(1) grayscale(1)}
  [data-exposure="2"] figure {filter:contrast(.66) sepia(.7)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"caption plate" "title plate" "knobs plate";grid-template-rows:auto 1fr auto;grid-template-columns:36fr 64fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    header{align-self:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 2.62s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:rotate(4deg) translateY(17px)}}
  }
  
</style>

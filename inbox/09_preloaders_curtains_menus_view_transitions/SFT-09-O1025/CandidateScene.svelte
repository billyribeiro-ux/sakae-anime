<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const settings = ['Dawn', 'Dusk', 'Glow'];
  const captions = ['The first crescent at daybreak', 'The last blue hour', 'An orange afterimage'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　25</small>
    <h1>Last Exposure</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain24"><feTurbulence type="fractalNoise" baseFrequency=".80" numOctaves="2" seed="27"/></filter>
        <pattern id="dust24" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain24)"/>
        </pattern>
      </defs>
      <g class="stock">
        <circle cx="42" cy="-76" r="135" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="-26" cy="-115" r="122" fill="var(--shade)" stroke="none" stroke-width="0"/>{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*25)+')'}><path d="M-461 32Q-354 -18 -247 33T-26 29T193 31T417 34" fill="none" stroke="var(--ink)" stroke-width="12" /></g>
        {/each}{#each Array.from({length:42},(_,index)=>index) as j (j)}
          <circle cx={j*137%771-383} cy={j*223%607-305} r={.75+j%4} fill="var(--light)"/>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust24)"/>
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
  main { --light:oklch(87.8% 0.091 68.3); --paper: oklch(23.0% 0.074 296.2); --ink: oklch(87.2% 0.090 64.6); --spot: oklch(69.2% 0.163 14.9); --shade: oklch(52.7% 0.176 320.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"title title" "plate plate" "caption caption" "knobs knobs";grid-template-rows:auto 1fr auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(12deg,var(--spot),var(--shade) 65%);border-radius:38% 0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:hue-rotate(-111deg)}
  [data-exposure="2"] figure {filter:sepia(.85) saturate(1.7)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"plate knobs" "plate title" "plate caption";grid-template-rows:auto 1fr auto;grid-template-columns:69fr 31fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    header{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 3.46s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:rotate(-13deg) translate(14px,-21px)}}
  }
  
</style>

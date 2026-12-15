<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const settings = ['Wet', 'Noir', 'Burn'];
  const captions = ['A lampshade in the rain', 'A silver screen test', 'Overexposed amber'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　16</small>
    <h1>Street Lamp</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain15"><feTurbulence type="fractalNoise" baseFrequency=".71" numOctaves="2" seed="18"/></filter>
        <pattern id="dust15" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain15)"/>
        </pattern>
      </defs>
      <g class="stock">
        <path d="M-77 -89L-294 327H287L84 -89Z" fill="var(--shade)" stroke="none" stroke-width="0" /><circle cx="0" cy="-95" r="69" fill="var(--spot)" stroke="none" stroke-width="0"/><rect x="-7" y="-385" width="14" height="257" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><path d="M-168 -126Q0 -315 168 -126Z" fill="var(--ink)" stroke="none" stroke-width="0" />{#each Array.from({length:26},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*33)+' '+(j*0)+')'}><path d="M-289 -374L-550 382" fill="none" stroke="var(--light)" stroke-width="2" /></g>
        {/each}
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust15)"/>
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
  main { --light:oklch(75.8% 0.134 47.2); --paper: oklch(18.0% 0.028 308.4); --ink: oklch(90.8% 0.024 88.2); --spot: oklch(87.3% 0.131 82.9); --shade: oklch(45.6% 0.116 26.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"caption caption" "plate plate" "title title" "knobs knobs";grid-template-rows:auto 1fr auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:linear-gradient(141deg,var(--shade),transparent 33%);}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:grayscale(1)}
  [data-exposure="2"] figure {filter:brightness(1.4) saturate(2)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"plate knobs" "plate title" "plate caption";grid-template-rows:auto 1fr auto;grid-template-columns:69fr 31fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    header{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 2.34s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:translate(24px,22px)}}
  }
  
</style>

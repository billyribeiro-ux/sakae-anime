<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const settings = ['Wash', 'Plate', 'Paper'];
  const captions = ['Snow settles around the red gate', 'An exposure after dark', 'A warm winter print'];
  let exposure = $state(0);
</script>

<main data-exposure={exposure}>
  <header>
    <small>Darkroom　12</small>
    <h1>Winter Ink</h1>
  </header>
  <figure>
    <svg viewBox="-360 -270 720 540" preserveAspectRatio="xMidYMid slice" aria-label={captions[exposure]} role="img">
      <defs>
        <filter id="grain11"><feTurbulence type="fractalNoise" baseFrequency=".67" numOctaves="2" seed="14"/></filter>
        <pattern id="dust11" width="100" height="100" patternUnits="userSpaceOnUse">
          <rect width="100" height="100" filter="url(#grain11)"/>
        </pattern>
      </defs>
      <g class="stock">
        <path d="M-490 154L-329 -102L-211 61L-88 -64L-17 27L134 -143L237 -39L289 -88L449 113V393H-490Z" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:67},(_,index)=>index) as j (j)}
          <circle cx={j*137%771-383} cy={j*223%607-305} r={.75+j%4} fill="var(--light)"/>
        {/each}{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*208)+' '+(j*0)+')'}><rect x="-112" y="-152" width="25" height="412" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<rect x="-196" y="-141" width="389" height="24" rx="1" fill="var(--spot)" stroke="none" stroke-width="0" /><rect x="-143" y="-83" width="296" height="17" rx="1" fill="var(--spot)" stroke="none" stroke-width="0" />
      </g>
      <rect class="grain" x="-480" y="-410" width="960" height="820" opacity=".51" fill="url(#dust11)"/>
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
  main { --light:oklch(97.7% 0.029 89.6); --paper: oklch(93.2% 0.025 86.9); --ink: oklch(28.6% 0.024 154.4); --spot: oklch(48.8% 0.159 28.3); --shade: oklch(73.0% 0.024 96.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;overflow:clip;height:100dvh;display:grid;grid-template-areas:"caption caption" "plate plate" "title title" "knobs knobs";grid-template-rows:auto 1fr auto auto;grid-template-columns:1.2fr 1fr;padding:4dvh 4vw;gap:2.5dvh 3vw}
  header {grid-area:title}
  small {font:500 clamp(.8rem,1.1vw,1.2rem) monospace;text-transform:uppercase;letter-spacing:.12em}
  h1 {font-size:clamp(1.86rem,7vw,4rem);line-height:1;margin:.15em 0 0;letter-spacing:-.04em}
  figure {margin:0;position:relative;min-height:0;grid-area:plate;overflow:hidden;background:var(--paper);border-radius:50% 50% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%}
  article {grid-area:caption;align-self:center}
  p {margin:0;font:500 clamp(1rem,3.5vw,2rem)/1.2 system-ui;text-wrap:balance}
  nav {grid-area:knobs;display:flex;align-self:center;gap:.43rem}
  button {flex:1;min-height:7dvh;padding:.4em;font-size:clamp(.88rem,1.35vw,1.55rem)}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  [data-exposure="1"] figure {filter:invert(1)}
  [data-exposure="2"] figure {filter:sepia(.8) saturate(1.7)}
  [data-exposure="2"] .stock {scale:1.27}
  @media(min-width:950px) {
    main {grid-template-areas:"title plate" "caption plate" "knobs plate";grid-template-rows:auto 1fr auto;grid-template-columns:29fr 71fr;gap:3dvh 3vw;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    nav{flex-direction:column}
  }
  @media(prefers-reduced-motion:no-preference) {
    .stock {animation:drift 2.62s ease-in-out infinite alternate;transition:scale .8s}
    figure {transition:filter .72s}
    .grain {animation:jump .62s steps(6) infinite}
    p {animation:fade .5s ease-out}
    @keyframes fade {from{opacity:0;translate:0 9px}}
    @keyframes jump {to{transform:translate(-93px,119px)}}
    @keyframes drift {to{transform:translateY(19px) scale(1.05)}}
  }
  
</style>

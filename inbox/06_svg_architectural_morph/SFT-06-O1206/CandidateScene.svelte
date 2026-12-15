<script lang="ts">
  import '@fontsource-variable/unbounded';
  let agitated = $state(false);
  const amount = $derived(agitated ? 122 : 59);
</script>

<main>
  <header><small>Liquid print　06</small><h1>Number Soup</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Digits float in a vat of dye.">
      <defs>
        <filter id="pool5" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.022 0.044" type="fractalNoise" seed="16" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      {#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g filter="url(#pool5)">
        <g class="wash"><text x="9" y="178" text-anchor="middle" textLength="342" lengthAdjust="spacingAndGlyphs" font-size="508" fill="var(--ink)" stroke="var(--paper)" stroke-width="13" transform="rotate(0 9 178)" >7</text></g>
      </g>
    </svg>
  </figure>
  <aside>Digits float in a vat of dye.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(79.9% 0.164 197.0); --paper: oklch(72.3% 0.234 358.5); --ink: oklch(23.5% 0.022 257.5); --spot: oklch(97.0% 0.035 51.3); --shade: oklch(35.1% 0.112 277.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"display display" "title title" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:1fr auto auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:var(--shade);border:9px solid var(--ink)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display top" "display title" "display btn";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{border-top:2px solid;padding-top:1rem}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 3.4s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(19deg)}}
  }
  
</style>

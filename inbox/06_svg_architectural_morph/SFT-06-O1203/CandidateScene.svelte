<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　03</small><h1>Mist Gate</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A garden wall appears in the fog.">
      <defs>
        <filter id="pool2" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.013 0.023" type="fractalNoise" seed="13" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      <circle cx="23" cy="-121" r="133" fill="var(--spot)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool2)">
        <g class="wash">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*98)+' '+(j*0)+')'}><rect x="-224" y="-166" width="58" height="369" rx="8" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}<rect x="-269" y="-58" width="540" height="31" rx="2" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      </g>
    </svg>
  </figure>
  <aside>A garden wall appears in the fog.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(81.9% 0.121 92.2); --paper: oklch(90.7% 0.040 106.5); --ink: oklch(26.9% 0.026 229.0); --spot: oklch(46.9% 0.232 63.5); --shade: oklch(58.4% 0.048 203.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"display display" "title title" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:1fr auto auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(to top,var(--shade) 20%,transparent 20%);border-radius:44% 44% 0 0}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display top" "display title" "display btn";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{border-top:2px solid;padding-top:1rem}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.56s ease-in-out alternate infinite}
    @keyframes ink {to{transform:skewX(16deg)}}
  }
  
</style>

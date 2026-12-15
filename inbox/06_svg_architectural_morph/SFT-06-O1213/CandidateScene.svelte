<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　13</small><h1>Raked Sand</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A line in the sand becomes a wave.">
      <defs>
        <filter id="pool12" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.007 0.044" type="fractalNoise" seed="23" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      
      <g filter="url(#pool12)">
        <g class="wash">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <ellipse rx={89+j*14} ry={43+j*13} stroke="var(--ink)" stroke-width="5" fill="none"/>
        {/each}<circle cx="69" cy="-46" r="71" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      </g>
    </svg>
  </figure>
  <aside>A line in the sand becomes a wave.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(77.4% 0.181 85.8); --paper: oklch(22.8% 0.005 319.3); --ink: oklch(90.6% 0.019 91.7); --spot: oklch(77.0% 0.092 83.7); --shade: oklch(46.6% 0.120 55.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"title title" "display display" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(57deg,var(--light) 25%,transparent 25%);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"title top btn" "display display display";grid-template-columns:36fr 42fr 22fr;grid-template-rows:auto 1fr;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{font-size:min(2vw,5dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 3.4s ease-in-out alternate infinite}
    @keyframes ink {to{transform:skewX(21deg)}}
  }
  
</style>

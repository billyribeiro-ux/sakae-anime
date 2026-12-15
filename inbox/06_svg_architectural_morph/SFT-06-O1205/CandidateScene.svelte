<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　05</small><h1>Ionosphere</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A weather signal bends above the radar.">
      <defs>
        <filter id="pool4" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.019 0.037" type="fractalNoise" seed="15" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="B" yChannelSelector="G"/>
        </filter>
      </defs>
      {#each Array.from({length:41},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*8.78)+' 0 0)'}><rect x="-4" y="-249" width="7" height="36" rx="1" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g filter="url(#pool4)">
        <g class="wash">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <circle r={18+j*12} stroke="var(--spot)" stroke-width="7" fill="none"/>
        {/each}<path d="M0 0L29 -231L193 -109Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      </g>
    </svg>
  </figure>
  <aside>A weather signal bends above the radar.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(61.7% 0.203 290.4); --paper: oklch(23.2% 0.026 217.0); --ink: oklch(95.4% 0.062 181.1); --spot: oklch(91.2% 0.223 143.6); --shade: oklch(59.1% 0.064 216.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"top btn" "display display" "title title";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:var(--paper);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"title top btn" "display display display";grid-template-columns:36fr 42fr 22fr;grid-template-rows:auto 1fr;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(3.60vw,9dvh)}
    aside{font-size:min(2vw,5dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 3.12s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(58deg)}}
  }
  
</style>

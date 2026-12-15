<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　15</small><h1>Echo Dye</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Colour climbs a tuning fork.">
      <defs>
        <filter id="pool14" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.013 0.009" type="fractalNoise" seed="25" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      {#each Array.from({length:12},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--shade)" stroke-width="4" fill="none"/>
        {/each}
      <g filter="url(#pool14)">
        <g class="wash"><path d="M-168 -208V-44Q-135 128 14 61Q162 116 180 -44V-208M0 61V222" fill="none" stroke="var(--spot)" stroke-width="54" /></g>
      </g>
    </svg>
  </figure>
  <aside>Colour climbs a tuning fork.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(59.7% 0.203 268.4); --paper: oklch(20.1% 0.059 277.7); --ink: oklch(97.0% 0.003 119.5); --spot: oklch(88.8% 0.187 118.4); --shade: oklch(55.1% 0.131 263.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"display display" "title title" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:1fr auto auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(19deg,var(--shade),transparent 47%);border:1px solid var(--ink)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"top display" "title display" "btn display";grid-template-columns:32fr 68fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.0s ease-in-out alternate infinite}
    @keyframes ink {to{transform:scaleX(.75) rotate(-14deg)}}
  }
  
</style>

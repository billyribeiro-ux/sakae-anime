<script lang="ts">
  import '@fontsource-variable/newsreader';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　18</small><h1>Red Drift</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="The field of red shifts across a skyline.">
      <defs>
        <filter id="pool17" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.022 0.03" type="fractalNoise" seed="28" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*24)+')'}><path d="M-379 2H389" fill="none" stroke="var(--ink)" stroke-width="3" /></g>
        {/each}
      <g filter="url(#pool17)">
        <g class="wash"><circle cx="0" cy="0" r="201" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--paper)"/>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>The field of red shifts across a skyline.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(93.3% 0.077 100.4); --paper: oklch(81.0% 0.025 72.5); --ink: oklch(23.9% 0.034 359.7); --spot: oklch(38.3% 0.126 34.4); --shade: oklch(46.6% 0.052 68.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"display display" "title title" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:1fr auto auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:var(--light);border-bottom:8px solid var(--ink)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"title top btn" "display display display";grid-template-columns:36fr 42fr 22fr;grid-template-rows:auto 1fr;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{font-size:min(2vw,5dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.84s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(-12deg)}}
  }
  
</style>

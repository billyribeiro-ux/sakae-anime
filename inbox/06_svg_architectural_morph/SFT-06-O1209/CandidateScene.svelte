<script lang="ts">
  import '@fontsource-variable/newsreader';
  let agitated = $state(false);
  const amount = $derived(agitated ? 107 : 44);
</script>

<main>
  <header><small>Liquid print　09</small><h1>Plaster Rose</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A white cast softens at the edges.">
      <defs>
        <filter id="pool8" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.013 0.016" type="fractalNoise" seed="19" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      <circle cx="0" cy="0" r="238" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool8)">
        <g class="wash">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--light)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}<circle cx="0" cy="0" r="88" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      </g>
    </svg>
  </figure>
  <aside>A white cast softens at the edges.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(97.0% 0.055 73.4); --paper: oklch(22.3% 0.026 33.8); --ink: oklch(93.7% 0.036 53.9); --spot: oklch(78.9% 0.101 42.2); --shade: oklch(57.7% 0.134 13.1);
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:var(--paper);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"title top btn" "display display display";grid-template-columns:36fr 42fr 22fr;grid-template-rows:auto 1fr;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{font-size:min(2vw,5dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.28s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(54deg)}}
  }
  
</style>

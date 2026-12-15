<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　12</small><h1>Seed Cloud</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Seeds spiral into the blue hour.">
      <defs>
        <filter id="pool11" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.022 0.037" type="fractalNoise" seed="22" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      <circle cx="0" cy="0" r="247" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool11)">
        <g class="wash">{#each Array.from({length:129},(_,index)=>index) as j (j)}
          <circle cx={Math.cos(j*2.399)*19*Math.sqrt(j)} cy={Math.sin(j*2.399)*19*Math.sqrt(j)} r={5+j%9} fill="var(--spot)"/>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>Seeds spiral into the blue hour.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(77.9% 0.112 41.2); --paper: oklch(19.6% 0.021 196.9); --ink: oklch(83.8% 0.041 94.5); --spot: oklch(67.0% 0.205 12.9); --shade: oklch(58.9% 0.046 133.3);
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:var(--paper);border-radius:48% 0}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display top" "display title" "display btn";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{border-top:2px solid;padding-top:1rem}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 3.12s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(-48deg)}}
  }
  
</style>

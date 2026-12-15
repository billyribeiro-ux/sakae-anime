<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　22</small><h1>Particle Weather</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Clouds brush the edge of a radio dish.">
      <defs>
        <filter id="pool21" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency=".021 .055" type="fractalNoise" seed="32" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*51.429)+' 0 0)'}><ellipse cx="0" cy="0" rx="180" ry="57" fill="none" stroke="var(--shade)" stroke-width="4"/></g>
        {/each}
      <g filter="url(#pool21)">
        <g class="wash"><path d="M-233 -109Q0 264 223 -109Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M0 52L-47 214M0 57L46 214" fill="none" stroke="var(--ink)" stroke-width="14" /><circle cx="0" cy="-151" r="47" fill="var(--light)" stroke="none" stroke-width="0"/></g>
      </g>
    </svg>
  </figure>
  <aside>Clouds brush the edge of a radio dish.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(62.7% 0.240 315.4); --paper: oklch(22.4% 0.061 308.5); --ink: oklch(96.7% 0.041 311.3); --spot: oklch(76.2% 0.170 313.2); --shade: oklch(62.8% 0.205 312.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"title title" "display display" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display display display" "top title btn";grid-template-columns:33fr 38fr 29fr;grid-template-rows:1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.50vw,9dvh)}
    header{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.0s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(19deg)}}
  }
  
</style>

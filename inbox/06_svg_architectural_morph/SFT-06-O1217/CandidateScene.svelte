<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　17</small><h1>Ice Peel</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A silver skin lifts from a screen.">
      <defs>
        <filter id="pool16" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.019 0.023" type="fractalNoise" seed="27" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="B" yChannelSelector="G"/>
        </filter>
      </defs>
      {#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*47)+' '+(j*0)+')'}><rect x="-450" y="-340" width="23" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g filter="url(#pool16)">
        <g class="wash"><rect x="-187" y="-174" width="374" height="348" rx="18" fill="var(--light)" stroke="none" stroke-width="0" /><path d="M-181 174L187 -174V176Z" fill="var(--spot)" stroke="none" stroke-width="0" /><path d="M-188 174L187 -176" fill="none" stroke="var(--ink)" stroke-width="18" /></g>
      </g>
    </svg>
  </figure>
  <aside>A silver skin lifts from a screen.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(97.0% 0.062 71.4); --paper: oklch(95.4% 0.048 185.1); --ink: oklch(32.2% 0.083 252.8); --spot: oklch(50.2% 0.238 278.0); --shade: oklch(59.4% 0.084 228.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"top btn" "display display" "title title";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display title" "display btn" "display top";grid-template-columns:71fr 29fr;grid-template-rows:auto auto 1fr;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.56s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(16deg)}}
  }
  
</style>

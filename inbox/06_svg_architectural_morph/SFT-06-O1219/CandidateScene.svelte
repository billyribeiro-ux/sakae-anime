<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　19</small><h1>Thin Vessel</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A tall clay bottle warps in the firing.">
      <defs>
        <filter id="pool18" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.007 0.037" type="fractalNoise" seed="29" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      <circle cx="0" cy="0" r="187" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool18)">
        <g class="wash"><path d="M-53 -229H58V-134Q183 -74 121 196H-132Q-164 -124 -53 -139Z" fill="var(--spot)" stroke="none" stroke-width="0" />{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-121 -63Q0 -22 116 -61" fill="none" stroke="var(--ink)" stroke-width="6" /></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>A tall clay bottle warps in the firing.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(90.6% 0.091 120.7); --paper: oklch(19.8% 0.035 307.3); --ink: oklch(94.9% 0.033 117.5); --spot: oklch(63.9% 0.157 62.4); --shade: oklch(44.6% 0.092 21.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"title title" "display display" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:radial-gradient(ellipse at top,var(--shade),transparent 58%);border-radius:18rem 18rem 0 0}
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
    @keyframes ink {to{transform:scaleX(.7)}}
  }
  
</style>

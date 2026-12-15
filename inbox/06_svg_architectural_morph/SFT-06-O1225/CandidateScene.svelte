<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　25</small><h1>Layer Cake</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Sandstone curves through the quarry wall.">
      <defs>
        <filter id="pool24" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency=".008 .023" type="fractalNoise" seed="35" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      <circle cx="0" cy="0" r="242" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool24)">
        <g class="wash">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><rect x="-285" y="-190" width="574" height="21" rx="2" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      </g>
    </svg>
  </figure>
  <aside>Sandstone curves through the quarry wall.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(79.4% 0.143 43.8); --paper: oklch(24.8% 0.004 277.3); --ink: oklch(92.6% 0.015 49.7); --spot: oklch(79.0% 0.072 41.7); --shade: oklch(48.6% 0.094 13.7);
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(19deg,var(--shade),transparent 47%);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"btn display" "top display" "title display";grid-template-columns:33fr 67fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    header{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.84s ease-in-out alternate infinite}
    @keyframes ink {to{transform:translateY(89px)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource-variable/fraunces';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　02</small><h1>Algae Silk</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A ribbon of algae turns under dark water.">
      <defs>
        <filter id="pool1" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.01 0.016" type="fractalNoise" seed="12" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="B" yChannelSelector="G"/>
        </filter>
      </defs>
      <circle cx="-19" cy="41" r="189" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool1)">
        <g class="wash">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--light)" stroke-width="4" /></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>A ribbon of algae turns under dark water.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(77.0% 0.121 356.6); --paper: oklch(87.7% 0.018 37.1); --ink: oklch(25.3% 0.054 345.6); --spot: oklch(42.4% 0.175 12.1); --shade: oklch(66.1% 0.103 39.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"top btn" "display display" "title title";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(var(--paper),var(--shade));}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display display display" "top title btn";grid-template-columns:33fr 38fr 29fr;grid-template-rows:1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    header{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.28s ease-in-out alternate infinite}
    @keyframes ink {to{transform:translateX(-99px) skewY(17deg)}}
  }
  
</style>

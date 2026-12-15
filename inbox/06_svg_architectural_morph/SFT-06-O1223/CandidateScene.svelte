<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　23</small><h1>Wave Pool</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Indigo washes over flat stones.">
      <defs>
        <filter id="pool22" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.019 0.016" type="fractalNoise" seed="33" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="B" yChannelSelector="G"/>
        </filter>
      </defs>
      {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*127)+' '+(j*0)+')'}><ellipse cx="-127" cy="29" rx="61" ry="167" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}
      <g filter="url(#pool22)">
        <g class="wash">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -195)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>Indigo washes over flat stones.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(88.1% 0.132 179.3); --paper: oklch(17.7% 0.084 277.9); --ink: oklch(92.2% 0.024 185.8); --spot: oklch(87.4% 0.134 186.7); --shade: oklch(65.4% 0.210 303.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"top btn" "display display" "title title";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:var(--paper);border-radius:100% 0 / 28% 0}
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
    @keyframes ink {to{transform:translate(92px,-19px)}}
  }
  
</style>

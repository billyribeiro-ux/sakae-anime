<script lang="ts">
  import '@fontsource-variable/archivo';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　10</small><h1>Wet Signal</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Cyan ink escapes the registration crosses.">
      <defs>
        <filter id="pool9" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency=".018 .044" type="fractalNoise" seed="20" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*99)+' '+(j*0)+')'}><path d="M-356 0H-283M-320 -43V41" fill="none" stroke="var(--ink)" stroke-width="5" /></g>
        {/each}
      <g filter="url(#pool9)">
        <g class="wash">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*232)+' '+(j*0)+')'}><rect x="-223" y="-163" width="169" height="321" rx="3" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="-41" cy="51" r="146" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
      </g>
    </svg>
  </figure>
  <aside>Cyan ink escapes the registration crosses.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(87.4% 0.079 17.0); --paper: oklch(96.0% 0.041 110.7); --ink: oklch(22.9% 0.008 97.4); --spot: oklch(52.5% 0.115 159.8); --shade: oklch(79.7% 0.146 53.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(40deg,var(--shade) 22%,transparent 22%);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display display display" "top title btn";grid-template-columns:33fr 38fr 29fr;grid-template-rows:1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    header{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.56s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(-32deg)}}
  }
  
</style>

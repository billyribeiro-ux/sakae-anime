<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　04</small><h1>Furnace</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Brass ribbons drift in the heat.">
      <defs>
        <filter id="pool3" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency=".063 .006" type="fractalNoise" seed="14" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      <rect x="-236" y="-225" width="472" height="450" rx="163" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g filter="url(#pool3)">
        <g class="wash">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*-11)+')'}><ellipse cx="0" cy="5" rx="171" ry="37" fill="none" stroke="var(--spot)" stroke-width="8"/></g>
        {/each}{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*38)+' '+(j*0)+')'}><rect x="-149" y="-154" width="13" height="321" rx="6" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>Brass ribbons drift in the heat.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(81.4% 0.130 58.8); --paper: oklch(90.6% 0.032 65.3); --ink: oklch(31.0% 0.018 50.9); --spot: oklch(54.3% 0.084 58.9); --shade: oklch(62.3% 0.032 55.6);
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display title" "display btn" "display top";grid-template-columns:71fr 29fr;grid-template-rows:auto auto 1fr;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    aside{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.84s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(-27deg)}}
  }
  
</style>

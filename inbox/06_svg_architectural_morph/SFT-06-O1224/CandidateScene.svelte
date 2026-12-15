<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　24</small><h1>Electric Veil</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A spectrum crawls over a black sun.">
      <defs>
        <filter id="pool23" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.022 0.023" type="fractalNoise" seed="34" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      <circle cx="0" cy="0" r="208" fill="var(--ink)" stroke="none" stroke-width="0"/>
      <g filter="url(#pool23)">
        <g class="wash">{#each Array.from({length:23},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*24)+' '+(j*0)+')'}><rect x="-273" y="-216" width="16" height="447" rx="8" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>A spectrum crawls over a black sun.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(79.9% 0.086 77.2); --paper: oklch(21.6% 0.016 232.9); --ink: oklch(85.8% 0.032 130.5); --spot: oklch(69.0% 0.158 48.9); --shade: oklch(60.9% 0.035 169.3);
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:conic-gradient(var(--paper),var(--shade),var(--paper));border-radius:50%}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"display top" "display title" "display btn";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.50vw,9dvh)}
    aside{border-top:2px solid;padding-top:1rem}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.56s ease-in-out alternate infinite}
    @keyframes ink {to{transform:skewX(-17deg)}}
  }
  
</style>

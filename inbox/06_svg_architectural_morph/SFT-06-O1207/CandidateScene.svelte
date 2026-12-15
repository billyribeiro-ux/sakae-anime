<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　07</small><h1>Screen Fever</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A red curtain floats across an empty screen.">
      <defs>
        <filter id="pool6" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency=".034 .002" type="fractalNoise" seed="17" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      <rect x="-301" y="-221" width="593" height="441" rx="19" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g filter="url(#pool6)">
        <g class="wash">{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*62)+' '+(j*0)+')'}><rect x="-450" y="-340" width="31" height="713" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="-1" r="127" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
      </g>
    </svg>
  </figure>
  <aside>A red curtain floats across an empty screen.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(88.6% 0.118 84.7); --paper: oklch(17.8% 0.046 271.3); --ink: oklch(92.9% 0.043 81.5); --spot: oklch(61.9% 0.204 26.4); --shade: oklch(42.6% 0.119 345.7);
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%);border-block:13px solid var(--shade)}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"btn display" "top display" "title display";grid-template-columns:33fr 67fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    header{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 3.68s ease-in-out alternate infinite}
    @keyframes ink {to{transform:skew(-11deg) scaleY(.81)}}
  }
  
</style>

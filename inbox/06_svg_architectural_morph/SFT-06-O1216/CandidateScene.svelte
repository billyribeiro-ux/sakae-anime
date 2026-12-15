<script lang="ts">
  import '@fontsource-variable/unbounded';
  let agitated = $state(false);
  const amount = $derived(agitated ? 104 : 41);
</script>

<main>
  <header><small>Liquid print　16</small><h1>Slug Set</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A block of type bleeds into its outline.">
      <defs>
        <filter id="pool15" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.016 0.016" type="fractalNoise" seed="26" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      <path d="M0 -242 38 -104 156 -185 96 -56 238 -42 109 19 210 121 71 85 83 227 0 111 -83 227 -71 85 -210 121 -109 19 -238 -42 -96 -55 -156 -185 -38 -104Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g filter="url(#pool15)">
        <g class="wash">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*76)+')'}><text x="0" y="-111" text-anchor="middle" textLength="451" lengthAdjust="spacingAndGlyphs" font-size="113" fill="var(--ink)" stroke="var(--paper)" stroke-width="3" transform="rotate(0 0 -111)" >BOLD</text></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>A block of type bleeds into its outline.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(77.9% 0.164 253.0); --paper: oklch(17.9% 0.035 301.8); --ink: oklch(97.0% 0.031 129.0); --spot: oklch(73.1% 0.279 340.0); --shade: oklch(93.5% 0.269 151.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:var(--spot);}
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
    @keyframes ink {to{transform:skewY(17deg)}}
  }
  
</style>

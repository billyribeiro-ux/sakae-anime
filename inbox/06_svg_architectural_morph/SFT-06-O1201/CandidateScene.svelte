<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　01</small><h1>Solar Slush</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Rain strikes a fluorescent sun.">
      <defs>
        <filter id="pool0" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency=".005 .078" type="fractalNoise" seed="11" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="G" yChannelSelector="R"/>
        </filter>
      </defs>
      {#each Array.from({length:93},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}
      <g filter="url(#pool0)">
        <g class="wash"><circle cx="0" cy="0" r="197" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -29)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--paper)" stroke-width="9" /></g></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <aside>Rain strikes a fluorescent sun.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(88.1% 0.113 165.3); --paper: oklch(13.7% 0.078 264.8); --ink: oklch(88.2% 0.036 231.8); --spot: oklch(86.6% 0.117 158.1); --shade: oklch(65.8% 0.200 353.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"title title" "display display" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:radial-gradient(ellipse,var(--shade),transparent 71%);border-radius:50%}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"top display" "title display" "btn display";grid-template-columns:32fr 68fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(4.80vw,9dvh)}
    header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 2.0s ease-in-out alternate infinite}
    @keyframes ink {to{transform:translateY(51px)}}
  }
  
</style>

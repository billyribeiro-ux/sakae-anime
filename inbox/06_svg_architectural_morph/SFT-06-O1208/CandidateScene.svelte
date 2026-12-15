<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　08</small><h1>Mirror Beam</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="A glass shaft splits the passing cloud.">
      <defs>
        <filter id="pool7" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.01 0.009" type="fractalNoise" seed="18" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="B" yChannelSelector="G"/>
        </filter>
      </defs>
      {#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*32.727)+' 0 0)'}><ellipse cx="0" cy="0" rx="202" ry="57" fill="none" stroke="var(--shade)" stroke-width="4"/></g>
        {/each}
      <g filter="url(#pool7)">
        <g class="wash">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*42)+' '+(j*0)+')'}><path d="M-53 -234L113 246L152 246L-19 -234Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="-53" cy="11" r="138" fill="var(--light)" stroke="none" stroke-width="0"/></g>
      </g>
    </svg>
  </figure>
  <aside>A glass shaft splits the passing cloud.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(95.6% 0.067 122.4); --paper: oklch(17.9% 0.054 286.6); --ink: oklch(93.3% 0.028 282.7); --spot: oklch(86.8% 0.189 196.8); --shade: oklch(50.3% 0.176 297.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"top btn" "display display" "title title";grid-template-columns:1.35fr 1fr;grid-template-rows:auto 1fr auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:linear-gradient(130deg,var(--paper),var(--shade));border-radius:50% 0}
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
    @keyframes ink {to{transform:translateX(-138px)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource-variable/fraunces';
  let agitated = $state(false);
  const amount = $derived(agitated ? 94 : 31);
</script>

<main>
  <header><small>Liquid print　21</small><h1>Chlorophyll</h1></header>
  <figure>
    <svg viewBox="-350 -285 700 570" role="img" aria-label="Leaves leak dark green onto cotton.">
      <defs>
        <filter id="pool20" x="-25%" y="-25%" width="150%" height="150%" color-interpolation-filters="sRGB">
          <feTurbulence baseFrequency="0.013 0.051" type="fractalNoise" seed="31" numOctaves="2" result="field"/>
          <feDisplacementMap in="SourceGraphic" in2="field" scale={amount} xChannelSelector="R" yChannelSelector="B"/>
        </filter>
      </defs>
      {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--ink)" stroke-width="2" fill="none"/>
        {/each}
      <g filter="url(#pool20)">
        <g class="wash">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><path d="M0 0Q-141 -81 0 -249Q103 -96 0 0" fill="var(--spot)" stroke="var(--paper)" stroke-width="5" /></g>
        {/each}<circle cx="0" cy="0" r="66" fill="var(--light)" stroke="none" stroke-width="0"/></g>
      </g>
    </svg>
  </figure>
  <aside>Leaves leak dark green onto cotton.</aside>
  <button aria-pressed={agitated} onclick={()=>agitated=!agitated}>{agitated?'Let settle':'Stir ink'}</button>
</main>

<style>
  main { --light:oklch(82.0% 0.111 1.6); --paper: oklch(21.8% 0.059 304.8); --ink: oklch(94.5% 0.022 49.5); --spot: oklch(76.8% 0.130 8.4); --shade: oklch(69.0% 0.129 294.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;display:grid;grid-template-areas:"display display" "title title" "top btn";grid-template-columns:1.35fr 1fr;grid-template-rows:1fr auto auto;height:100dvh;overflow:clip;padding:5dvh 5vw;gap:2.5dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:500 clamp(.8rem,1.3vw,1.5rem) monospace;text-transform:uppercase}
  h1 {font-size:clamp(1.9rem,8.3vw,6rem);line-height:1;letter-spacing:-.04em;margin:.14em 0 0}
  aside {grid-area:top;align-self:center;font:500 clamp(1.03rem,2.6vw,2.6rem)/1.15 system-ui;text-wrap:balance}
  figure {position:relative;grid-area:display;overflow:hidden;margin:0;min-height:0;background:radial-gradient(circle,var(--shade),transparent 66%);}
  svg {position:absolute;width:100%;height:100%;inset:0;overflow:visible}
  button {grid-area:btn;align-self:center;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.5rem);padding:.3em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  @media(min-width:960px) {
    main {grid-template-areas:"top display" "title display" "btn display";grid-template-columns:32fr 68fr;grid-template-rows:auto 1fr auto;padding:4dvh 4vw;gap:3dvh 4vw}
    h1 {font-size:min(3.27vw,9dvh)}
    header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference){
    .wash {animation:ink 3.68s ease-in-out alternate infinite}
    @keyframes ink {to{transform:rotate(31deg)}}
  }
  
</style>

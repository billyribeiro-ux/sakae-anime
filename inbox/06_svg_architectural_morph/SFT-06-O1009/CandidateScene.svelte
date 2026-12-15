<script lang="ts">
  import '@fontsource-variable/unbounded';
  let mature = $state(false);
  const action = ['Launch', 'Gather'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 09</small><h1>Spore Pop</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Spores erupt in a checkerboard of colour." role="img">
      <g class={{mature}}>
        {#each Array.from({length:20},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i%5*122-244)+' '+(Math.floor(i/5)*122-181)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><rect x="-59" y="-59" width="118" height="118" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><circle r={22+i%4*10} fill={ink[1+i%3]}/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Spores erupt in a checkerboard of colour.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(91.8% 0.113 194.0); --paper: oklch(66.6% 0.208 348.6); --ink: oklch(21.0% 0.020 302.9); --spot: oklch(92.4% 0.186 107.9); --shade: oklch(62.7% 0.191 36.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"art art" "name name" "detail switch";grid-template-rows:1fr auto auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:repeating-linear-gradient(-45deg,transparent 0 23px,var(--ink) 23px 31px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(-21deg) scale(1.53)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"name detail" "art art" "switch switch";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    button{justify-self:center;min-width:20vw}
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.57s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(23deg) scale(.77)}}
  }
  
</style>

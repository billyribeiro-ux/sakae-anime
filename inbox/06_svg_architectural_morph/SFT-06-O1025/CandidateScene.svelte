<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let mature = $state(false);
  const action = ['Flare', 'Fold'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 25</small><h1>Royal Comb</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A jellyfish trails fine coloured ribbons." role="img">
      <g class={{mature}}>
        {#each Array.from({length:27},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*9-117)+' '+(-19)+') scale('+(.75+.22*Math.sin(i))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q96 77 4 132T24 265" fill="none" stroke={ink[i%4]} stroke-width="5"/></g>
          </g>
        {/each}{#each Array.from({length:23},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(i*8-88)+') translate('+(0)+' '+(0)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><ellipse cx="0" cy="-88" rx="31" ry="83" fill="var(--spot)" stroke="var(--shade)" stroke-width="3"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A jellyfish trails fine coloured ribbons.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(80.5% 0.121 309.8); --paper: oklch(25.3% 0.093 289.3); --ink: oklch(95.4% 0.069 93.9); --spot: oklch(73.5% 0.183 340.0); --shade: oklch(79.9% 0.116 233.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"art art" "name name" "detail switch";grid-template-rows:1fr auto auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(19deg,var(--shade),transparent 28%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:skewY(22deg) scale(1.18)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"art name" "art detail" "art switch";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.98s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:skewX(18deg) scaleY(.83)}}
  }
  div{border-radius:15rem 15rem 0 0}
</style>

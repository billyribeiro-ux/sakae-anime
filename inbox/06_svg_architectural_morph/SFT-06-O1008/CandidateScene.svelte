<script lang="ts">
  import '@fontsource-variable/newsreader';
  let mature = $state(false);
  const action = ['Spread', 'Coil'];

  
</script>

<main>
  <header><small>Field series / 08</small><h1>Ivory Frill</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A shell adds a ridge with each tide." role="img">
      <g class={{mature}}>
        {#each Array.from({length:67},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(12*i)+') translate('+(0)+' '+(3.28*i)+') scale('+(.27+.012*i)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><ellipse cx="0" cy="-33" rx="43" ry="62" fill="var(--light)" stroke="var(--spot)" stroke-width="2"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A shell adds a ridge with each tide.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(99.2% 0.017 99.6); --paper: oklch(93.1% 0.034 92.3); --ink: oklch(30.2% 0.008 84.6); --spot: oklch(58.7% 0.078 66.0); --shade: oklch(68.8% 0.079 74.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"detail detail" "art art" "name switch";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade) 21%,transparent 70%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(-75deg) scale(1.46)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"art detail" "art name" "art switch";grid-template-columns:73fr 27fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.16s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:translateX(-12px) rotate(-22deg)}}
  }
  div{border-bottom:2px solid}
</style>

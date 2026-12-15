<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let mature = $state(false);
  const action = ['Entangle', 'Release'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 14</small><h1>Plankton Net</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Small plankton trail a tangle of filaments." role="img">
      <g class={{mature}}>
        {#each Array.from({length:31},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*121%426-210)+' '+(i*28%184+29)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q136 -210 87 -353" stroke={ink[i%4]} stroke-width="1.7" fill="none"/><circle r="19" fill={ink[i%4]}/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Small plankton trail a tangle of filaments.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(97.3% 0.169 109.2); --paper: oklch(25.6% 0.073 266.9); --ink: oklch(96.2% 0.043 196.5); --spot: oklch(72.7% 0.124 270.3); --shade: oklch(51.0% 0.084 274.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name name" "art art" "switch detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:radial-gradient(ellipse at 70% 70%,var(--shade),transparent 45%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:skewX(-18deg) scale(1.36)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"switch art" "name art" "detail art";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.57s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(-21deg) scaleY(.72)}}
  }
  div{border:1px dashed var(--shade)}
</style>

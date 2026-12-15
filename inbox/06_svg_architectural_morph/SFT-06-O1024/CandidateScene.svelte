<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let mature = $state(false);
  const action = ['Broadcast', 'Mute'];

  
</script>

<main>
  <header><small>Field series / 24</small><h1>Cave Echo</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Ripples of sound trace a flight corridor." role="img">
      <g class={{mature}}>
        {#each Array.from({length:22},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*22-235)+' '+(91*Math.sin(i*.28))+') scale('+(.6+.39*Math.sin(i*.4))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><ellipse cx="0" cy="0" rx="106" ry="192" fill="none" stroke="var(--ink)" stroke-width="2"/><path d="M-32 0L0 -21L32 0" fill="none" stroke="var(--spot)" stroke-width="6" /></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Ripples of sound trace a flight corridor.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(82.2% 0.069 225.2); --paper: oklch(19.0% 0.060 291.6); --ink: oklch(89.5% 0.072 313.6); --spot: oklch(93.7% 0.198 123.3); --shade: oklch(51.7% 0.152 305.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"detail detail" "art art" "name switch";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(to right,var(--shade),transparent 21% 80%,var(--shade))}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(-32deg) scaleX(1.45)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"name art" "detail art" "switch art";grid-template-columns:29fr 71fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.57s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:scaleX(.71) rotate(21deg)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource-variable/fraunces';
  let mature = $state(false);
  const action = ['Ripen', 'Shed'];

  
</script>

<main>
  <header><small>Field series / 23</small><h1>Citrus Spiral</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A spiral of fruit weighs on a young tree." role="img">
      <g class={{mature}}>
        {#each Array.from({length:93},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(i*137.508)+') translate('+(0)+' '+(25*Math.sqrt(i))+') scale('+(.38+Math.sqrt(i)*.07)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><circle cx="0" cy="0" r="26" fill="var(--spot)" stroke="var(--ink)" stroke-width="2"/><g transform="rotate(41)"><path d="M0 0Q-14 -18 0 -35Q14 -18 0 0Z" fill="var(--shade)" stroke="var(--paper)" stroke-width="2" /><path d="M0 0V-29" fill="none" stroke="var(--paper)" stroke-width="1.8" /></g></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A spiral of fruit weighs on a young tree.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(74.3% 0.173 51.0); --paper: oklch(33.3% 0.056 147.4); --ink: oklch(89.5% 0.077 99.6); --spot: oklch(78.1% 0.149 71.8); --shade: oklch(74.4% 0.137 130.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name switch" "art art" "detail detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:radial-gradient(circle,var(--shade),transparent 57%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scale(.69) rotate(-84deg)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"switch art" "name art" "detail art";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.16s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:scale(1.51) rotate(-48deg)}}
  }
  
</style>

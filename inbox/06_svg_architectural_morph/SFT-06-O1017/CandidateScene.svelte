<script lang="ts">
  import '@fontsource-variable/archivo';
  let mature = $state(false);
  const action = ['Fly', 'Land'];

  
</script>

<main>
  <header><small>Field series / 17</small><h1>Bird Grid</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A murmuration starts with a single turn." role="img">
      <g class={{mature}}>
        {#each Array.from({length:56},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i%8*74-258)+' '+(Math.floor(i/8)*74-220)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M-37 -22L0 -6L37 -22L0 32Z" fill="var(--paper)" stroke="none" stroke-width="0" /><path d="M0 -6L37 -22L0 32Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A murmuration starts with a single turn.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(97.8% 0.025 86.9); --paper: oklch(90.0% 0.068 87.5); --ink: oklch(20.9% 0.000 206.6); --spot: oklch(64.9% 0.196 36.5); --shade: oklch(48.5% 0.112 262.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(39deg,var(--spot) 50%,var(--shade) 50%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:skewX(-17deg) scale(1.21)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"art detail" "art name" "art switch";grid-template-columns:73fr 27fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 2.75s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(93deg) scale(.64)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let mature = $state(false);
  const action = ['Freeze', 'Thaw'];

  
</script>

<main>
  <header><small>Field series / 20</small><h1>Ice Forest</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A lace of blue crystals rises from the water." role="img">
      <g class={{mature}}>
        {#each Array.from({length:19},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*33-295)+' '+(103+42*Math.sin(i*.39))+') scale('+(1.25+.35*Math.cos(i*.61))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0V-206M-43 -122L0 -65L43 -122M-31 -173L0 -121L36 -173" fill="none" stroke="var(--ink)" stroke-width="7" /><path d="M0 -228 3 -216 15 -220 6 -211 15 -202 3 -206 0 -194 -3 -206 -15 -202 -6 -211 -15 -220 -3 -216Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
          </g>
        {/each}{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*19)+')'}><ellipse cx="0" cy="121" rx="255" ry="21" fill="none" stroke="var(--spot)" stroke-width="3"/></g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A lace of blue crystals rises from the water.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(100.0% 0.000 180.0); --paper: oklch(93.3% 0.026 257.0); --ink: oklch(32.5% 0.061 250.2); --spot: oklch(54.4% 0.141 266.6); --shade: oklch(65.9% 0.091 237.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"detail detail" "art art" "name switch";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--light) 25%,transparent 70%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:skew(-22deg) translateY(65px)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"name art" "detail art" "switch art";grid-template-columns:29fr 71fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.98s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:scaleY(.78) rotate(9deg)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource-variable/archivo';
  let mature = $state(false);
  const action = ['Burst', 'Return'];

  
</script>

<main>
  <header><small>Field series / 07</small><h1>Red Canopy</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A grove makes room for bright new crowns." role="img">
      <g class={{mature}}>
        {#each Array.from({length:8},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*71-239)+' '+(-79-72*Math.sin(i*2))+') scale('+(1+.3*Math.cos(i))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><rect x="-4" y="0" width="9" height="411" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="0" cy="0" r="59" fill="var(--shade)" stroke="var(--ink)" stroke-width="5"/>{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30.0)+' 0 0)'}><rect x="-3" y="-49" width="7" height="31" rx="2" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A grove makes room for bright new crowns.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(26.3% 0.006 56.1); --paper: oklch(95.4% 0.032 101.1); --ink: oklch(22.9% 0.028 329.2); --spot: oklch(61.2% 0.146 127.0); --shade: oklch(65.9% 0.203 34.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name switch" "art art" "detail detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(var(--paper) 65%,var(--spot) 65%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:skewX(-22deg) scaleY(.71)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"art name" "art detail" "art switch";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 2.75s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:scale(1.23) translateY(-39px)}}
  }
  
</style>

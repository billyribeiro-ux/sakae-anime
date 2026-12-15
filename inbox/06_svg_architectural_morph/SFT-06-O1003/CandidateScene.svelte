<script lang="ts">
  import '@fontsource-variable/fraunces';
  let mature = $state(false);
  const action = ['Flower', 'Bud'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 03</small><h1>Bloom Protocol</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A seed head opens in golden-angle spirals." role="img">
      <g class={{mature}}>
        {#each Array.from({length:22},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(16.364*i)+') translate('+(0)+' '+(-39)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><ellipse cx="0" cy="-119.0" rx="49" ry="119.0" fill="var(--shade)" stroke="var(--paper)" stroke-width="3"/></g>
          </g>
        {/each}{#each Array.from({length:161},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(i*137.508)+') translate('+(0)+' '+(11.5*Math.sqrt(i))+') scale('+(.38+Math.sqrt(i)*.07)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><circle r="12" fill={ink[i%4]}/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A seed head opens in golden-angle spirals.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(61.3% 0.209 27.7); --paper: oklch(23.2% 0.066 307.9); --ink: oklch(95.3% 0.070 102.3); --spot: oklch(84.0% 0.155 80.2); --shade: oklch(68.7% 0.187 9.5);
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
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--spot) 12%,transparent 57%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scale(1.36) rotate(126deg)}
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
    @keyframes live {to{transform:scale(.79) rotate(18deg)}}
  }
  
</style>

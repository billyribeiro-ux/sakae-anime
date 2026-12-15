<script lang="ts">
  import '@fontsource-variable/unbounded';
  let mature = $state(false);
  const action = ['Split', 'Merge'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 19</small><h1>Virus Disco</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Dancing particles bounce against two walls." role="img">
      <g class={{mature}}>
        {#each Array.from({length:9},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i%3*213-214)+' '+(Math.floor(i/3)*177-178)+') scale('+(.85+.15*Math.sin(i))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><circle r="81" fill={ink[1+i%3]}/>{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30.0)+' 0 0)'}><rect x="-6" y="-101" width="11" height="42" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="0" r="42" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Dancing particles bounce against two walls.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(64.8% 0.217 31.8); --paper: oklch(26.7% 0.031 304.4); --ink: oklch(98.5% 0.043 120.0); --spot: oklch(86.6% 0.229 132.1); --shade: oklch(73.1% 0.208 336.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(90deg,var(--shade) 16%,transparent 16% 84%,var(--light) 84%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scaleX(.52) rotate(35deg)}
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
    @keyframes live {to{transform:scale(.71) rotate(-91deg)}}
  }
  
</style>

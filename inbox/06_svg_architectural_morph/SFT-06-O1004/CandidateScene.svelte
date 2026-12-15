<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let mature = $state(false);
  const action = ['Divide', 'Fuse'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 04</small><h1>Cell Atlas</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Membranes gather around a wandering nucleus." role="img">
      <g class={{mature}}>
        {#each Array.from({length:54},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i%9*64-253)+' '+(Math.floor(i/9)*76-191+12*Math.sin(i))+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><circle r={25+i%12} fill={ink[i%4]} fill-opacity=".32" stroke={ink[i%4]} stroke-width="2"/><circle cx="-8" cy="7" r="10" fill="var(--light)" stroke="none" stroke-width="0"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Membranes gather around a wandering nucleus.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(73.0% 0.167 29.1); --paper: oklch(24.5% 0.043 230.7); --ink: oklch(88.1% 0.093 197.3); --spot: oklch(92.4% 0.172 126.1); --shade: oklch(46.4% 0.080 225.5);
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
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:repeating-linear-gradient(21deg,transparent 0 22px,var(--shade) 22px 23px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(33deg) scale(1.32)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"name detail" "art art" "switch switch";grid-template-columns:58fr 42fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    button{justify-self:center;min-width:20vw}
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.57s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:translate(21px,-27px) scale(.62)}}
  }
  div{border-radius:50%}
</style>

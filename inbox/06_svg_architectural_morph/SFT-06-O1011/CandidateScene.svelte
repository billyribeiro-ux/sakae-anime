<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let mature = $state(false);
  const action = ['Swarm', 'Settle'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 11</small><h1>Amber Hive</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A wall of wax tunnels harbours a swarm." role="img">
      <g class={{mature}}>
        {#each Array.from({length:48},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i%8*84-301+(Math.floor(i/8)%2)*42)+' '+(Math.floor(i/8)*73-181)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 -47L41 -23V23L0 47L-41 23V-23Z" stroke="var(--paper)" stroke-width="6" fill={ink[i%4]}/><circle cx="0" cy="0" r="22" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A wall of wax tunnels harbours a swarm.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(46.6% 0.065 55.8); --paper: oklch(27.0% 0.028 56.8); --ink: oklch(94.9% 0.086 99.2); --spot: oklch(75.6% 0.139 70.5); --shade: oklch(59.5% 0.139 53.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(26deg,var(--shade),transparent 38%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scale(1.56) rotate(-29deg)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"art name" "art detail" "art switch";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 2.34s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:scale(.72) rotate(27deg)}}
  }
  
</style>

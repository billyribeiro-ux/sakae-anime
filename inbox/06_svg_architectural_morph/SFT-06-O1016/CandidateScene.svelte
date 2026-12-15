<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let mature = $state(false);
  const action = ['Sprout', 'Dormant'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 16</small><h1>Fungi Noir</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Beneath dark trees a lunar colony appears." role="img">
      <g class={{mature}}>
        {#each Array.from({length:14},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*46-294)+' '+(i*113%242-125)+') scale('+(1+.3*Math.cos(i*3))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q-51 133 1 231" fill="none" stroke="var(--shade)" stroke-width="14" /><path d="M-56 0Q0 -112 56 0Z" fill={ink[i%4]}/><ellipse cx="0" cy="0" rx="56" ry="8" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Beneath dark trees a lunar colony appears.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(92.5% 0.132 99.2); --paper: oklch(20.5% 0.046 274.2); --ink: oklch(95.0% 0.057 103.1); --spot: oklch(74.1% 0.138 22.0); --shade: oklch(55.0% 0.094 5.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"detail detail" "art art" "name switch";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(to top,var(--shade) 0%,transparent 41%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scale(1.29) translateY(57px)}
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
    @keyframes live {to{transform:scaleY(1.23) rotate(-14deg)}}
  }
  div{border-radius:50% 50% 0 0}
</style>

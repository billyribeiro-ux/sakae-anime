<script lang="ts">
  import '@fontsource-variable/fraunces';
  let mature = $state(false);
  const action = ['Uncurl', 'Twist'];

  
</script>

<main>
  <header><small>Field series / 13</small><h1>Helix Garden</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A pair of climbing vines shares one spine." role="img">
      <g class={{mature}}>
        {#each Array.from({length:27},(_,i)=>i) as i (i)}
          <g transform={'translate('+(109*Math.sin(i*.39))+' '+(i*16-163)+') scale('+(1-.18*Math.sin(i))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 11L-61 -24" fill="none" stroke="var(--ink)" stroke-width="4" /><path d="M0 0Q-46 -36 0 -72Q46 -36 0 0Z" fill="var(--spot)" stroke="var(--paper)" stroke-width="2" /><path d="M0 0V-66" fill="none" stroke="var(--paper)" stroke-width="1.8" /></g>
          </g>
        {/each}{#each Array.from({length:27},(_,i)=>i) as i (i)}
          <g transform={'translate('+(-109*Math.sin(i*.39))+' '+(i*16-163)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q-52 -32 0 -64Q52 -32 0 0Z" fill="var(--shade)" stroke="var(--paper)" stroke-width="2" /><path d="M0 0V-58" fill="none" stroke="var(--paper)" stroke-width="1.8" /></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A pair of climbing vines shares one spine.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(94.1% 0.042 79.0); --paper: oklch(29.7% 0.058 150.4); --ink: oklch(95.2% 0.034 92.3); --spot: oklch(83.6% 0.154 126.5); --shade: oklch(79.3% 0.141 59.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"art art" "name name" "detail switch";grid-template-rows:1fr auto auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:repeating-linear-gradient(90deg,transparent 0 64px, color-mix(in oklch,var(--spot) 26%,transparent) 64px 65px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(68deg) scale(1.19)}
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
    .bud {transform-origin:0 0;animation:live 3.16s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(-43deg)}}
  }
  
</style>

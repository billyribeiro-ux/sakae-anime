<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let mature = $state(false);
  const action = ['Ebb', 'Flow'];

  
</script>

<main>
  <header><small>Field series / 12</small><h1>River Script</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Silver fry dart through rows of river grass." role="img">
      <g class={{mature}}>
        {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*57)+')'}><path d="M-330 -236Q-132 -172 0 -235T360 -220" fill="none" stroke="var(--light)" stroke-width="3" /></g>
        {/each}{#each Array.from({length:43},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*146%462-236)+' '+(i*291%361-189)+') scale('+(.6+.45*Math.sin(i))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M-41 0Q-10 -16 26 -1L41 -16V16L26 0Q-10 16 -41 0" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="-15" cy="-1" r="4" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Silver fry dart through rows of river grass.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(64.9% 0.049 182.2); --paper: oklch(90.2% 0.024 117.1); --ink: oklch(36.0% 0.051 212.9); --spot: oklch(48.3% 0.147 37.2); --shade: oklch(69.3% 0.056 96.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"detail detail" "art art" "name switch";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade) 20%,transparent 63%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:skewY(27deg) translateX(66px)}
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
    @keyframes live {to{transform:rotate(-47deg) translateX(-76px)}}
  }
  div{border-radius:100% 0 100% 0 / 30% 0 30% 0}
</style>

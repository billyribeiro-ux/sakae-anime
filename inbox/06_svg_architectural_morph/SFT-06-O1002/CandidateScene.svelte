<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let mature = $state(false);
  const action = ['Thicken', 'Thin'];

  
</script>

<main>
  <header><small>Field series / 02</small><h1>Bamboo Echo</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Leaf pairs unfold on the far side of the mist." role="img">
      <g class={{mature}}>
        <circle cx="43" cy="-24" r="173" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:26},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*79%470-235)+' '+(234-i*193%390)+') scale('+(.6+i%5*.14)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q-40 -43 0 -86Q40 -43 0 0Z" fill="var(--ink)" stroke="var(--paper)" stroke-width="2" /><path d="M0 0V-80" fill="none" stroke="var(--paper)" stroke-width="1.8" /><g transform="rotate(62)"><path d="M0 0Q-30 -37 0 -74Q30 -37 0 0Z" fill="var(--shade)" stroke="var(--paper)" stroke-width="2" /><path d="M0 0V-68" fill="none" stroke="var(--paper)" stroke-width="1.8" /></g></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Leaf pairs unfold on the far side of the mist.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(65.8% 0.095 90.0); --paper: oklch(93.7% 0.025 91.6); --ink: oklch(28.1% 0.030 181.6); --spot: oklch(57.2% 0.161 36.6); --shade: oklch(57.9% 0.037 158.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name name" "art art" "switch detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:repeating-linear-gradient(90deg,transparent 0 52px,var(--shade) 52px 54px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scale(1.58) translateY(58px)}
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
    @keyframes live {to{transform:rotate(21deg) scale(1.19)}}
  }
  
</style>

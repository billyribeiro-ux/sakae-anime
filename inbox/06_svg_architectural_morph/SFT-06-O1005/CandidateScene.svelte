<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let mature = $state(false);
  const action = ['School', 'Scatter'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 05</small><h1>Chroma Koi</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Luminous tails gather in a circulating shoal." role="img">
      <g class={{mature}}>
        {#each Array.from({length:34},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(i*137)+') translate('+(0)+' '+(50+7*i)+') scale('+(.7+i%4*.16)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M-43 1Q-20 -24 36 0L53 -19V16L36 0Q-21 29 -43 1" fill={ink[i%4]}/><circle cx="-21" cy="-2" r="4" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Luminous tails gather in a circulating shoal.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(80.4% 0.146 73.5); --paper: oklch(16.9% 0.066 289.9); --ink: oklch(93.1% 0.035 24.4); --spot: oklch(80.9% 0.121 229.3); --shade: oklch(66.5% 0.200 347.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"art art" "name name" "detail switch";grid-template-rows:1fr auto auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:conic-gradient(from 95deg,var(--paper),var(--shade),transparent 40%,var(--paper))}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(130deg) scale(1.4)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"switch art" "name art" "detail art";grid-template-columns:30fr 70fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.98s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(27deg) translateX(39px)}}
  }
  
</style>

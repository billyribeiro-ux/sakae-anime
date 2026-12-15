<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let mature = $state(false);
  const action = ['Descend', 'Surface'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 21</small><h1>Root Vault</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="An underground forest threads a buried vault." role="img">
      <g class={{mature}}>
        <rect x="-193" y="-192" width="386" height="358" rx="183" fill="var(--shade)" stroke="none" stroke-width="0" />{#each Array.from({length:24},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(i*5.35+118)+') translate('+(0)+' '+(-21)+') scale('+(.91+.41*Math.sin(i))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q-7 -54 11 -96T4 -192" stroke={ink[i%4]} stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="4" cy="-192" r={6+i%9} fill={ink[(i+1)%4]}/></g>
          </g>
        {/each}<path d="M-211 -79H208" fill="none" stroke="var(--ink)" stroke-width="21" />
      </g>
    </svg>
  </div>
  <p>An underground forest threads a buried vault.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(86.2% 0.078 92.9); --paper: oklch(27.4% 0.013 107.2); --ink: oklch(95.9% 0.049 99.6); --spot: oklch(69.3% 0.121 62.6); --shade: oklch(49.6% 0.027 93.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"art art" "name name" "detail switch";grid-template-rows:1fr auto auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:repeating-linear-gradient(var(--paper) 0 41px,var(--shade) 41px 42px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:translateY(-89px) scale(1.16)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"art detail" "art name" "art switch";grid-template-columns:73fr 27fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 2.34s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(-13deg) scaleY(1.47)}}
  }
  
</style>

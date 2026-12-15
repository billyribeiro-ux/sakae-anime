<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let mature = $state(false);
  const action = ['Branch', 'Retract'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 01</small><h1>Bronze Reef</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A coral fan settles on a drowned column." role="img">
      <g class={{mature}}>
        {#each Array.from({length:41},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(i*3.75-75)+') translate('+(0)+' '+(-18)+') scale('+(.81+.24*Math.sin(i*9))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q-7 -54 11 -96T4 -192" stroke={ink[i%4]} stroke-width="5" fill="none" stroke-linecap="round"/><circle cx="4" cy="-192" r={6+i%9} fill={ink[(i+1)%4]}/></g>
          </g>
        {/each}<rect x="-104" y="0" width="208" height="41" rx="4" fill="var(--spot)" stroke="none" stroke-width="0" />{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*23)+' '+(j*0)+')'}><rect x="-86" y="40" width="14" height="161" rx="7" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<rect x="-111" y="197" width="222" height="22" rx="8" fill="var(--spot)" stroke="none" stroke-width="0" />
      </g>
    </svg>
  </div>
  <p>A coral fan settles on a drowned column.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(70.7% 0.166 36.6); --paper: oklch(26.1% 0.024 191.3); --ink: oklch(94.9% 0.022 80.7); --spot: oklch(82.2% 0.086 68.5); --shade: oklch(52.2% 0.058 66.0);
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
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(0deg,var(--shade),transparent 17%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:translateY(70px) scale(1.42)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"name art" "detail art" "switch art";grid-template-columns:29fr 71fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 2.34s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(-9deg) scaleY(1.19)}}
  }
  div{border:1px solid var(--shade);border-radius:48% 48% 0 0}
</style>

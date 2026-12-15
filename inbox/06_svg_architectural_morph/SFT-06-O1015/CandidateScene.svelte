<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let mature = $state(false);
  const action = ['Contract', 'Expand'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 15</small><h1>Iris Lake</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Living filaments form a watchful iris." role="img">
      <g class={{mature}}>
        {#each Array.from({length:122},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(2.951*i)+') translate('+(0)+' '+(0)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><ellipse cx="0" cy="-153" rx="16" ry={65+38*Math.cos(i*4)} fill={ink[i%4]} stroke="var(--paper)" stroke-width="1"/></g>
          </g>
        {/each}<circle cx="0" cy="0" r="97" fill="var(--paper)" stroke="none" stroke-width="0"/><circle cx="42" cy="-37" r="27" fill="var(--light)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </div>
  <p>Living filaments form a watchful iris.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(97.2% 0.019 338.7); --paper: oklch(20.7% 0.087 286.6); --ink: oklch(97.7% 0.073 108.5); --spot: oklch(84.7% 0.136 207.5); --shade: oklch(55.1% 0.251 307.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name switch" "art art" "detail detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(25deg,var(--spot),var(--shade) 53%,var(--light))}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(63deg) scale(.68)}
  button {grid-area:switch;align-self:center;min-height:7dvh;font-size:clamp(.95rem,1.5vw,1.6rem);padding:.25em}
  button[aria-pressed=true] {background:var(--ink);color:var(--paper)}
  p {grid-area:detail;align-self:center;margin:0;text-wrap:balance;font:500 clamp(1rem,2.4vw,2.3rem)/1.18 system-ui}
  @media(min-width:970px) {
    main {grid-template-areas:"name art" "detail art" "switch art";grid-template-columns:29fr 71fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(5vw,10dvh)}
    
  }
  @media(prefers-reduced-motion:no-preference){
    svg>g {transition:transform 1.28s cubic-bezier(.22,.7,.31,1)}
    .bud {transform-origin:0 0;animation:live 3.98s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:translateY(-31px) rotate(7deg)}}
  }
  div{border-radius:90% 0}
</style>

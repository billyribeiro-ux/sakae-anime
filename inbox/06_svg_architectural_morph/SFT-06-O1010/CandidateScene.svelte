<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let mature = $state(false);
  const action = ['Shiver', 'Rest'];
  const ink = ['var(--ink)','var(--spot)','var(--shade)','var(--light)'];
  
</script>

<main>
  <header><small>Field series / 10</small><h1>Glass Cilia</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A liquid sphere grows crystalline hairs." role="img">
      <g class={{mature}}>
        {#each Array.from({length:99},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(3.636*i)+') translate('+(0)+' '+(-123)+') scale('+(.91+.2*Math.cos(i))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0L0 -122L18 -158" fill="none" stroke="var(--ink)" stroke-width="3" /><circle r="9" fill={ink[i%4]}/></g>
          </g>
        {/each}<circle cx="0" cy="0" r="121" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-21" cy="-28" r="77" fill="var(--light)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </div>
  <p>A liquid sphere grows crystalline hairs.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(98.1% 0.042 99.8); --paper: oklch(19.4% 0.039 264.9); --ink: oklch(86.6% 0.083 229.5); --spot: oklch(54.8% 0.187 277.9); --shade: oklch(40.3% 0.087 272.8);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name name" "art art" "switch detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:radial-gradient(circle,var(--shade),transparent 60%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scale(.68) rotate(74deg)}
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
    @keyframes live {to{transform:skewX(-19deg) translateX(-16px)}}
  }
  
</style>

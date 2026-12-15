<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let mature = $state(false);
  const action = ['Rouse', 'Roost'];

  
</script>

<main>
  <header><small>Field series / 06</small><h1>Blood Moon</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A colony of fruit bats crosses the moon." role="img">
      <g class={{mature}}>
        <circle cx="0" cy="11" r="221" fill="var(--spot)" stroke="none" stroke-width="0"/>{#each Array.from({length:31},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*169%458-218)+' '+((i*67%266)-158+73*Math.sin(i))+') scale('+(.43+i%5*.24)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M-63 -27Q-36 -37 0 -5Q46 -48 63 -21Q35 -26 0 31Q-33 -21 -63 -27Z" fill="var(--paper)" stroke="var(--light)" stroke-width="1.5" /></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>A colony of fruit bats crosses the moon.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(81.4% 0.107 69.9); --paper: oklch(19.2% 0.047 304.4); --ink: oklch(91.3% 0.033 63.0); --spot: oklch(62.2% 0.192 30.9); --shade: oklch(31.8% 0.073 324.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name name" "art art" "switch detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(29deg,var(--shade) 13%,transparent 13%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(17deg) translate(-113px,-74px)}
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
    @keyframes live {to{transform:translateX(-37px) scaleY(.56)}}
  }
  
</style>

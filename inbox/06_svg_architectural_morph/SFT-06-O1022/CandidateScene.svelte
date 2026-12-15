<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let mature = $state(false);
  const action = ['Bloom', 'Close'];

  
</script>

<main>
  <header><small>Field series / 22</small><h1>Dawn Poppies</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="Paper poppies brighten the morning frost." role="img">
      <g class={{mature}}>
        {#each Array.from({length:10},(_,i)=>i) as i (i)}
          <g transform={'translate('+(i*62-270)+' '+(i*233%263-147)+') scale('+(.7+i%4*.15)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><path d="M0 0Q105 112 -32 327" fill="none" stroke="var(--ink)" stroke-width="4" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><ellipse cx="0" cy="-47" rx="36" ry="47" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}<circle cx="0" cy="0" r="27" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
          </g>
        {/each}
      </g>
    </svg>
  </div>
  <p>Paper poppies brighten the morning frost.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(95.4% 0.046 83.3); --paper: oklch(92.1% 0.016 64.7); --ink: oklch(28.5% 0.007 48.5); --spot: oklch(55.5% 0.184 31.6); --shade: oklch(65.3% 0.042 50.5);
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
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:linear-gradient(146deg,transparent 66%,var(--shade) 66%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:scale(1.49) translateY(46px)}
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
    .bud {transform-origin:0 0;animation:live 2.75s ease-in-out alternate infinite;animation-delay:var(--delay)}
    @keyframes live {to{transform:rotate(21deg)}}
  }
  
</style>

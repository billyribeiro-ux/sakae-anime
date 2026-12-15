<script lang="ts">
  import '@fontsource-variable/newsreader';
  let mature = $state(false);
  const action = ['Open', 'Close'];

  
</script>

<main>
  <header><small>Field series / 18</small><h1>Anemone Plate</h1></header>
  <div>
    <svg viewBox="-350 -310 700 620" aria-label="A sea anemone curls into porcelain." role="img">
      <g class={{mature}}>
        {#each Array.from({length:32},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(11.25*i)+') translate('+(0)+' '+(-76)+') scale('+(.8+.27*Math.sin(i*2))+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><ellipse cx="0" cy="-92.5" rx="17" ry="92.5" fill="var(--shade)" stroke="var(--paper)" stroke-width="3"/></g>
          </g>
        {/each}{#each Array.from({length:13},(_,i)=>i) as i (i)}
          <g transform={'rotate('+(27.692*i)+') translate('+(0)+' '+(0)+') scale('+(1)+')'} style:--delay={-(i*.137%3)+'s'}>
            <g class="bud"><ellipse cx="0" cy="-69.5" rx="28" ry="69.5" fill="var(--spot)" stroke="var(--paper)" stroke-width="3"/></g>
          </g>
        {/each}<circle cx="0" cy="0" r="43" fill="var(--light)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </div>
  <p>A sea anemone curls into porcelain.</p>
  <button aria-pressed={mature} onclick={()=>mature=!mature}>{action[+mature]}</button>
</main>

<style>
  main { --light:oklch(84.4% 0.123 78.8); --paper: oklch(92.0% 0.025 69.4); --ink: oklch(29.1% 0.026 187.9); --spot: oklch(51.9% 0.133 33.3); --shade: oklch(54.1% 0.044 223.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;padding:4dvh 5vw;gap:2.5dvh 3vw;overflow:clip;grid-template-areas:"name name" "art art" "switch detail";grid-template-rows:auto 1fr auto;grid-template-columns:1.1fr 1fr}
  header {grid-area:name;align-self:center}
  h1 {font-size:clamp(1.74rem,7.6vw,4.2rem);line-height:1;letter-spacing:-.042em;margin:.19em 0 0}
  small {font:600 clamp(.8rem,1.25vw,1.6rem) system-ui;text-transform:uppercase;letter-spacing:.09em}
  div {grid-area:art;position:relative;min-height:0;overflow:hidden;background:repeating-radial-gradient(var(--paper) 0 32px,var(--ink) 33px 34px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  svg>g {transform-origin:0 0}
  .mature {transform:rotate(63deg) scale(1.32)}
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
    @keyframes live {to{transform:rotate(-23deg) scaleY(.79)}}
  }
  div{border-radius:50%}
</style>

<script lang="ts">
  import '@fontsource-variable/unbounded';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Heavy type</small><h1>Drop</h1></header>
  <figure>
    <svg role="img" aria-label="Drop in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:27},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*13.333)+' 0 0)'}><ellipse cx="0" cy="0" rx="279" ry="57" fill="none" stroke="var(--shade)" stroke-width="16"/></g>
        {/each}
      {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*232)+' '+(j*0)+')'}><rect x="-321" y="-221" width="192" height="439" rx="3" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="ink"><text x="-72" y="-20" text-anchor="middle" textLength="397" lengthAdjust="spacingAndGlyphs" font-size="203" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 -72 -20)" >DR</text></g><g class="ink"><text x="83" y="183" text-anchor="middle" textLength="414" lengthAdjust="spacingAndGlyphs" font-size="198" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 83 183)" >OP</text></g>
    </svg>
  </figure>
  <p>Two syllables of ink land on separate beats.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1120 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(79.9% 0.164 197.0); --paper: oklch(72.3% 0.234 358.5); --ink: oklch(23.5% 0.022 257.5); --spot: oklch(97.0% 0.035 51.3); --shade: oklch(35.1% 0.112 277.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;padding:4dvh 4vw;overflow:clip;display:grid;grid-template-areas:"line button" "sheet sheet" "title title";grid-template-columns:1.4fr 1fr;grid-template-rows:auto 1fr auto;gap:2.6dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:600 clamp(.8rem,1.25vw,1.7rem)/1.3 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.88rem,7vw,5rem);line-height:1;letter-spacing:-.04em;margin:.1em 0 0}
  button {grid-area:button;padding:.4em;min-height:7dvh;font-size:clamp(1rem,1.42vw,1.5rem);align-self:center}
  p {grid-area:line;align-self:center;font:500 clamp(1rem,2.3vw,2.1rem)/1.14 system-ui;text-wrap:balance;margin:0}
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:var(--spot)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:scaleY(calc(.74 + .38 * var(--ink-C1x1120)));font-weight:calc(311 + 521 * var(--ink-C1x1120))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"line sheet" "title sheet" "button sheet";grid-template-columns:32fr 68fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 3.29s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1120:0} to{--ink-C1x1120:1}}
  }
  
  figure{background:var(--ink);border-radius:50%}svg{rotate:19deg;scale:0.81}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{background:repeating-linear-gradient(19deg,var(--shade) 0 56px,var(--ink) 56px 91px);border-radius:0 50%}svg{scale:.68}}
 @media(min-width:940px){main{grid-template-areas:"title line button" "sheet sheet sheet";grid-template-columns:28fr 49fr 23fr;grid-template-rows:auto 1fr}}
</style>

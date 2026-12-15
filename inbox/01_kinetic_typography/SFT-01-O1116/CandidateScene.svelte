<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Silent film</small><h1>Wake</h1></header>
  <figure>
    <svg role="img" aria-label="Wake in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*29)+' '+(j*-9)+')'}><ellipse cx="0" cy="0" rx="151" ry="234" fill="none" stroke="var(--ink)" stroke-width="6"/></g>
        {/each}
      <circle cx="-99" cy="-31" r="194" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="ink">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 51)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--shade)" stroke-width="9" /></g></g>
        {/each}</g><g class="ink"><text x="0" y="94" text-anchor="middle" textLength="559" lengthAdjust="spacingAndGlyphs" font-size="251" fill="var(--ink)" stroke="var(--paper)" stroke-width="9" transform="rotate(8 0 94)" >Wake</text></g>
    </svg>
  </figure>
  <p>The title drifts beyond the moon.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1116 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(89.6% 0.118 95.7); --paper: oklch(17.6% 0.043 21.9); --ink: oklch(88.6% 0.098 86.8); --spot: oklch(61.8% 0.208 45.2); --shade: oklch(41.8% 0.095 64.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;padding:4dvh 4vw;overflow:clip;display:grid;grid-template-areas:"title title" "sheet sheet" "line button";grid-template-columns:1.4fr 1fr;grid-template-rows:auto 1fr auto;gap:2.6dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:600 clamp(.8rem,1.25vw,1.7rem)/1.3 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.88rem,7vw,5rem);line-height:1;letter-spacing:-.04em;margin:.1em 0 0}
  button {grid-area:button;padding:.4em;min-height:7dvh;font-size:clamp(1rem,1.42vw,1.5rem);align-self:center}
  p {grid-area:line;align-self:center;font:500 clamp(1rem,2.3vw,2.1rem)/1.14 system-ui;text-wrap:balance;margin:0}
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(0deg,var(--paper) 80%,var(--shade) 80%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:translateX(calc(63px * var(--ink-C1x1116)));font-weight:calc(311 + 521 * var(--ink-C1x1116))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"sheet sheet" "line title" "button title";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.37s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1116:0} to{--ink-C1x1116:1}}
  }
  
  figure{background:linear-gradient(35deg,var(--spot) 28%,transparent 28%);}svg{rotate:-19deg;scale:0.8}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{background:repeating-linear-gradient(120deg,var(--shade) 0 45px,var(--paper) 45px 81px);clip-path:polygon(0 10%,100% 0,100% 100%,0 87%)}}
 @media(min-width:940px){main{grid-template-areas:"title sheet" "line sheet" "button sheet";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto}}
</style>

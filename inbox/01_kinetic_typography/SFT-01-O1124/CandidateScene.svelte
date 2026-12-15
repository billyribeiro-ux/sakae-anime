<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Oscillator</small><h1>Echo</h1></header>
  <figure>
    <svg role="img" aria-label="Echo in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <g class="ink">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*4)+' '+(j*-13)+')'}><text x="0" y="83" text-anchor="middle" textLength="523" lengthAdjust="spacingAndGlyphs" font-size="241" fill="none" stroke="var(--spot)" stroke-width="4" transform="rotate(0 0 83)" >ECHO</text></g>
        {/each}</g><g class="ink"><text x="0" y="80" text-anchor="middle" textLength="582" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 80)" >ECHO</text></g>
    </svg>
  </figure>
  <p>The word repeats at the edge of hearing.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1124 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(60.7% 0.203 279.4); --paper: oklch(20.4% 0.051 272.5); --ink: oklch(94.7% 0.035 275.3); --spot: oklch(74.2% 0.144 277.2); --shade: oklch(60.8% 0.173 276.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {height:100dvh;box-sizing:border-box;padding:4dvh 4vw;overflow:clip;display:grid;grid-template-areas:"title button" "sheet sheet" "line line";grid-template-columns:1.4fr 1fr;grid-template-rows:auto 1fr auto;gap:2.6dvh 3vw}
  header {grid-area:title;align-self:center}
  small {font:600 clamp(.8rem,1.25vw,1.7rem)/1.3 system-ui;letter-spacing:.12em;text-transform:uppercase}
  h1 {font-size:clamp(1.88rem,7vw,5rem);line-height:1;letter-spacing:-.04em;margin:.1em 0 0}
  button {grid-area:button;padding:.4em;min-height:7dvh;font-size:clamp(1rem,1.42vw,1.5rem);align-self:center}
  p {grid-area:line;align-self:center;font:500 clamp(1rem,2.3vw,2.1rem)/1.14 system-ui;text-wrap:balance;margin:0}
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(110deg,var(--shade),transparent 61%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:skewY(calc(-13deg * var(--ink-C1x1124)));font-weight:calc(311 + 521 * var(--ink-C1x1124))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"title sheet" "button sheet" "line sheet";grid-template-columns:30fr 70fr;grid-template-rows:auto auto 1fr;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 3.06s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1124:0} to{--ink-C1x1124:1}}
  }
  
@media(min-width:940px){main{grid-template-areas:"line title button" "sheet sheet sheet";grid-template-rows:auto 1fr;grid-template-columns:40fr 36fr 24fr} figure{background:repeating-linear-gradient(154deg,var(--shade) 0 36px,var(--paper) 36px 52px);border-radius:50% 50% 0 0} svg{rotate:11deg;scale:.72}}
</style>

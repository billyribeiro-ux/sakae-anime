<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Air pressure</small><h1>Mach</h1></header>
  <figure>
    <svg role="img" aria-label="Mach in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:99},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--shade)"/>
        {/each}<rect x="-324" y="-149" width="649" height="313" rx="99" fill="var(--paper)" stroke="none" stroke-width="0" />
      {#each Array.from({length:47},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*7.66)+' 0 0)'}><rect x="-5" y="-222" width="8" height="68" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="ink"><text x="0" y="80" text-anchor="middle" textLength="582" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 80)" >MACH</text></g><rect x="-239" y="141" width="480" height="5" rx="0" fill="var(--light)" stroke="none" stroke-width="0" />
    </svg>
  </figure>
  <p>Air pressure crowds the letters into a dial.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1102 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(60.7% 0.258 265.4); --paper: oklch(96.4% 0.049 71.8); --ink: oklch(27.4% 0.095 248.2); --spot: oklch(49.2% 0.260 249.1); --shade: oklch(71.3% 0.258 29.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(0deg,var(--shade),transparent 48%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:scaleX(calc(.67 + .39 * var(--ink-C1x1102)));font-weight:calc(311 + 521 * var(--ink-C1x1102))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"sheet sheet" "line title" "button title";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.60s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1102:0} to{--ink-C1x1102:1}}
  }
  
  figure{background:linear-gradient(22deg,var(--paper) 43%,var(--spot) 43%);border-radius:0 35% 0 35%}svg{rotate:-13deg;scale:0.89}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{border-radius:50%}svg{scale:.86 .49}}
 @media(min-width:940px){main{grid-template-areas:"sheet title" "sheet button" "sheet line";grid-template-columns:68fr 32fr;grid-template-rows:30fr 20fr 50fr}}
</style>

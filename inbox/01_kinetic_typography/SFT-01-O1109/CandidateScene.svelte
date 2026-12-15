<script lang="ts">
  import '@fontsource-variable/archivo';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Swiss plate</small><h1>Press</h1></header>
  <figure>
    <svg role="img" aria-label="Press in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <circle cx="0" cy="0" r="239" fill="var(--paper)" stroke="none" stroke-width="0"/>
      <g class="ink">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*88)+' '+(j*0)+')'}><rect x="-450" y="-340" width="44" height="713" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g><g class="ink"><text x="-134" y="164" text-anchor="middle" textLength="273" lengthAdjust="spacingAndGlyphs" font-size="443" fill="var(--ink)" stroke="var(--paper)" stroke-width="5" transform="rotate(0 -134 164)" >P</text></g><g class="ink"><text x="132" y="184" text-anchor="middle" textLength="278" lengthAdjust="spacingAndGlyphs" font-size="218" fill="var(--paper)" stroke="var(--ink)" stroke-width="11" transform="rotate(-4 132 184)" >RESS</text></g>
    </svg>
  </figure>
  <p>Weight moves from one metal block to another.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1109 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(90.4% 0.079 50.0); --paper: oklch(96.8% 0.023 128.3); --ink: oklch(29.2% 0.006 91.1); --spot: oklch(53.2% 0.214 298.3); --shade: oklch(72.6% 0.212 69.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:scaleX(calc(.67 + .39 * var(--ink-C1x1109)));font-weight:calc(311 + 521 * var(--ink-C1x1109))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"sheet sheet" "line title" "button title";grid-template-columns:1fr 1fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 3.06s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1109:0} to{--ink-C1x1109:1}}
  }
  
  figure{background:var(--paper);border:9px double var(--ink);clip-path:polygon(0 23%,100% 0,100% 74%,0 100%)}svg{rotate:-17deg;scale:0.8}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}svg{scale:.73 .52}figure{background:repeating-radial-gradient(circle,var(--paper) 0 36px,var(--shade) 36px 39px)}}
 @media(min-width:940px){main{grid-template-areas:"sheet title" "sheet button" "sheet line";grid-template-columns:68fr 32fr;grid-template-rows:30fr 20fr 50fr}}
</style>

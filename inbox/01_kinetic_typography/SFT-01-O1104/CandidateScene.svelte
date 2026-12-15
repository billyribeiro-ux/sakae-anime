<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Chromatic overlap</small><h1>Glaze</h1></header>
  <figure>
    <svg role="img" aria-label="Glaze in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="ink"><text x="-9" y="85" text-anchor="middle" textLength="561" lengthAdjust="spacingAndGlyphs" font-size="246" fill="var(--spot)" stroke="none" stroke-width="0" transform="rotate(-9 -9 85)" >GLAZE</text></g><g class="ink"><text x="9" y="108" text-anchor="middle" textLength="561" lengthAdjust="spacingAndGlyphs" font-size="234" fill="var(--shade)" stroke="none" stroke-width="0" transform="rotate(11 9 108)" >GLAZE</text></g><g class="ink"><text x="0" y="76" text-anchor="middle" textLength="582" lengthAdjust="spacingAndGlyphs" font-size="246" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 76)" >GLAZE</text></g>
    </svg>
  </figure>
  <p>Three inks drift across the same glass.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1104 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(88.1% 0.104 158.3); --paper: oklch(19.2% 0.042 199.4); --ink: oklch(90.0% 0.034 282.1); --spot: oklch(70.1% 0.172 308.8); --shade: oklch(56.1% 0.184 247.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(126deg,var(--paper) 50%,var(--light) 50%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:skewX(calc(17deg * var(--ink-C1x1104)));font-weight:calc(311 + 521 * var(--ink-C1x1104))}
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
    @keyframes pull {from{--ink-C1x1104:0} to{--ink-C1x1104:1}}
  }
  
  figure{background:var(--shade);border-radius:14rem 0 14rem 0}svg{rotate:12deg;scale:0.81}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{border-radius:0}svg{rotate:90deg;scale:1.43 .55}}
 @media(min-width:940px){main{grid-template-areas:"title line button" "sheet sheet sheet";grid-template-columns:28fr 49fr 23fr;grid-template-rows:auto 1fr}}
</style>

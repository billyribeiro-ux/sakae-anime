<script lang="ts">
  import '@fontsource-variable/fraunces';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Leaf margins</small><h1>Stem</h1></header>
  <figure>
    <svg role="img" aria-label="Stem in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <g class="ink">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*81)+' '+(j*0)+')'}><ellipse cx="-241" cy="4" rx="45" ry="191" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g><g class="ink"><text x="-209" y="67" text-anchor="middle" textLength="128" lengthAdjust="spacingAndGlyphs" font-size="217" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(11 -209 67)" >S</text></g><g class="ink"><text x="-84" y="147" text-anchor="middle" textLength="108" lengthAdjust="spacingAndGlyphs" font-size="247" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(-3 -84 147)" >t</text></g><g class="ink"><text x="49" y="46" text-anchor="middle" textLength="127" lengthAdjust="spacingAndGlyphs" font-size="232" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(13 49 46)" >e</text></g><g class="ink"><text x="218" y="112" text-anchor="middle" textLength="185" lengthAdjust="spacingAndGlyphs" font-size="206" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(1 218 112)" >m</text></g>
    <text x="-272" y="-65" text-anchor="middle" textLength="117" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--spot)" stroke="var(--ink)" stroke-width="3" transform="rotate(0 -272 -65)" >S</text></svg>
  </figure>
  <p>A line of type climbs across the leaves.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1123 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(80.0% 0.093 325.6); --paper: oklch(19.8% 0.050 268.8); --ink: oklch(92.5% 0.018 13.5); --spot: oklch(74.8% 0.108 332.4); --shade: oklch(67.0% 0.107 258.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:translateY(calc(-58px * var(--ink-C1x1123)));font-weight:calc(311 + 521 * var(--ink-C1x1123))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"title title button" "sheet sheet sheet" "line line line";grid-template-columns:1fr 1fr 24vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.83s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1123:0} to{--ink-C1x1123:1}}
  }
  
@media(min-width:940px){main{grid-template-areas:"sheet title" "sheet line" "sheet button";grid-template-rows:1fr auto auto;grid-template-columns:68fr 32fr}figure{background:repeating-radial-gradient(ellipse,var(--paper) 0 42px,var(--shade) 42px 47px);clip-path:ellipse(48% 43%)}svg{rotate:-25deg;scale:.82}}
figure{background:var(--spot);border-radius:0 72% 0 0}svg{rotate:11deg} main{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px) var(--paper)}
@media(max-width:939px){main{background:var(--paper);border-bottom:7dvh solid var(--shade)}figure{border-radius:0 0 0 55%;background:repeating-linear-gradient(121deg,var(--spot) 0 26px,var(--paper) 26px 33px)}svg{rotate:-12deg;scale:.88}}
</style>

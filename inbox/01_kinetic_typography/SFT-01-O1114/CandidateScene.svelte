<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Keystone</small><h1>Arch</h1></header>
  <figure>
    <svg role="img" aria-label="Arch in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
      {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*204)+' '+(j*0)+')'}><rect x="-288" y="-235" width="167" height="511" rx="85" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="ink"><rect x="-236" y="-141" width="476" height="343" rx="165" fill="var(--paper)" stroke="none" stroke-width="0" /></g><g class="ink"><text x="0" y="80" text-anchor="middle" textLength="582" lengthAdjust="spacingAndGlyphs" font-size="216" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 80)" >ARCH</text></g>
    </svg>
  </figure>
  <p>A printed arch turns on its axis.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1114 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(84.4% 0.143 98.8); --paper: oklch(93.6% 0.036 105.3); --ink: oklch(34.0% 0.020 90.9); --spot: oklch(57.3% 0.092 98.9); --shade: oklch(65.3% 0.036 95.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:rotateY(calc(46deg * var(--ink-C1x1114)));font-weight:calc(311 + 521 * var(--ink-C1x1114))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"sheet title" "sheet line" "sheet button";grid-template-columns:69fr 31fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 3.06s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1114:0} to{--ink-C1x1114:1}}
  }
  
  figure{background:var(--paper);border-radius:50% 50% 0 0}svg{rotate:10deg;scale:0.74}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}}
 @media(min-width:940px){main{grid-template-areas:"title line button" "sheet sheet sheet";grid-template-columns:28fr 49fr 23fr;grid-template-rows:auto 1fr}}
</style>

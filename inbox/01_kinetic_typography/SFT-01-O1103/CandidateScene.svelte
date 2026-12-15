<script lang="ts">
  import '@fontsource-variable/fraunces';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Garden lettering</small><h1>Peony</h1></header>
  <figure>
    <svg role="img" aria-label="Peony in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <circle cx="9" cy="0" r="205" fill="var(--light)" stroke="none" stroke-width="0"/>
      <g class="ink">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*32.727)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--shade)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g><circle cx="0" cy="0" r="123" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="ink"><text x="-11" y="74" text-anchor="middle" textLength="549" lengthAdjust="spacingAndGlyphs" font-size="242" fill="var(--ink)" stroke="var(--paper)" stroke-width="13" transform="rotate(-11 -11 74)" >Peony</text></g>
    </svg>
  </figure>
  <p>The name unfurls like a flower.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1103 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(84.0% 0.093 9.6); --paper: oklch(23.8% 0.050 312.8); --ink: oklch(96.5% 0.018 57.5); --spot: oklch(78.8% 0.108 16.4); --shade: oklch(71.0% 0.107 302.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:radial-gradient(ellipse,var(--light),transparent 69%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:rotate(calc(-7deg + 14deg * var(--ink-C1x1103)));font-weight:calc(311 + 521 * var(--ink-C1x1103))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"title line button" "sheet sheet sheet";grid-template-columns:26fr 47fr 27fr;grid-template-rows:auto 1fr;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.83s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1103:0} to{--ink-C1x1103:1}}
  }
  
  figure{background:repeating-conic-gradient(var(--paper) 0 12deg,var(--shade) 12deg 21deg);}svg{rotate:5deg;scale:0.8}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{clip-path:polygon(0 0,100% 11%,100% 90%,0 100%)}}
 @media(min-width:940px){}
</style>

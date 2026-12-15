<script lang="ts">
  import '@fontsource-variable/newsreader';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Spiral study</small><h1>Loop</h1></header>
  <figure>
    <svg role="img" aria-label="Loop in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <g class="ink">{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*10.25)+' 0 0)'}><text x="0" y="-127" text-anchor="middle" textLength="239" lengthAdjust="spacingAndGlyphs" font-size="125" fill="var(--spot)" stroke="var(--paper)" stroke-width="4" transform="rotate(0 0 -127)" >Loop</text></g>
        {/each}</g><g class="ink"><text x="3" y="95" text-anchor="middle" textLength="525" lengthAdjust="spacingAndGlyphs" font-size="219" fill="var(--ink)" stroke="var(--paper)" stroke-width="11" transform="rotate(-14 3 95)" >Loop</text></g>
    </svg>
  </figure>
  <p>A line of type returns to its point of origin.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1110 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(93.3% 0.066 86.4); --paper: oklch(86.7% 0.017 59.7); --ink: oklch(21.4% 0.016 288.4); --spot: oklch(42.6% 0.137 10.6); --shade: oklch(40.1% 0.075 237.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:radial-gradient(circle,var(--light),transparent 70%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:rotate(calc(-7deg + 14deg * var(--ink-C1x1110)));font-weight:calc(311 + 521 * var(--ink-C1x1110))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"title title button" "sheet sheet sheet" "line line line";grid-template-columns:1fr 1fr 24vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 3.29s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1110:0} to{--ink-C1x1110:1}}
  }
  
</style>

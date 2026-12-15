<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Prismatic lamp</small><h1>Arc</h1></header>
  <figure>
    <svg role="img" aria-label="Arc in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <g class="ink">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*20.0)+' 0 0)'}><path d="M-20 -305L0 -25L23 -305Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g><g class="ink"><text x="0" y="127" text-anchor="middle" textLength="609" lengthAdjust="spacingAndGlyphs" font-size="378" fill="var(--ink)" stroke="var(--spot)" stroke-width="19" transform="rotate(0 0 127)" >Arc</text></g>
    </svg>
  </figure>
  <p>Each pulse bends a little more light.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1112 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(93.1% 0.132 156.3); --paper: oklch(24.2% 0.053 197.4); --ink: oklch(95.0% 0.043 280.1); --spot: oklch(75.1% 0.219 306.8); --shade: oklch(61.1% 0.234 245.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:var(--spot)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:scaleX(calc(.67 + .39 * var(--ink-C1x1112)));font-weight:calc(311 + 521 * var(--ink-C1x1112))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"title title button" "sheet sheet sheet" "line line line";grid-template-columns:1fr 1fr 24vw;grid-template-rows:auto 1fr auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.60s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1112:0} to{--ink-C1x1112:1}}
  }
  
</style>

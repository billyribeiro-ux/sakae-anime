<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Signal offset</small><h1>Phase</h1></header>
  <figure>
    <svg role="img" aria-label="Phase in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <g class="ink">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -191)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--shade)" stroke-width="9" /></g></g>
        {/each}</g><g class="ink"><text x="0" y="96" text-anchor="middle" textLength="536" lengthAdjust="spacingAndGlyphs" font-size="259" fill="var(--ink)" stroke="var(--paper)" stroke-width="21" transform="rotate(6 0 96)" >PHASE</text></g>
    </svg>
  </figure>
  <p>A signal wrinkles the edge of the word.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1111 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(56.7% 0.240 292.4); --paper: oklch(18.2% 0.030 219.0); --ink: oklch(90.4% 0.074 183.1); --spot: oklch(86.2% 0.263 145.6); --shade: oklch(54.1% 0.076 218.7);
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(153deg,var(--shade) 27%,transparent 27%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:skewY(calc(-13deg * var(--ink-C1x1111)));font-weight:calc(311 + 521 * var(--ink-C1x1111))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"line sheet" "title sheet" "button sheet";grid-template-columns:32fr 68fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.37s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1111:0} to{--ink-C1x1111:1}}
  }
  
</style>

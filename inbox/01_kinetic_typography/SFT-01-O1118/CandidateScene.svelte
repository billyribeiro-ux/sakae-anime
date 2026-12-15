<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Silver leaf</small><h1>Foil</h1></header>
  <figure>
    <svg role="img" aria-label="Foil in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <g class="ink">{#each Array.from({length:25},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*14.4)+' 0 0)'}><ellipse cx="0" cy="0" rx="216" ry="57" fill="none" stroke="var(--shade)" stroke-width="9"/></g>
        {/each}</g><path d="M-320 -222L289 -105L-134 53Z" fill="var(--spot)" stroke="none" stroke-width="0" /><g class="ink"><text x="-15" y="122" text-anchor="middle" textLength="515" lengthAdjust="spacingAndGlyphs" font-size="347" fill="var(--ink)" stroke="var(--paper)" stroke-width="19" transform="rotate(0 -15 122)" >Foil</text></g>
    </svg>
  </figure>
  <p>Reflective strips follow the turn of the page.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1118 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(97.0% 0.048 84.4); --paper: oklch(20.9% 0.039 248.6); --ink: oklch(96.3% 0.020 244.7); --spot: oklch(89.8% 0.135 158.8); --shade: oklch(53.3% 0.126 259.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(55deg,var(--shade),transparent 48%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:skewX(calc(17deg * var(--ink-C1x1118)));font-weight:calc(311 + 521 * var(--ink-C1x1118))}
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
    @keyframes pull {from{--ink-C1x1118:0} to{--ink-C1x1118:1}}
  }
  
</style>

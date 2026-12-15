<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Ink wash</small><h1>Grain</h1></header>
  <figure>
    <svg role="img" aria-label="Grain in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*154)+' '+(j*0)+')'}><rect x="-450" y="-340" width="77" height="713" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}
      <circle cx="93" cy="-68" r="156" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="ink">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*27)+')'}><path d="M-320 -127Q-61 63 316 -176" fill="none" stroke="var(--shade)" stroke-width="4" /></g>
        {/each}</g><g class="ink"><text x="-8" y="104" text-anchor="middle" textLength="563" lengthAdjust="spacingAndGlyphs" font-size="287" fill="var(--ink)" stroke="var(--paper)" stroke-width="12" transform="rotate(-8 -8 104)" >Grain</text></g>
    </svg>
  </figure>
  <p>The strokes rise with the grain of the paper.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1101 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(82.9% 0.112 96.2); --paper: oklch(91.7% 0.037 110.5); --ink: oklch(27.9% 0.025 233.0); --spot: oklch(47.9% 0.215 67.5); --shade: oklch(59.4% 0.044 207.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;font-style:italic}
  .ink {transform-origin:center;transform-box:fill-box;transform:translateY(calc(-58px * var(--ink-C1x1101)));font-weight:calc(311 + 521 * var(--ink-C1x1101))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"sheet title" "sheet line" "sheet button";grid-template-columns:69fr 31fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.37s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1101:0} to{--ink-C1x1101:1}}
  }
  
  figure{background:var(--light);border-radius:0 0 35% 0}svg{rotate:8deg;scale:0.89}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{border-radius:45%}}
 @media(min-width:940px){}
</style>

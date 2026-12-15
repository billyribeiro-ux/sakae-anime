<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Cinema signs</small><h1>Pale</h1></header>
  <figure>
    <svg role="img" aria-label="Pale in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*18.947)+' 0 0)'}><path d="M1 0L-41 -524L39 -514Z" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}
      <circle cx="0" cy="0" r="234" fill="var(--shade)" stroke="none" stroke-width="0"/><g class="ink">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*3)+' '+(j*-6)+')'}><text x="0" y="131" text-anchor="middle" textLength="501" lengthAdjust="spacingAndGlyphs" font-size="311" fill="none" stroke="var(--spot)" stroke-width="6" transform="rotate(0 0 131)" >Pale</text></g>
        {/each}</g><g class="ink"><text x="0" y="89" text-anchor="middle" textLength="503" lengthAdjust="spacingAndGlyphs" font-size="311" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 89)" >Pale</text></g>
    </svg>
  </figure>
  <p>Eight edges follow the silhouette of the title.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1108 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(95.6% 0.091 97.7); --paper: oklch(23.6% 0.033 23.9); --ink: oklch(94.6% 0.076 88.8); --spot: oklch(67.8% 0.160 47.2); --shade: oklch(47.8% 0.073 66.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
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
  .ink {transform-origin:center;transform-box:fill-box;transform:rotate(calc(-7deg + 14deg * var(--ink-C1x1108)));font-weight:calc(311 + 521 * var(--ink-C1x1108))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"line sheet" "title sheet" "button sheet";grid-template-columns:32fr 68fr;grid-template-rows:1fr auto auto;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 2.83s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1108:0} to{--ink-C1x1108:1}}
  }
  figure{border-radius:50%}
  figure{background:linear-gradient(66deg,var(--shade),var(--spot));border-radius:1rem}svg{rotate:15deg;scale:0.74}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{border-radius:14rem 14rem 0 0}svg{scale:.92 .62}}
 @media(min-width:940px){main{grid-template-areas:"title line button" "sheet sheet sheet";grid-template-columns:28fr 49fr 23fr;grid-template-rows:auto 1fr}}
</style>

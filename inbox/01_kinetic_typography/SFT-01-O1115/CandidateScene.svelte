<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Soft indigo</small><h1>Melt</h1></header>
  <figure>
    <svg role="img" aria-label="Melt in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <circle cx="-116" cy="-103" r="183" fill="var(--shade)" stroke="none" stroke-width="0"/>{#each Array.from({length:81},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}
      <g class="ink">{#each Array.from({length:27},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*23)+' '+(j*-5)+')'}><rect x="-303" y="-46" width="13" height="261" rx="7" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g><g class="ink"><text x="-3" y="69" text-anchor="middle" textLength="538" lengthAdjust="spacingAndGlyphs" font-size="277" fill="var(--ink)" stroke="var(--paper)" stroke-width="8" transform="rotate(0 -3 69)" >Melt</text></g>
    </svg>
  </figure>
  <p>Pigment runs between the fibres.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1115 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(84.2% 0.093 82.7); --paper: oklch(92.4% 0.028 102.5); --ink: oklch(24.8% 0.050 266.3); --spot: oklch(50.7% 0.163 29.8); --shade: oklch(54.8% 0.068 259.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(161deg,var(--paper) 71%,var(--shade) 71%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:scaleY(calc(.74 + .38 * var(--ink-C1x1115)));font-weight:calc(311 + 521 * var(--ink-C1x1115))}
  .inverted figure {filter:invert(1) hue-rotate(166deg)}
  @media(min-width:940px) {
    main {grid-template-areas:"title sheet" "button sheet" "line sheet";grid-template-columns:30fr 70fr;grid-template-rows:auto auto 1fr;gap:3dvh 3vw;padding:4dvh 3vw}
    h1 {font-size:min(4.80vw,8.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .ink {animation:pull 3.29s cubic-bezier(.4,0,.5,1) alternate infinite}
    .ink:nth-child(2n) {animation-delay:-1.09s}
    .ink:nth-child(3n) {animation-delay:-.62s}
    figure {transition:filter .7s}
    @keyframes pull {from{--ink-C1x1115:0} to{--ink-C1x1115:1}}
  }
  
  figure{background:radial-gradient(ellipse at 10% 20%,var(--shade),transparent 62%);border-bottom:19px solid var(--shade)}svg{rotate:-12deg;scale:0.85}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{background:var(--light);border-radius:50% 0}}
 @media(min-width:940px){main{grid-template-areas:"sheet title" "sheet button" "sheet line";grid-template-columns:68fr 32fr;grid-template-rows:30fr 20fr 50fr}}
</style>

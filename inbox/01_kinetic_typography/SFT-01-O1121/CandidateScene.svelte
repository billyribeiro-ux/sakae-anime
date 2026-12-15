<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Woodcut</small><h1>Pine</h1></header>
  <figure>
    <svg role="img" aria-label="Pine in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--paper)" stroke-width="12" /></g>
        {/each}
      <g class="ink"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g><circle cx="112" cy="-126" r="79" fill="var(--spot)" stroke="none" stroke-width="0"/><g class="ink"><text x="-10" y="148" text-anchor="middle" textLength="548" lengthAdjust="spacingAndGlyphs" font-size="347" fill="var(--paper)" stroke="var(--ink)" stroke-width="13" transform="rotate(-7 -10 148)" >Pine</text></g>
    </svg>
  </figure>
  <p>The trees bend against a winter sky.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1121 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(78.9% 0.112 52.2); --paper: oklch(87.7% 0.037 66.5); --ink: oklch(23.9% 0.025 189.0); --spot: oklch(43.9% 0.215 23.5); --shade: oklch(55.4% 0.044 163.6);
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:linear-gradient(to top,var(--ink) 13%,transparent 13%)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:rotate(calc(-7deg + 14deg * var(--ink-C1x1121)));font-weight:calc(311 + 521 * var(--ink-C1x1121))}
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
    @keyframes pull {from{--ink-C1x1121:0} to{--ink-C1x1121:1}}
  }
  
  figure{background:linear-gradient(118deg,var(--shade) 11%,var(--light) 11% 68%,var(--shade) 68%);border:8px solid var(--shade)}svg{rotate:7deg;scale:0.84}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}figure{border-radius:9rem 9rem 0 0}}
 @media(min-width:940px){main{grid-template-areas:"title line button" "sheet sheet sheet";grid-template-columns:28fr 49fr 23fr;grid-template-rows:auto 1fr}}
figure{background:repeating-linear-gradient(78deg,var(--light) 0 1rem,var(--paper) 1rem 1.45rem);border-radius:50%} svg{rotate:-23deg}main{border-top:4dvh solid var(--spot)}
@media(max-width:939px){figure{border-radius:0;background:var(--shade);border:0;rotate:5deg}svg{rotate:-9deg;scale:.94}main{background:linear-gradient(121deg,var(--paper) 0 55%,var(--light) 55%)}}
</style>

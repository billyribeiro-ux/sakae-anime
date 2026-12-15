<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Stone casting</small><h1>Mason</h1></header>
  <figure>
    <svg role="img" aria-label="Mason in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      <path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--spot)" stroke="none" stroke-width="0" />
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*116)+' '+(j*0)+')'}><rect x="-336" y="-229" width="101" height="446" rx="41" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="ink"><text x="0" y="-21" text-anchor="middle" textLength="525" lengthAdjust="spacingAndGlyphs" font-size="254" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 -21)" >MA</text></g><g class="ink"><text x="11" y="181" text-anchor="middle" textLength="522" lengthAdjust="spacingAndGlyphs" font-size="178" fill="var(--spot)" stroke="var(--paper)" stroke-width="17" transform="rotate(0 11 181)" >SON</text></g>
    {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*85)+' '+(j*0)+')'}><rect x="-307" y="184" width="59" height="67" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</svg>
  </figure>
  <p>A heavy word lands on six narrow columns.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1105 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(77.4% 0.156 71.8); --paper: oklch(18.1% 0.004 161.7); --ink: oklch(91.4% 0.018 96.6); --spot: oklch(55.6% 0.152 34.8); --shade: oklch(64.6% 0.024 142.3);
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
  figure {position:relative;margin:0;grid-area:sheet;min-height:0;overflow:hidden;background:var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%;rotate:0deg}
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:scaleY(calc(.74 + .38 * var(--ink-C1x1105)));font-weight:calc(311 + 521 * var(--ink-C1x1105))}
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
    @keyframes pull {from{--ink-C1x1105:0} to{--ink-C1x1105:1}}
  }
  
  figure{background:radial-gradient(ellipse,var(--paper) 42%,var(--spot) 43%);}svg{rotate:-14deg;scale:0.84}
 @media(max-width:939px){main{grid-template-areas:"title button" "sheet sheet" "line line"}}
 @media(min-width:940px){main{grid-template-areas:"title sheet" "line sheet" "button sheet";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto}}
figure{border-radius:50% 0 0 50%;rotate:-14deg}main{background:linear-gradient(43deg,var(--paper) 65%,var(--shade) 65%)}
@media(max-width:939px){figure{rotate:-3deg;scale:.94}}button{position:relative;z-index:1}
</style>

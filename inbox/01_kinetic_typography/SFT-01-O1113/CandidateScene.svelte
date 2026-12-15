<script lang="ts">
  import '@fontsource-variable/fraunces';
  let inverted = $state(false);
</script>

<main class={{inverted}}>
  <header><small>Night garden</small><h1>Moth</h1></header>
  <figure>
    <svg role="img" aria-label="Moth in motion" viewBox="-350 -275 700 550" preserveAspectRatio="none">
      {#each Array.from({length:111},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><path d="M15 -28L-32 -301L34 -378Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="ink">{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*248)+' '+(j*0)+')'}><ellipse cx="-124" cy="-11" rx="118" ry="219" fill="var(--spot)" stroke="var(--ink)" stroke-width="3"/></g>
        {/each}</g><circle cx="0" cy="0" r="116" fill="var(--shade)" stroke="none" stroke-width="0"/><g class="ink"><text x="2" y="82" text-anchor="middle" textLength="595" lengthAdjust="spacingAndGlyphs" font-size="259" fill="var(--ink)" stroke="var(--paper)" stroke-width="15" transform="rotate(-7 2 82)" >Moth</text></g>
    <circle cx="-298" cy="-144" r="68" fill="var(--light)" stroke="none" stroke-width="0"/><circle cx="244" cy="183" r="51" fill="var(--spot)" stroke="none" stroke-width="0"/></svg>
  </figure>
  <p>Two wings lift one word toward the lamp.</p>
  <button aria-pressed={inverted} onclick={()=>inverted=!inverted}>{inverted?'Reset ink':'Flip ink'}</button>
</main>

<style>
  @property --ink-C1x1113 {
    syntax:"<number>";
    inherits:false;
    initial-value:0.4;
  }
  main { --light:oklch(82.0% 0.093 347.6); --paper: oklch(29.0% 0.046 139.9); --ink: oklch(96.7% 0.094 100.3); --spot: oklch(85.5% 0.124 68.3); --shade: oklch(59.9% 0.081 144.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
  text {paint-order:stroke;stroke-linejoin:round;}
  .ink {transform-origin:center;transform-box:fill-box;transform:translateY(calc(-58px * var(--ink-C1x1113)));font-weight:calc(311 + 521 * var(--ink-C1x1113))}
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
    @keyframes pull {from{--ink-C1x1113:0} to{--ink-C1x1113:1}}
  }
  
figure{background:var(--shade);border:0;border-radius:50% 50% 0 0}svg{scale:.76;rotate:13deg} h1{font-style:italic}main{background:linear-gradient(160deg,var(--paper) 0 62%,var(--spot) 62%)}button{background:var(--ink);color:var(--paper)}p{background:var(--paper);padding:.6em}@media(min-width:940px){main{grid-template-areas:"sheet sheet" "title line" "button line";grid-template-columns:33fr 67fr;grid-template-rows:1fr auto auto}}
</style>
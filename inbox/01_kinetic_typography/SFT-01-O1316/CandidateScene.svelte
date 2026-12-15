<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Arc Minute</h1>
  <figure>
    <svg role="img" aria-label="360°" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1316" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="107" text-anchor="middle" textLength="669" lengthAdjust="spacingAndGlyphs" font-size="288" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 107)" >360°</text>
        </mask>
      </defs>
      {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <circle r={18+j*126} stroke="var(--shade)" stroke-width="6" fill="none"/>
        {/each}<path d="M-388 0H386M0 -300V300" fill="none" stroke="var(--shade)" stroke-width="2" />
      <g mask="url(#C1x1316)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:41},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*8.78)+' 0 0)'}><path d="M0 0L-21 -422H18Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="107" text-anchor="middle" textLength="669" lengthAdjust="spacingAndGlyphs" font-size="288" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 107)" >360°</text></g>
    </svg>
  </figure>
  <aside>
    <p>An angle becomes a field of bearings.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(57.7% 0.203 246.4); --paper: oklch(19.2% 0.026 173.0); --ink: oklch(91.4% 0.062 137.1); --spot: oklch(87.2% 0.223 99.6); --shade: oklch(55.1% 0.064 172.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1316 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(3px,12px)}
  .print {translate:var(--pressC1x1316) 3px}
  .lift .register {transform:translate(-42px,-12px) rotate(-16deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"print rail" "print type" "print type";grid-template-columns:64fr 36fr;grid-template-rows:1fr auto 1fr;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.8vw,11dvh)}
    aside {flex-direction:column;align-items:stretch;justify-content:space-around}
    p {font-size:min(2.9vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 5.68s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1316:-174px;transform:skewX(-16deg)}}
  }
  h1{text-transform:uppercase}
</style>

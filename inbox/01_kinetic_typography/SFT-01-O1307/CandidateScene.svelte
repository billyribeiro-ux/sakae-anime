<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Masonry</h1>
  <figure>
    <svg role="img" aria-label="WALL" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1307" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 93)" >WALL</text>
        </mask>
      </defs>
      <path d="M-321 240V-44Q0 -386 321 -44V240Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g mask="url(#C1x1307)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*63)+')'}><path d="M-491 -289H452" fill="none" stroke="var(--paper)" stroke-width="18" /></g>
        {/each}{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*158)+' '+(j*0)+')'}><rect x="-450" y="-340" width="79" height="713" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 93)" >WALL</text></g>
    </svg>
  </figure>
  <aside>
    <p>Brick courses shift beneath the type.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(80.4% 0.181 40.8); --paper: oklch(86.0% 0.040 52.5); --ink: oklch(23.9% 0.008 57.6); --spot: oklch(45.3% 0.161 1.7); --shade: oklch(67.9% 0.097 58.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1307 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border-radius:50% 50% 0 0}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(4px,12px)}
  .print {translate:var(--pressC1x1307) -6px}
  .lift .register {transform:translate(-51px,24px) rotate(2deg)}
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
    .print {animation:slide 5.32s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1307:99px;transform:rotate(66deg)}}
  }
  
</style>

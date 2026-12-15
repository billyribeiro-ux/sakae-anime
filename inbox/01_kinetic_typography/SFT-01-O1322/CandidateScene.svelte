<script lang="ts">
  import '@fontsource-variable/newsreader';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Faded Seal</h1>
  <figure>
    <svg role="img" aria-label="Wax" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1322" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="128" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(9 0 128)" >Wax</text>
        </mask>
      </defs>
      <path d="M0 -252 35 -199 86 -237 101 -175 162 -193 155 -130 218 -126 190 -69 248 -44 202 0 248 44 190 69 218 126 155 130 162 193 101 175 86 237 35 199 0 252 -35 199 -86 237 -101 175 -162 193 -155 130 -218 126 -190 69 -248 44 -202 0 -248 -44 -190 -69 -218 -126 -155 -130 -162 -193 -101 -175 -86 -237 -35 -199Z" fill="var(--spot)" stroke="none" stroke-width="0" />
      <g mask="url(#C1x1322)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*13)+')'}><ellipse cx="0" cy="0" rx="101" ry="262" fill="none" stroke="var(--shade)" stroke-width="13"/></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="128" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(9 0 128)" >Wax</text></g>
    </svg>
  </figure>
  <aside>
    <p>The seal warms in a hand.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.0% 0.077 123.4); --paper: oklch(92.0% 0.037 107.6); --ink: oklch(31.8% 0.029 72.8); --spot: oklch(53.3% 0.136 73.5); --shade: oklch(76.7% 0.091 108.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1322 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(4px,9px)}
  .print {translate:var(--pressC1x1322) 9px}
  .lift .register {transform:translate(-36px,-36px) rotate(-28deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"print print" "type rail" "type rail";grid-template-columns:48fr 52fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.5vw,11dvh)}
    aside {align-self:center}
    p {font-size:min(1.84vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 4.96s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1322:134px;transform:scale(1.3)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Fine Rain</h1>
  <figure>
    <svg role="img" aria-label="Rain" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1319" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(12 0 93)" >Rain</text>
        </mask>
      </defs>
      {#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*12)+')'}><ellipse cx="0" cy="136" rx="166" ry="39" fill="none" stroke="var(--shade)" stroke-width="6"/></g>
        {/each}<circle cx="-126" cy="-141" r="111" fill="var(--light)" stroke="none" stroke-width="0"/>
      <g mask="url(#C1x1319)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -306)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--spot)" stroke-width="9" /></g></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(12 0 93)" >Rain</text></g>
    </svg>
  </figure>
  <aside>
    <p>The first downpour spreads the ink.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(77.9% 0.086 55.2); --paper: oklch(25.0% 0.046 16.5); --ink: oklch(89.2% 0.025 82.6); --spot: oklch(68.8% 0.123 33.6); --shade: oklch(54.8% 0.030 138.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1319 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "print" "rail";grid-template-rows:auto 1fr auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:radial-gradient(ellipse at top,var(--shade),transparent 58%)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(6px,6px)}
  .print {translate:var(--pressC1x1319) 6px}
  .lift .register {transform:translate(-39px,-24px) rotate(-22deg)}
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
    .print {animation:slide 3.88s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1319:99px;transform:rotate(-19deg)}}
  }
  svg{font-style:italic}
</style>

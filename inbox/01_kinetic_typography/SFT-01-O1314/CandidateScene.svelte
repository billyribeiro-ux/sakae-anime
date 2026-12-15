<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Private Eye</h1>
  <figure>
    <svg role="img" aria-label="Spy" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1314" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(-4 0 93)" >Spy</text>
        </mask>
      </defs>
      <ellipse cx="0" cy="0" rx="327" ry="208" fill="var(--shade)" stroke="none" stroke-width="0"/>{#each Array.from({length:51},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}
      <g mask="url(#C1x1314)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><circle cx="-131" cy="13" r="126" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="-81" cy="-36" r="39" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
      </g>
      <g class="register"><text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-4 0 93)" >Spy</text></g>
    </svg>
  </figure>
  <aside>
    <p>A pupil scans the title.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(90.6% 0.091 120.7); --paper: oklch(19.8% 0.035 307.3); --ink: oklch(94.9% 0.033 117.5); --spot: oklch(63.9% 0.157 62.4); --shade: oklch(44.6% 0.092 21.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1314 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:radial-gradient(var(--shade),transparent 67%)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(6px,10px)}
  .print {translate:var(--pressC1x1314) 1px}
  .lift .register {transform:translate(-44px,-4px) rotate(-12deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"rail type" "rail print" "rail print";grid-template-columns:29fr 71fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(7vw,11dvh)}
    aside {flex-direction:column;align-items:stretch;justify-content:space-around}
    p {font-size:min(2.85vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 4.96s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1314:134px;transform:scaleX(.73)}}
  }
  h1{font-style:italic}
</style>

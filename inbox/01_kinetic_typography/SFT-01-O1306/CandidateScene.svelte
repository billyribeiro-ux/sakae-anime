<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Signal Loss</h1>
  <figure>
    <svg role="img" aria-label="ECHO" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1306" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="71" text-anchor="middle" textLength="701" lengthAdjust="spacingAndGlyphs" font-size="211" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 71)" >ECHO</text>
        </mask>
      </defs>
      {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <circle r={18+j*33} stroke="var(--spot)" stroke-width="4" fill="none"/>
        {/each}
      <g mask="url(#C1x1306)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:101},(_,index)=>index) as j (j)}
          <rect x={j*37%808-422} y={j*79%322-144} width="63" height="18" fill="var(--shade)"/>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="71" text-anchor="middle" textLength="701" lengthAdjust="spacingAndGlyphs" font-size="211" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 71)" >ECHO</text></g>
    </svg>
  </figure>
  <aside>
    <p>A weak return breaks into squares.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(63.7% 0.203 312.4); --paper: oklch(24.1% 0.059 321.7); --ink: oklch(97.0% 0.003 163.5); --spot: oklch(92.8% 0.187 162.4); --shade: oklch(59.1% 0.131 307.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1306 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "rail" "print";grid-template-rows:auto auto 1fr;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(3px,11px)}
  .print {translate:var(--pressC1x1306) -7px}
  .lift .register {transform:translate(-52px,28px) rotate(4deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"print type" "print rail" "print rail";grid-template-columns:59fr 41fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.3vw,11dvh)}
    aside {flex-direction:column;align-items:stretch;justify-content:space-around}
    p {font-size:min(3vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 4.96s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1306:134px;transform:skewX(-16deg)}}
  }
  svg{font-style:italic}figure{outline:1px solid}
</style>

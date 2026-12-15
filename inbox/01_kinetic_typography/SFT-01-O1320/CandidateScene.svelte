<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Silk Shift</h1>
  <figure>
    <svg role="img" aria-label="Aura" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1320" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="102" text-anchor="middle" textLength="656" lengthAdjust="spacingAndGlyphs" font-size="374" fill="white" stroke="none" stroke-width="0" transform="rotate(-18 0 102)" >Aura</text>
        </mask>
      </defs>
      {#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*25.714)+' 0 0)'}><ellipse cx="0" cy="0" rx="239" ry="57" fill="none" stroke="var(--light)" stroke-width="5"/></g>
        {/each}
      {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*108)+' '+(j*0)+')'}><ellipse cx="-272" cy="0" rx="37" ry="245" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
        {/each}
      <g mask="url(#C1x1320)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:23},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*27)+')'}><path d="M-445 -242Q-24 -99 421 -268" fill="none" stroke="var(--spot)" stroke-width="13" /></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="102" text-anchor="middle" textLength="656" lengthAdjust="spacingAndGlyphs" font-size="374" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-18 0 102)" >Aura</text></g>
    </svg>
  </figure>
  <aside>
    <p>Three soft bands change places.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(94.1% 0.123 195.3); --paper: oklch(19.7% 0.084 294.8); --ink: oklch(94.2% 0.039 261.8); --spot: oklch(92.6% 0.126 188.1); --shade: oklch(71.8% 0.216 23.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1320 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:linear-gradient(34deg,var(--paper),var(--spot),var(--shade));border-radius:50% 0}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(7px,7px)}
  .print {translate:var(--pressC1x1320) 7px}
  .lift .register {transform:translate(-38px,-28px) rotate(-24deg)}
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
    .print {animation:slide 4.24s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1320:-174px;transform:translate(-15px,47px) scale(.81)}}
  }
  
figure{background:linear-gradient(131deg,var(--paper) 23%,var(--shade) 23% 71%,var(--spot) 71%);border-radius:0 42%}svg{rotate:20deg;scale:.91}.register text{stroke:var(--paper);stroke-width:8px}
</style>

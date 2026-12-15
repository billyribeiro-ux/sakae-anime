<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Pearl Jam</h1>
  <figure>
    <svg role="img" aria-label="POP" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1308" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="162" text-anchor="middle" textLength="644" lengthAdjust="spacingAndGlyphs" font-size="429" fill="white" stroke="none" stroke-width="0" transform="rotate(7 0 162)" >POP</text>
        </mask>
      </defs>
      <circle cx="-169" cy="-107" r="108" fill="var(--spot)" stroke="none" stroke-width="0"/><circle cx="93" cy="99" r="176" fill="var(--light)" stroke="none" stroke-width="0"/>
      <g mask="url(#C1x1308)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <circle r={18+j*26} stroke="var(--light)" stroke-width="13" fill="none"/>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="162" text-anchor="middle" textLength="644" lengthAdjust="spacingAndGlyphs" font-size="429" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(7 0 162)" >POP</text></g>
    </svg>
  </figure>
  <aside>
    <p>Interference turns into bubbles.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(88.1% 0.113 165.3); --paper: oklch(13.7% 0.078 264.8); --ink: oklch(88.2% 0.036 231.8); --spot: oklch(86.6% 0.117 158.1); --shade: oklch(65.8% 0.200 353.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1308 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:conic-gradient(var(--paper),var(--spot),var(--shade),var(--paper));border-radius:0 12rem}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(5px,13px)}
  .print {translate:var(--pressC1x1308) -5px}
  .lift .register {transform:translate(-50px,20px) rotate(0deg)}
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
    .print {animation:slide 5.68s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1308:-174px;transform:translateX(48px)}}
  }
  
.register text{stroke:var(--paper);stroke-width:9px}.print{opacity:.53}
</style>

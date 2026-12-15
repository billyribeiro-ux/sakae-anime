<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Twin Steel</h1>
  <figure>
    <svg role="img" aria-label="12 34" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1311" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="-161" y="21" text-anchor="middle" textLength="312" lengthAdjust="spacingAndGlyphs" font-size="334" fill="white" stroke="none" stroke-width="0" transform="rotate(-8 -161 21)" >12</text><text x="148" y="191" text-anchor="middle" textLength="327" lengthAdjust="spacingAndGlyphs" font-size="327" fill="white" stroke="none" stroke-width="0" transform="rotate(6 148 191)" >34</text>
        </mask>
      </defs>
      <rect x="-235" y="-236" width="469" height="464" rx="78" fill="var(--light)" stroke="var(--shade)" stroke-width="41" />
      <rect x="-221" y="-213" width="447" height="400" rx="61" fill="var(--shade)" stroke="none" stroke-width="0" />
      <g mask="url(#C1x1311)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*22.5)+' 0 0)'}><ellipse cx="0" cy="0" rx="241" ry="57" fill="none" stroke="var(--spot)" stroke-width="19"/></g>
        {/each}</g>
      </g>
      <g class="register"><text x="-161" y="21" text-anchor="middle" textLength="312" lengthAdjust="spacingAndGlyphs" font-size="334" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-8 -161 21)" >12</text><text x="148" y="191" text-anchor="middle" textLength="327" lengthAdjust="spacingAndGlyphs" font-size="327" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(6 148 191)" >34</text></g>
    </svg>
  </figure>
  <aside>
    <p>Linked weights exchange places.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(97.0% 0.052 102.4); --paper: oklch(27.7% 0.036 267.6); --ink: oklch(97.0% 0.010 230.9); --spot: oklch(81.3% 0.105 258.6); --shade: oklch(70.2% 0.125 314.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1311 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:linear-gradient(135deg,var(--shade),transparent);rotate:-6deg}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(3px,7px)}
  .print {translate:var(--pressC1x1311) -2px}
  .lift .register {transform:translate(-47px,8px) rotate(-6deg)}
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
    .print {animation:slide 3.88s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1311:99px;transform:translate(33px,-28px)}}
  }
  
.register text{stroke:var(--paper);stroke-width:6px}.print{opacity:.56}figure{rotate:-3deg}
</style>

<script lang="ts">
  import '@fontsource-variable/unbounded';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Shock Value</h1>
  <figure>
    <svg role="img" aria-label="BIG BANG" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1302" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="-17" text-anchor="middle" textLength="614" lengthAdjust="spacingAndGlyphs" font-size="247" fill="white" stroke="none" stroke-width="0" transform="rotate(6 0 -17)" >BIG</text><text x="0" y="199" text-anchor="middle" textLength="621" lengthAdjust="spacingAndGlyphs" font-size="247" fill="white" stroke="none" stroke-width="0" transform="rotate(-6 0 199)" >BANG</text>
        </mask>
      </defs>
      <path d="M0 -242 34 -106 142 -196 90 -65 230 -75 111 0 230 75 90 65 142 196 34 106 0 242 -34 106 -142 196 -90 65 -230 75 -111 0 -230 -75 -90 -65 -142 -196 -34 -106Z" fill="var(--spot)" stroke="none" stroke-width="0" />
      <circle cx="1" cy="-22" r="221" fill="var(--paper)" stroke="none" stroke-width="0"/><g mask="url(#C1x1302)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:29},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*33)+' '+(j*0)+')'}><rect x="-450" y="-340" width="16" height="713" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="-17" text-anchor="middle" textLength="614" lengthAdjust="spacingAndGlyphs" font-size="247" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(6 0 -17)" >BIG</text><text x="0" y="199" text-anchor="middle" textLength="621" lengthAdjust="spacingAndGlyphs" font-size="247" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-6 0 199)" >BANG</text></g>
    </svg>
  </figure>
  <aside>
    <p>Noise punches through twin slabs.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(77.9% 0.192 232.0); --paper: oklch(23.0% 0.003 105.6); --ink: oklch(97.0% 0.043 102.4); --spot: oklch(67.4% 0.278 33.0); --shade: oklch(91.2% 0.253 119.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1302 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;background:var(--paper);outline:5px solid;rotate:5deg}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(4px,7px)}
  .print {translate:var(--pressC1x1302) -11px}
  .lift .register {transform:translate(-56px,44px) rotate(12deg)}
  .lift figure {filter:hue-rotate(119deg)}
  .lift button {background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"type rail" "print print" "print print";grid-template-columns:52fr 48fr;grid-template-rows:auto 1fr 1fr;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,11dvh)}
    aside {align-self:center}
    p {font-size:min(1.9vw,5.4dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .register,figure {transition:transform .67s ease-out,filter .62s}
    .print {animation:slide 3.52s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1302:134px;transform:scale(1.3)}}
  }
  h1{text-transform:uppercase}
figure{scale:.92;rotate:3deg} @media(min-width:960px){h1{font-size:min(4.19vw,8dvh);white-space:nowrap}}
figure{background:repeating-linear-gradient(-32deg,var(--spot) 0 19px,var(--paper) 19px 29px);border-radius:0 43% 0 39%;outline:0}svg{rotate:-13deg;scale:.91}.register text{stroke:var(--paper);stroke-width:6px}
</style>

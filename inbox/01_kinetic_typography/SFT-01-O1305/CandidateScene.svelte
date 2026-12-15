<script lang="ts">
  import '@fontsource-variable/archivo';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Modern Set</h1>
  <figure>
    <svg role="img" aria-label="DIN" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1305" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(0 0 93)" >DIN</text>
        </mask>
      </defs>{#each Array.from({length:31},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*11.613)+' 0 0)'}><rect x="-8" y="-286" width="16" height="78" rx="7" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="0" r="183" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/><path d="M0 -167V0L139 -27" fill="none" stroke="var(--shade)" stroke-width="22" /><g mask="url(#C1x1305)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><path d="M-478 -162L430 196L444 313L-466 -22Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      </g>
      <g class="register"><text x="0" y="93" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(0 0 93)" >DIN</text></g>
    </svg>
  </figure>
  <aside>
    <p>A diagonal cut splits the capitals.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(84.4% 0.094 41.0); --paper: oklch(40.4% 0.220 287.8); --ink: oklch(94.7% 0.032 121.3); --spot: oklch(86.5% 0.199 124.5); --shade: oklch(17.9% 0.022 261.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1305 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"print" "type" "rail";grid-template-rows:1fr auto auto;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;border-bottom:3rem solid var(--spot)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(7px,10px)}
  .print {translate:var(--pressC1x1305) -8px}
  .lift .register {transform:translate(-53px,32px) rotate(6deg)}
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
    .print {animation:slide 4.60s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1305:-142px;transform:translateY(-61px)}}
  }
  h1{text-transform:uppercase}
main{--paper:oklch(96% .038 92);--ink:oklch(19% .02 240);--spot:oklch(65% .21 33);--shade:oklch(64% .19 254)}figure{border:2px solid var(--ink);background:repeating-linear-gradient(to bottom,transparent 0 43px,var(--ink) 43px 44px)} @media(min-width:960px){main{grid-template-areas:"type print" "rail print";grid-template-columns:32fr 68fr;grid-template-rows:1fr auto}aside{display:grid} p{font-size:2.5vw}}
figure{background:radial-gradient(var(--spot) 1.5px,transparent 2px) 0 0/14px 14px;border:0;clip-path:ellipse(50% 49%)}svg{rotate:-14deg;scale:.85}@media(min-width:960px){main{grid-template-areas:"print type" "print rail";grid-template-columns:55fr 45fr;grid-template-rows:1fr auto;background:linear-gradient(to right,var(--paper) 0 57%,var(--ink) 57%);color:var(--paper)}h1{writing-mode:vertical-rl;justify-self:end;font-size:min(6vw,7.5dvh)}aside{grid-template-columns:1fr 1fr}button{color:var(--ink)}}
</style>
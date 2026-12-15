<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Tea Paper</h1>
  <figure>
    <svg role="img" aria-label="Cha" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1309" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="104" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(11 0 104)" >Cha</text>
        </mask>
      </defs>
      <circle cx="-135" cy="-41" r="168" fill="var(--shade)" stroke="none" stroke-width="0"/><path d="M-341 151Q-231 97 300 176" fill="none" stroke="var(--spot)" stroke-width="9" />
      <g mask="url(#C1x1309)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--spot)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g>
      </g>
      <g class="register"><text x="0" y="104" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(11 0 104)" >Cha</text></g>
    </svg>
  </figure>
  <aside>
    <p>Leaves stain a delicate proof.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(83.9% 0.086 43.2); --paper: oklch(25.6% 0.016 198.9); --ink: oklch(89.8% 0.032 96.5); --spot: oklch(73.0% 0.158 14.9); --shade: oklch(64.9% 0.035 135.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1309 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "rail" "print";grid-template-rows:auto auto 1fr;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;border-block:2px solid var(--ink)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(6px,14px)}
  .print {translate:var(--pressC1x1309) -4px}
  .lift .register {transform:translate(-49px,16px) rotate(-2deg)}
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
    .print {animation:slide 3.16s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1309:-142px;transform:rotate(-19deg)}}
  }
  h1{font-style:italic}
</style>

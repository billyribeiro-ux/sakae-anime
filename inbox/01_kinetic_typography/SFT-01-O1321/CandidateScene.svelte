<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let lift=$state(false);
</script>

<main class={{lift}}>
  <h1>Flash Bulb</h1>
  <figure>
    <svg role="img" aria-label="Flash" viewBox="-380 -300 760 600">
      <defs>
        <mask id="C1x1321" x="-490" y="-400" width="980" height="800" maskUnits="userSpaceOnUse">
          <text x="0" y="81" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="white" stroke="none" stroke-width="0" transform="rotate(-21 0 81)" >Flash</text>
        </mask>
      </defs>
      {#each Array.from({length:78},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}{#each Array.from({length:23},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*15.652)+' 0 0)'}><path d="M-9 -264L8 -264L3 -97Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="0" r="87" fill="var(--shade)" stroke="none" stroke-width="0"/>
      <text x="-244" y="-133" text-anchor="middle" textLength="86" lengthAdjust="spacingAndGlyphs" font-size="162" fill="var(--spot)" stroke="var(--paper)" stroke-width="7" transform="rotate(0 -244 -133)" >×</text>
      <g mask="url(#C1x1321)">
        <rect x="-432" y="-331" width="864" height="662" fill="var(--ink)"/>
        <g class="print"><path d="M0 -242 12 -110 54 -236 37 -105 105 -218 59 -94 151 -189 78 -78 189 -151 94 -59 218 -105 105 -37 236 -54 110 -12 242 0 110 12 236 54 105 37 218 105 94 59 189 151 78 78 151 189 59 94 105 218 37 105 54 236 12 110 0 242 -12 110 -54 236 -37 105 -105 218 -59 94 -151 189 -78 78 -189 151 -94 59 -218 105 -105 37 -236 54 -110 12 -242 0 -110 -12 -236 -54 -105 -37 -218 -105 -94 -59 -189 -151 -78 -78 -151 -189 -59 -94 -105 -218 -37 -105 -54 -236 -12 -110Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      </g>
      <g class="register"><text x="0" y="81" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="338" fill="none" stroke="var(--ink)" stroke-width="3" transform="rotate(-21 0 81)" >Flash</text></g>
    </svg>
  </figure>
  <aside>
    <p>Silver salts flare under a lamp.</p>
    <button aria-pressed={lift} onclick={()=>lift=!lift}>{lift?'Set plate':'Lift plate'}</button>
  </aside>
</main>

<style>
  main { --light:oklch(88.6% 0.100 105.7); --paper: oklch(14.6% 0.047 316.1); --ink: oklch(86.7% 0.036 63.2); --spot: oklch(57.3% 0.202 31.4); --shade: oklch(40.3% 0.114 313.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  @property --pressC1x1321 {
    syntax:"<length>";
    initial-value:0px;
    inherits:false;
  }
  main {display:grid;box-sizing:border-box;overflow:clip;height:100dvh;grid-template-areas:"type" "rail" "print";grid-template-rows:auto auto 1fr;padding:4dvh 5vw;gap:2.3dvh 3vw}
  h1 {grid-area:type;margin:0;letter-spacing:-.067em;line-height:.92;font-size:clamp(2.55rem,10vw,6rem);align-self:center}
  aside {grid-area:rail;display:flex;align-items:center;gap:3vw;justify-content:space-between}
  p {margin:0;font-size:clamp(1.21rem,4.9vw,2.45rem);letter-spacing:-.015em;line-height:1.11}
  button {min-width:32%;padding:.41em;min-height:7dvh}
  figure {grid-area:print;position:relative;overflow:hidden;margin:0;border-block:3rem solid var(--shade)}
  svg {position:absolute;inset:0;overflow:visible;width:100%;height:100%;font-weight:900;letter-spacing:-.05em}
  .register {transform:translate(3px,8px)}
  .print {translate:var(--pressC1x1321) 8px}
  .lift .register {transform:translate(-37px,-32px) rotate(-26deg)}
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
    .print {animation:slide 4.60s ease-in-out alternate infinite}
    @keyframes slide {to{--pressC1x1321:-142px;transform:translate(33px,-28px)}}
  }
  svg{font-style:italic}
figure{border-radius:4rem 0;background:repeating-linear-gradient(158deg,var(--shade) 0 25px,var(--paper) 25px 66px)}
</style>

<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Plasma Cut</h1>
  <figure>
    <svg role="img" aria-label="A neon arc lights the counters of GLOW." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C1x1405" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <text x="0" y="46" text-anchor="middle" textLength="464" lengthAdjust="spacingAndGlyphs" font-size="173" fill="black" stroke="none" stroke-width="0" transform="rotate(8 0 46)" >GLOW</text>
        </mask>
      </defs>
      <g class="depth"><circle cx="0" cy="0" r="247" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
      <g class="flutter">{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C1x1405)"><g class="paper"><path d="M0 -281 53 -216 131 -249 147 -166 231 -160 208 -79 279 -34 220 27 263 100 183 126 186 210 103 197 67 273 0 222 -67 273 -103 197 -186 210 -183 126 -263 100 -220 27 -279 -34 -208 -79 -231 -160 -147 -166 -131 -249 -53 -216Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><ellipse cx="0" cy="0" rx="323" ry="141" fill="none" stroke="var(--light)" stroke-width="13"/></g>
      <g class="word"><text x="0" y="56" text-anchor="middle" textLength="471" lengthAdjust="spacingAndGlyphs" font-size="177" fill="none" stroke="var(--ink)" stroke-width="4" transform="rotate(8 0 56)" >GLOW</text></g>
    </svg>
  </figure>
  <p>A neon arc lights the counters of GLOW.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(89.1% 0.104 196.3); --paper: oklch(20.2% 0.042 237.4); --ink: oklch(91.0% 0.034 320.1); --spot: oklch(71.1% 0.172 346.8); --shade: oklch(57.1% 0.184 285.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "panel" "text" "key";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(161deg,var(--paper),var(--shade));border-radius:0 14rem}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(6px 13px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-34px,72px) rotate(22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-34deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title key" "panel panel" "text text";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(2.37vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    .word {animation:leaf 3.71s ease-in-out infinite alternate;animation-delay:-1.6s}
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:scale(1.3)}}
    .depth {animation:bed 4.00s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(9deg)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Letter Loft</h1>
  <figure>
    <svg role="img" aria-label="The word ARC cuts a window into a stairwell." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C1x1401" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <text x="0" y="68" text-anchor="middle" textLength="561" lengthAdjust="spacingAndGlyphs" font-size="256" fill="black" stroke="none" stroke-width="0" transform="rotate(0 0 68)" >ARC</text>
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C1x1401)"><g class="paper"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--ink)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><rect x="-251" y="159" width="486" height="62" rx="7" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      <g class="word"><text x="0" y="117" text-anchor="middle" textLength="570" lengthAdjust="spacingAndGlyphs" font-size="266" fill="none" stroke="var(--light)" stroke-width="5" transform="rotate(0 0 117)" >ARC</text></g>
    </svg>
  </figure>
  <p>The word ARC cuts a window into a stairwell.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(77.9% 0.112 33.2); --paper: oklch(25.0% 0.060 354.5); --ink: oklch(89.2% 0.033 60.6); --spot: oklch(68.8% 0.160 11.6); --shade: oklch(54.8% 0.039 116.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "text" "panel" "key";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%);border-radius:40% 40% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(10px 16px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-18px,72px) rotate(-22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-26deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel title" "panel text" "panel key";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.4vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.35s cubic-bezier(.3,.64,.42,1) infinite alternate}
    .word {animation:leaf 3.71s ease-in-out infinite alternate;animation-delay:-1.6s}
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translateX(48px)}}
    .depth {animation:bed 4.00s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-7deg)}}
  }
  
</style>

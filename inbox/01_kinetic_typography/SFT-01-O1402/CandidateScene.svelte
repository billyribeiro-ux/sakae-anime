<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Wave Code</h1>
  <figure>
    <svg role="img" aria-label="A pulse travels through the word DATA." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C1x1402" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <text x="0" y="63" text-anchor="middle" textLength="591" lengthAdjust="spacingAndGlyphs" font-size="221" fill="black" stroke="none" stroke-width="0" transform="rotate(0 0 63)" >DATA</text>
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*44)+' '+(j*0)+')'}><rect x="-450" y="-340" width="22" height="713" rx="0" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C1x1402)"><g class="paper"><rect x="-348" y="-179" width="696" height="359" rx="34" fill="var(--shade)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*76)+' '+(j*0)+')'}><rect x="-266" y="137" width="32" height="12" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <g class="word"><text x="9" y="67" text-anchor="middle" textLength="611" lengthAdjust="spacingAndGlyphs" font-size="223" fill="none" stroke="var(--paper)" stroke-width="4" transform="rotate(0 9 67)" >DATA</text></g>
    </svg>
  </figure>
  <p>A pulse travels through the word DATA.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(78.4% 0.130 95.8); --paper: oklch(23.8% 0.004 329.3); --ink: oklch(91.6% 0.013 101.7); --spot: oklch(78.0% 0.066 93.7); --shade: oklch(47.6% 0.086 65.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "panel" "text" "key";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;outline:1px solid}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(11px 10px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-22px,72px) rotate(-11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-28deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title panel" "text panel" "key panel";grid-template-columns:37fr 63fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.9vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.95s cubic-bezier(.3,.64,.42,1) infinite alternate}
    .word {animation:leaf 3.71s ease-in-out infinite alternate;animation-delay:-1.6s}
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:rotate(-19deg)}}
    .depth {animation:bed 4.70s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-3deg)}}
  }
  
</style>

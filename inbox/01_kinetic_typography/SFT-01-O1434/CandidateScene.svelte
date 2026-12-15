<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let open=$state(false);
</script>
<main class={{open}}>
  
  <h1>Workshop</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*210)+' '+(j*0)+')'}><path d="M-409 263V-59H-189V264H-221V67A78 75 0 0 0 -378 67V264Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="key"><text x="0" y="143" text-anchor="middle" textLength="379" lengthAdjust="spacingAndGlyphs" font-size="147" fill="var(--paper)" stroke="var(--ink)" stroke-width="6" transform="rotate(0 0 143)" >FORM</text></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C1x1434" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <path d="M-214 247V61A214 123 0 0 1 214 61V247Z" fill="black" stroke="none" stroke-width="0" />
        </mask></defs>
        <g mask="url(#C1x1434)">
          <rect x="-329" y="-259" width="658" height="518" rx="71" fill="var(--shade)" stroke="none" stroke-width="0" />
          {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*71)+' '+(j*0)+')'}><rect x="-257" y="-244" width="16" height="41" rx="1" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}<g class="mark"><text x="0" y="-88" text-anchor="middle" textLength="487" lengthAdjust="spacingAndGlyphs" font-size="131" fill="var(--ink)" stroke="var(--paper)" stroke-width="4" transform="rotate(0 0 -88)" >CAST</text></g>
        </g>
      </svg>
    </div>
  </figure>
  <p>{open?'The word takes the shape of a building.':'Type is cast in the yard.'}</p>
  <footer><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close cover':'Open cover'}</button></footer>
  
</main>

<style>
  main { --light:oklch(84.4% 0.130 91.8); --paper: oklch(29.8% 0.004 325.3); --ink: oklch(97.0% 0.013 97.7); --spot: oklch(84.0% 0.066 89.7); --shade: oklch(53.6% 0.086 61.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .open .veil {transform:scale(4) rotate(-23deg);opacity:.08}
  .open button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"lead" "plate" "body" "turn";grid-template-rows:auto 1fr auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:linear-gradient(153deg,var(--shade) 27%,transparent 27%)}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    main {grid-template-areas:"lead turn" "plate plate" "body body";grid-template-columns:60fr 40fr;grid-template-rows:auto 1fr auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(2.7vw,5.1dvh)}
    h1 {font-size:min(6.6vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 5.20s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateY(-61px)}}
    .veil {transition:transform 1.23s cubic-bezier(.55,0,.15,1),opacity .82s}
    .mark {animation:type 3.1s ease-in-out infinite alternate}
    @keyframes type {to{transform:translateY(-33px) rotate(-6deg)}}
  }
  
figure{background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border:3px double var(--shade);border-radius:50% 50% 0 0} @media(min-width:960px){main{grid-template-areas:"lead plate" "body plate" "turn plate";grid-template-columns:39fr 61fr;grid-template-rows:auto 1fr auto}}
</style>

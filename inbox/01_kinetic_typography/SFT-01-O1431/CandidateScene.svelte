<script lang="ts">
  import '@fontsource-variable/fraunces';
  let open=$state(false);
</script>
<main class={{open}}>
  
  <h1>Pollen Press</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*27.692)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--spot)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}
      <g transform="translate(244 134)">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*51.429)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--light)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g><g class="key"><text x="0" y="71" text-anchor="middle" textLength="544" lengthAdjust="spacingAndGlyphs" font-size="185" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 71)" >Bloom</text></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C1x1431" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*51.429)+' 0 0)'}><ellipse cx="0" cy="-133" rx="42" ry="124" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask></defs>
        <g mask="url(#C1x1431)">
          <path d="M-76 -287Q233 -238 327 191Q-102 329 -298 109Z" fill="var(--shade)" stroke="none" stroke-width="0" />
          <g class="mark"><text x="4" y="51" text-anchor="middle" textLength="666" lengthAdjust="spacingAndGlyphs" font-size="171" fill="var(--paper)" stroke="var(--ink)" stroke-width="8" transform="rotate(0 4 51)" >PETAL</text></g>
        </g>
      </svg>
    </div>
  </figure>
  <p>{open?'A garden spelled in pollen.':'A name folded inside a petal.'}</p>
  <footer><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close cover':'Open cover'}</button></footer>
  
</main>

<style>
  main { --light:oklch(77.0% 0.102 342.6); --paper: oklch(85.0% 0.053 107.8); --ink: oklch(29.3% 0.054 134.2); --spot: oklch(50.5% 0.155 24.7); --shade: oklch(57.9% 0.112 122.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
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
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;border-radius:50%;background:var(--paper)}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    main {grid-template-areas:"plate lead" "plate body" "plate turn";grid-template-columns:64fr 36fr;grid-template-rows:auto 1fr auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(3vw,5.1dvh)}
    h1 {font-size:min(5.5vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 3.64s ease-in-out infinite alternate}
    @keyframes drift {to{transform:scale(1.3)}}
    .veil {transition:transform 1.23s cubic-bezier(.55,0,.15,1),opacity .82s}
    .mark {animation:type 3.1s ease-in-out infinite alternate}
    @keyframes type {to{transform:translateY(-33px) rotate(-6deg)}}
  }
  
figure{border-radius:0 9rem 0 0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px)} svg{rotate:-14deg;scale:.95}main{border-left:3vw solid var(--spot)}
</style>

<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let open=$state(false);
</script>
<main class={{open}}>
  
  <h1>Liquid Index</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--spot)" stroke-width="12" /></g>
        {/each}
      <g transform="translate(-203 58)">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*27.692)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--spot)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g><g class="key"><text x="0" y="124" text-anchor="middle" textLength="601" lengthAdjust="spacingAndGlyphs" font-size="344" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 124)" >LUX</text></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C1x1432" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <ellipse cx="0" cy="0" rx="338" ry="147" fill="black" stroke="none" stroke-width="0"/>
        </mask></defs>
        <g mask="url(#C1x1432)">
          <circle cx="0" cy="0" r="279" fill="var(--light)" stroke="none" stroke-width="0"/>
          <g class="mark"><text x="0" y="-134" text-anchor="middle" textLength="401" lengthAdjust="spacingAndGlyphs" font-size="131" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 -134)" >IRIS</text></g>
        </g>
      </svg>
    </div>
  </figure>
  <p>{open?'Look for it between wavelengths.':'Colour has an address.'}</p>
  <footer><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close cover':'Open cover'}</button></footer>
  
</main>

<style>
  main { --light:oklch(96.1% 0.132 189.3); --paper: oklch(25.7% 0.084 287.9); --ink: oklch(97.0% 0.024 195.8); --spot: oklch(95.4% 0.134 196.7); --shade: oklch(73.4% 0.210 313.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .open .veil {transform:scale(4) rotate(-23deg);opacity:.08}
  .open button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"plate" "lead" "body" "turn";grid-template-rows:1fr auto auto auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;background:linear-gradient(56deg,var(--paper),var(--spot),var(--shade));border-radius:0 50%}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    main {grid-template-areas:"plate plate" "lead body" "lead turn";grid-template-columns:53fr 47fr;grid-template-rows:1fr auto auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(2.1vw,5.1dvh)}
    h1 {font-size:min(6.9vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 4.16s ease-in-out infinite alternate}
    @keyframes drift {to{transform:rotate(31deg) skewX(7deg)}}
    .veil {transition:transform 1.23s cubic-bezier(.55,0,.15,1),opacity .82s}
    .mark {animation:type 3.1s ease-in-out infinite alternate}
    @keyframes type {to{transform:translateY(-33px) rotate(-6deg)}}
  }
  
figure{background:repeating-linear-gradient(151deg,var(--shade) 0 23px,var(--paper) 23px 61px);border-radius:50% 0}svg{rotate:-14deg;scale:.91} main{border-inline-end:3vw solid var(--spot)}
</style>

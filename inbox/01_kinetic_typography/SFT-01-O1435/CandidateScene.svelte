<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let open=$state(false);
</script>
<main class={{open}}>
  
  <h1>Hana Fold</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -194)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--shade)" stroke-width="9" /></g></g>
        {/each}
      <g class="key"><text x="0" y="93" text-anchor="middle" textLength="334" lengthAdjust="spacingAndGlyphs" font-size="315" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 93)" >ink</text></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C1x1435" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <path d="M-254 -144H248L147 136H-118Z" fill="black" stroke="none" stroke-width="0" />
        </mask></defs>
        <g mask="url(#C1x1435)">
          <circle cx="0" cy="0" r="269" fill="var(--spot)" stroke="none" stroke-width="0"/>
          <g class="mark"><text x="0" y="183" text-anchor="middle" textLength="562" lengthAdjust="spacingAndGlyphs" font-size="182" fill="var(--light)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 183)" >paper</text></g>
        </g>
      </svg>
    </div>
  </figure>
  <p>{open?'The river carries ink home.':'A small word in a paper boat.'}</p>
  <footer><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close cover':'Open cover'}</button></footer>
  
</main>

<style>
  main { --light:oklch(81.9% 0.112 85.2); --paper: oklch(23.6% 0.021 240.9); --ink: oklch(87.8% 0.041 138.5); --spot: oklch(71.0% 0.205 56.9); --shade: oklch(62.9% 0.046 177.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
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
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;border-block:4px double var(--ink)}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    main {grid-template-areas:"plate lead" "plate body" "turn body";grid-template-columns:51fr 49fr;grid-template-rows:auto 1fr auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(3.5vw,5.1dvh)}
    h1 {font-size:min(5.7vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 5.72s ease-in-out infinite alternate}
    @keyframes drift {to{transform:skewX(-16deg)}}
    .veil {transition:transform 1.23s cubic-bezier(.55,0,.15,1),opacity .82s}
    .mark {animation:type 3.1s ease-in-out infinite alternate}
    @keyframes type {to{transform:translateY(-33px) rotate(-6deg)}}
  }
  h1{font-style:italic}
</style>

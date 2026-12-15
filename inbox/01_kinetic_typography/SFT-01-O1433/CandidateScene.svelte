<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let open=$state(false);
</script>
<main class={{open}}>
  
  <h1>Secret Key</h1>
  <figure>
    <svg viewBox="-370 -295 740 590" aria-hidden="true">
      {#each Array.from({length:20},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*56)+' '+(j*0)+')'}><rect x="-450" y="-340" width="28" height="713" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}
      <g class="key"><text x="0" y="81" text-anchor="middle" textLength="411" lengthAdjust="spacingAndGlyphs" font-size="243" fill="var(--spot)" stroke="var(--paper)" stroke-width="7" transform="rotate(0 0 81)" >452</text></g>
    </svg>
    <div class="veil">
      <svg viewBox="-370 -295 740 590" aria-hidden="true">
        <defs><mask id="C1x1433" x="-1010" y="-805" width="2020" height="1610" maskUnits="userSpaceOnUse">
          <rect x="-1000" y="-800" width="2000" height="1600" fill="white"/>
          <rect x="-287" y="-111" width="574" height="221" rx="71" fill="black" stroke="none" stroke-width="0" />
        </mask></defs>
        <g mask="url(#C1x1433)">
          <rect x="-990" y="-797" width="1980" height="1594" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" />
          <g class="mark"><text x="0" y="-151" text-anchor="middle" textLength="561" lengthAdjust="spacingAndGlyphs" font-size="105" fill="var(--ink)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 -151)" >ACCESS</text>{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*43)+' '+(j*0)+')'}><circle cx="-256" cy="183" r="11" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        </g>
      </svg>
    </div>
  </figure>
  <p>{open?'The code was the room number.':'A word waits under the dial.'}</p>
  <footer><button aria-pressed={open} onclick={()=>open=!open}>{open?'Close cover':'Open cover'}</button></footer>
  
</main>

<style>
  main { --light:oklch(56.7% 0.221 285.4); --paper: oklch(16.4% 0.056 278.5); --ink: oklch(90.7% 0.038 281.3); --spot: oklch(70.2% 0.157 283.2); --shade: oklch(56.8% 0.189 282.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  .open .veil {transform:scale(4) rotate(-23deg);opacity:.08}
  .open button {background:var(--ink);color:var(--paper)}
  button {width:100%;min-height:7dvh}
  main {display:grid;box-sizing:border-box;height:100dvh;overflow:clip;grid-template-areas:"lead" "body" "plate" "turn";grid-template-rows:auto auto 1fr auto;gap:2.4dvh 3vw;padding:4dvh 5vw}
  h1 {grid-area:lead;align-self:center;letter-spacing:-.053em;font-size:clamp(2.24rem,9vw,5.3rem);margin:0;line-height:.96}
  p {grid-area:body;align-self:center;letter-spacing:-.025em;margin:0;line-height:1.13;font-size:clamp(1.34rem,5.3vw,2.58rem);text-wrap:balance}
  footer {grid-area:turn;align-self:center}
  figure {position:relative;grid-area:plate;overflow:hidden;margin:0;outline:1px solid}
  .veil,svg {position:absolute;inset:0;width:100%;height:100%}
  svg {overflow:visible}
  @media(min-width:960px){
    main {grid-template-areas:"lead plate" "body plate" "turn plate";grid-template-columns:39fr 61fr;grid-template-rows:1fr auto auto;gap:3.4dvh 4vw;padding:5dvh 4vw}
    p {font-size:min(3vw,5.1dvh)}
    h1 {font-size:min(5.5vw,10.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference) {
    .key {animation:drift 4.68s ease-in-out infinite alternate}
    @keyframes drift {to{transform:scaleX(.73)}}
    .veil {transition:transform 1.23s cubic-bezier(.55,0,.15,1),opacity .82s}
    .mark {animation:type 3.1s ease-in-out infinite alternate}
    @keyframes type {to{transform:translateY(-33px) rotate(-6deg)}}
  }
  h1{text-transform:uppercase}
</style>

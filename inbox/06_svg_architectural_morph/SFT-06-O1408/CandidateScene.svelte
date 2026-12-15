<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Relay Box</h1>
  <figure>
    <svg role="img" aria-label="The signal travels through a bank of holes." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1408" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*89)+' '+(j*0)+')'}><circle cx="-217" cy="-76" r="35" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask>
      </defs>
      <g class="depth">{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <g class="flutter"><rect x="-326" y="-177" width="327" height="254" rx="7" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      <g class="cut">
        <g mask="url(#C6x1408)"><g class="paper"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--shade)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><rect x="-259" y="81" width="515" height="102" rx="19" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      <text x="0" y="162" text-anchor="middle" textLength="201" lengthAdjust="spacingAndGlyphs" font-size="91" fill="var(--spot)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 162)" >07</text>
    </svg>
  </figure>
  <p>The signal travels through a bank of holes.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(93.1% 0.113 177.3); --paper: oklch(22.7% 0.072 275.9); --ink: oklch(97.0% 0.021 183.8); --spot: oklch(92.4% 0.114 184.7); --shade: oklch(70.4% 0.180 301.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"panel" "title" "text" "key";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%);outline:2px solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(13px 10px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(34px,72px) rotate(0deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(0deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel title" "panel text" "panel key";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.4vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.75s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translateY(-61px)}}
    .depth {animation:bed 6.10s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(1deg)}}
  }
  
</style>

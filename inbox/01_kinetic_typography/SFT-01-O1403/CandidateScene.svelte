<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Wax Paper</h1>
  <figure>
    <svg role="img" aria-label="A word melts through the folded sheet." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C1x1403" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <text x="0" y="81" text-anchor="middle" textLength="524" lengthAdjust="spacingAndGlyphs" font-size="289" fill="black" stroke="none" stroke-width="0" transform="rotate(-7 0 81)" >Melt</text>
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:16},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -212)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--light)" stroke-width="9" /></g></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C1x1403)"><g class="paper"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--spot)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><path d="M-321 -251H-91L-321 -76Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
      <g class="word"><text x="0" y="102" text-anchor="middle" textLength="522" lengthAdjust="spacingAndGlyphs" font-size="286" fill="none" stroke="var(--ink)" stroke-width="5" transform="rotate(-7 0 102)" >Melt</text></g>
    </svg>
  </figure>
  <p>A word melts through the folded sheet.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(59.7% 0.221 267.4); --paper: oklch(95.4% 0.042 73.8); --ink: oklch(26.4% 0.081 250.2); --spot: oklch(48.2% 0.222 251.1); --shade: oklch(70.3% 0.221 31.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"panel" "title" "text" "key";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(143deg,var(--shade),transparent 54%);rotate:7deg}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(12px 11px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-26px,72px) rotate(0deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-30deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel panel" "title text" "title key";grid-template-columns:49fr 51fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.8vw,11dvh)}
    p {font-size:min(2.28vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 5.55s cubic-bezier(.3,.64,.42,1) infinite alternate}
    .word {animation:leaf 3.71s ease-in-out infinite alternate;animation-delay:-1.6s}
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translate(-15px,47px) scale(.81)}}
    .depth {animation:bed 5.40s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(1deg)}}
  }
  
figure{scale:.91;rotate:2deg} @media(min-width:955px){figure{rotate:2deg;scale:.92}}
</style>

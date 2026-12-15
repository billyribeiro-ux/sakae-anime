<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Lantern Hall</h1>
  <figure>
    <svg role="img" aria-label="Rows of light descend a folded stair." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1417" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*51)+' '+(j*42)+')'}><circle cx="-194" cy="-188" r="24" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--paper)" stroke="none" stroke-width="0" /></g>
      <g class="flutter"><circle cx="0" cy="0" r="172" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      <g class="cut">
        <g mask="url(#C6x1417)"><g class="paper"><rect x="-299" y="-247" width="598" height="489" rx="15" fill="var(--ink)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*49)+' '+(j*42)+')'}><rect x="-238" y="-137" width="161" height="29" rx="0" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <path d="M-249 207H253" fill="none" stroke="var(--spot)" stroke-width="11" />
    </svg>
  </figure>
  <p>Rows of light descend a folded stair.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(85.4% 0.130 94.8); --paper: oklch(91.0% 0.029 106.5); --ink: oklch(28.9% 0.005 111.6); --spot: oklch(50.3% 0.115 55.7); --shade: oklch(72.9% 0.069 112.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"panel" "title" "text" "key";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(90deg,transparent 50%,color-mix(in oklch,var(--spot) 21%,transparent) 50%);rotate:5deg}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(6px 12px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-2px,72px) rotate(-11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-18deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel panel" "title text" "title key";grid-template-columns:49fr 51fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.8vw,11dvh)}
    p {font-size:min(2.28vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 5.55s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:scaleX(.73)}}
    .depth {animation:bed 4.00s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-3deg)}}
  }
  
figure{scale:.91;rotate:2deg} @media(min-width:955px){figure{rotate:2deg;scale:.92}}
</style>

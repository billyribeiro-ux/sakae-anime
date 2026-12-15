<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Rain Fold</h1>
  <figure>
    <svg role="img" aria-label="Rain finds a channel through the stone." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1409" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <path d="M-164 -179H119L16 193Z" fill="black" stroke="none" stroke-width="0" />
        </mask>
      </defs>
      <g class="depth">{#each Array.from({length:15},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -226)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--paper)" stroke-width="9" /></g></g>
        {/each}</g>
      <g class="flutter">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*63)+' '+(j*0)+')'}><path d="M-171 -253L-261 279" fill="none" stroke="var(--spot)" stroke-width="16" /></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1409)"><g class="paper"><path d="M-292 -237H290L194 257H-112Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><path d="M-292 -237L-111 254L-217 -11Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      <circle cx="154" cy="138" r="59" fill="var(--light)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>Rain finds a channel through the stone.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(83.4% 0.181 108.8); --paper: oklch(89.0% 0.040 120.5); --ink: oklch(26.9% 0.008 125.6); --spot: oklch(48.3% 0.161 69.7); --shade: oklch(70.9% 0.097 126.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "text" "panel" "key";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:var(--paper);border-radius:0 50% 0 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(6px 11px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(30px,72px) rotate(11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-2deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel panel" "title text" "title key";grid-template-columns:49fr 51fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.8vw,11dvh)}
    p {font-size:min(2.28vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.35s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:skewX(-16deg)}}
    .depth {animation:bed 4.00s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(5deg)}}
  }
  
</style>

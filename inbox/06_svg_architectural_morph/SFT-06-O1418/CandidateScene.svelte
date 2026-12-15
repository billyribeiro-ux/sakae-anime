<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Berry Door</h1>
  <figure>
    <svg role="img" aria-label="A leaf shelters a cluster of fruit." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1418" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*112)+' '+(j*-69)+')'}><circle cx="-148" cy="23" r="53" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--light)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*120.0)+' 0 0)'}><circle cx="0" cy="-94" r="103" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1418)"><g class="paper"><path d="M-249 173Q-243 -293 248 -236Q311 267 -249 173Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><path d="M-283 215L184 -163" fill="none" stroke="var(--ink)" stroke-width="19" /></g>
      <circle cx="53" cy="147" r="73" fill="var(--spot)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>A leaf shelters a cluster of fruit.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(55.7% 0.221 266.4); --paper: oklch(17.2% 0.028 193.0); --ink: oklch(89.4% 0.068 157.1); --spot: oklch(85.2% 0.243 119.6); --shade: oklch(53.1% 0.070 192.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "text" "panel" "key";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(19deg,var(--shade),transparent 47%);border-radius:51% 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(7px 13px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-6px,72px) rotate(0deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-20deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel title" "panel text" "panel key";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.4vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 6.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translateY(-61px)}}
    .depth {animation:bed 4.70s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(1deg)}}
  }
  
</style>

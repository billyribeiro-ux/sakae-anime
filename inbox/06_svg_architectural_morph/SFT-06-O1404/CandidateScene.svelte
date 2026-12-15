<script lang="ts">
  import '@fontsource-variable/fraunces';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Rose Cut</h1>
  <figure>
    <svg role="img" aria-label="Petals turn inside a green collar." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1404" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><ellipse cx="0" cy="-114" rx="37" ry="99" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask>
      </defs>
      <g class="depth"><circle cx="0" cy="0" r="240" fill="var(--light)" stroke="none" stroke-width="0"/></g>
      <g class="flutter">{#each Array.from({length:23},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*15.652)+' 0 0)'}><path d="M-9 -264L8 -264L3 -97Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}<circle cx="0" cy="0" r="87" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
      <g class="cut">
        <g mask="url(#C6x1404)"><g class="paper"><circle cx="0" cy="0" r="257" fill="var(--shade)" stroke="none" stroke-width="0"/></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><ellipse cx="0" cy="-114" rx="37" ry="99" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
      <circle cx="0" cy="0" r="57" fill="var(--paper)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>Petals turn inside a green collar.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(79.0% 0.130 25.6); --paper: oklch(26.0% 0.064 177.9); --ink: oklch(93.7% 0.131 138.3); --spot: oklch(82.5% 0.174 106.3); --shade: oklch(56.9% 0.113 182.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "panel" "text" "key";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border-radius:55% 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(9px 13px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(50px,72px) rotate(11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(8deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel panel" "title text" "title key";grid-template-columns:49fr 51fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.8vw,11dvh)}
    p {font-size:min(2.28vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.95s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translate(33px,-28px)}}
    .depth {animation:bed 6.10s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(5deg)}}
  }
  
</style>

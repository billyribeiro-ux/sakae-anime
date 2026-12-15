<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Pilot Lamp</h1>
  <figure>
    <svg role="img" aria-label="A rotating lamp sends a bearing." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1415" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*120.0)+' 0 0)'}><circle cx="0" cy="-161" r="56" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask>
      </defs>
      <g class="depth">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <circle r={18+j*23} stroke="var(--spot)" stroke-width="3" fill="none"/>
        {/each}</g>
      <g class="flutter">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><path d="M0 0L-51 -235H59Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1415)"><g class="paper">{#each Array.from({length:3},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*120.0)+' 0 0)'}><rect x="-82" y="-269" width="165" height="228" rx="32" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g></g>
      </g>
      <g class="ridge"><circle cx="0" cy="0" r="81" fill="var(--ink)" stroke="none" stroke-width="0"/></g>
      <text x="0" y="32" text-anchor="middle" textLength="69" lengthAdjust="spacingAndGlyphs" font-size="94" fill="var(--paper)" stroke="var(--paper)" stroke-width="6" transform="rotate(0 0 32)" >N</text>
    </svg>
  </figure>
  <p>A rotating lamp sends a bearing.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(57.7% 0.203 281.4); --paper: oklch(93.4% 0.039 87.8); --ink: oklch(24.4% 0.074 264.2); --spot: oklch(46.2% 0.204 265.1); --shade: oklch(68.3% 0.203 45.1);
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
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;border:2px solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(12px 10px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(6px,72px) rotate(22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-14deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title panel" "text panel" "key panel";grid-template-columns:37fr 63fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.9vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.35s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:scale(1.3)}}
    .depth {animation:bed 5.40s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(9deg)}}
  }
  
</style>

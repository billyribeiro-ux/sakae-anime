<script lang="ts">
  import '@fontsource-variable/fraunces';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Honey Maze</h1>
  <figure>
    <svg role="img" aria-label="Bees pass between six golden rooms." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1411" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><circle cx="0" cy="-135" r="57" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask>
      </defs>
      <g class="depth">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--shade)" stroke-width="12" fill="none"/>
        {/each}</g>
      <g class="flutter">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><ellipse cx="0" cy="-114" rx="37" ry="99" fill="var(--light)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1411)"><g class="paper"><path d="M0 -272 117 -204 236 -136 235 0 236 136 117 204 0 272 -117 204 -236 136 -235 0 -236 -136 -118 -204Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><circle cx="0" cy="-231" r="26" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
      <circle cx="0" cy="0" r="61" fill="var(--ink)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>Bees pass between six golden rooms.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(78.0% 0.121 324.6); --paper: oklch(86.0% 0.063 89.8); --ink: oklch(30.3% 0.064 116.2); --spot: oklch(51.5% 0.184 6.7); --shade: oklch(58.9% 0.132 104.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"panel" "title" "text" "key";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(ellipse,var(--shade),transparent 71%);border-bottom:2rem solid var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(8px 13px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(22px,72px) rotate(-22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-6deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title key" "panel panel" "text text";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(2.37vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 5.55s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translateX(48px)}}
    .depth {animation:bed 5.40s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-7deg)}}
  }
  
</style>

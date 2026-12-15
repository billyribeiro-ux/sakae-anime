<script lang="ts">
  import '@fontsource-variable/fraunces';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Glitter Kite</h1>
  <figure>
    <svg role="img" aria-label="A ribbon shines between the folds." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1419" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <path d="M0 -181L159 -48L0 141L-158 -48Z" fill="black" stroke="none" stroke-width="0" />
        </mask>
      </defs>
      <g class="depth"><circle cx="0" cy="-46" r="164" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
      <g class="flutter">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <circle r={18+j*16} stroke="var(--ink)" stroke-width="12" fill="none"/>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1419)"><g class="paper"><path d="M0 -274L278 -61L0 279L-278 -61Z" fill="var(--light)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><path d="M-269 -59L0 268L0 -66Z" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      <path d="M0 -268V242" fill="none" stroke="var(--paper)" stroke-width="14" />
    </svg>
  </figure>
  <p>A ribbon shines between the folds.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(80.0% 0.130 28.6); --paper: oklch(88.0% 0.068 153.8); --ink: oklch(32.3% 0.069 180.2); --spot: oklch(53.5% 0.198 70.7); --shade: oklch(60.9% 0.142 168.1);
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
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:conic-gradient(var(--shade),var(--paper),var(--spot),var(--shade));border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(8px 14px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-10px,72px) rotate(11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-22deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel title" "panel text" "key text";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.3vw,11dvh)}
    p {font-size:min(3.37vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:skewX(-16deg)}}
    .depth {animation:bed 5.40s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(5deg)}}
  }
  
</style>

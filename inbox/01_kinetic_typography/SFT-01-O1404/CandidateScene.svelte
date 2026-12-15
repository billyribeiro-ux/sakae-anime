<script lang="ts">
  import '@fontsource-variable/fraunces';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Leaf Type</h1>
  <figure>
    <svg role="img" aria-label="The letters GROW open in a spring wreath." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C1x1404" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <text x="0" y="57" text-anchor="middle" textLength="539" lengthAdjust="spacingAndGlyphs" font-size="173" fill="black" stroke="none" stroke-width="0" transform="rotate(0 0 57)" >GROW</text>
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--light)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*30.0)+' 0 0)'}><ellipse cx="0" cy="-124" rx="48" ry="128" fill="var(--paper)" stroke="var(--paper)" stroke-width="4"/></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C1x1404)"><g class="paper"><ellipse cx="0" cy="0" rx="342" ry="198" fill="var(--shade)" stroke="none" stroke-width="0"/></g></g>
      </g>
      <g class="ridge"><g transform="translate(253 -122)">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*51.429)+' 0 0)'}><ellipse cx="0" cy="-114" rx="37" ry="99" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g></g>
      <g class="word"><text x="0" y="69" text-anchor="middle" textLength="543" lengthAdjust="spacingAndGlyphs" font-size="173" fill="none" stroke="var(--ink)" stroke-width="4" transform="rotate(0 0 69)" >GROW</text></g>
    </svg>
  </figure>
  <p>The letters GROW open in a spring wreath.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(84.0% 0.130 29.6); --paper: oklch(31.0% 0.064 181.9); --ink: oklch(97.0% 0.131 142.3); --spot: oklch(87.5% 0.174 110.3); --shade: oklch(61.9% 0.113 186.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "text" "panel" "key";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;border-radius:50% 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(13px 12px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-30px,72px) rotate(11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-32deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title text" "panel panel" "panel panel" "key key";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,11dvh)}
    p {font-size:min(2.22vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 6.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    .word {animation:leaf 3.71s ease-in-out infinite alternate;animation-delay:-1.6s}
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translate(33px,-28px)}}
    .depth {animation:bed 6.10s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(5deg)}}
  }
  
</style>

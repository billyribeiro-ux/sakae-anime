<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Lunar Dust</h1>
  <figure>
    <svg role="img" aria-label="Stardust gathers in the open orbit." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1413" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <circle cx="37" cy="-74" r="164" fill="black" stroke="none" stroke-width="0"/>
        </mask>
      </defs>
      <g class="depth">{#each Array.from({length:161},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--ink)"/>
        {/each}<circle cx="12" cy="62" r="182" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
      <g class="flutter">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><ellipse cx="0" cy="0" rx="168" ry="57" fill="none" stroke="var(--light)" stroke-width="6"/></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1413)"><g class="paper"><circle cx="0" cy="0" r="252" fill="var(--spot)" stroke="none" stroke-width="0"/></g></g>
      </g>
      <g class="ridge"><ellipse cx="0" cy="0" rx="329" ry="81" fill="none" stroke="var(--light)" stroke-width="24"/></g>
      <circle cx="219" cy="89" r="34" fill="var(--ink)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>Stardust gathers in the open orbit.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(97.0% 0.113 178.3); --paper: oklch(28.2% 0.045 219.4); --ink: oklch(97.0% 0.037 302.1); --spot: oklch(79.1% 0.188 328.8); --shade: oklch(65.1% 0.201 267.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "panel" "text" "key";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(ellipse at top,var(--shade),transparent 58%);border-radius:5rem 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(10px 15px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(14px,72px) rotate(0deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-10deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel title" "panel text" "panel key";grid-template-columns:65fr 35fr;grid-template-rows:1fr auto auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.4vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translate(-15px,47px) scale(.81)}}
    .depth {animation:bed 4.00s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(1deg)}}
  }
  svg{rotate:18deg}
</style>

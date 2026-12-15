<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>North View</h1>
  <figure>
    <svg role="img" aria-label="The instrument sees an approaching ridge." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1405" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <rect x="-252" y="-167" width="507" height="319" rx="139" fill="black" stroke="none" stroke-width="0" />
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--paper)" stroke="none" stroke-width="0" /><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <circle r={18+j*31} stroke="var(--spot)" stroke-width="4" fill="none"/>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1405)"><g class="paper"><rect x="-321" y="-228" width="642" height="461" rx="49" fill="var(--ink)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*42)+' '+(j*0)+')'}><circle cx="-171" cy="204" r="11" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
        {/each}</g>
      <path d="M-139 0H143M0 -91V87" fill="none" stroke="var(--paper)" stroke-width="7" />
    </svg>
  </figure>
  <p>The instrument sees an approaching ridge.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(60.7% 0.203 279.4); --paper: oklch(20.4% 0.051 272.5); --ink: oklch(94.7% 0.035 275.3); --spot: oklch(74.2% 0.144 277.2); --shade: oklch(60.8% 0.173 276.9);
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
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;outline:1px solid}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(10px 14px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(46px,72px) rotate(22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(6deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title key" "panel panel" "text text";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(2.37vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 5.55s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:scale(1.3)}}
    .depth {animation:bed 4.00s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(9deg)}}
  }
  h1{text-transform:uppercase}
</style>

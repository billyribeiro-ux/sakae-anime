<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Wonder Disc</h1>
  <figure>
    <svg role="img" aria-label="Two prisms share a rainbow." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1402" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <path d="M0 -225 41 -112 145 -172 103 -60 222 -39 117 21 195 112 76 91 77 211 0 119 -77 211 -76 91 -195 113 -117 21 -222 -39 -103 -59 -145 -172 -41 -112Z" fill="black" stroke="none" stroke-width="0" />
        </mask>
      </defs>
      <g class="depth">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--shade)" stroke-width="12" /></g>
        {/each}</g>
      <g class="flutter">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <circle r={18+j*18} stroke="var(--ink)" stroke-width="11" fill="none"/>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1402)"><g class="paper"><circle cx="0" cy="0" r="251" fill="var(--spot)" stroke="none" stroke-width="0"/></g></g>
      </g>
      <g class="ridge"><path d="M-136 -19L91 -178L116 146Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
      <circle cx="41" cy="19" r="44" fill="var(--shade)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>Two prisms share a rainbow.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(97.0% 0.095 207.3); --paper: oklch(22.7% 0.065 306.8); --ink: oklch(97.0% 0.030 273.8); --spot: oklch(95.6% 0.097 200.1); --shade: oklch(74.8% 0.167 35.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"panel" "title" "text" "key";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(147deg,var(--paper),var(--light),var(--shade));border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(7px 11px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(58px,72px) rotate(-11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(12deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title text" "panel panel" "panel panel" "key key";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,11dvh)}
    p {font-size:min(2.22vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.75s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:rotate(-19deg)}}
    .depth {animation:bed 4.70s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-3deg)}}
  }
  
</style>

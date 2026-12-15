<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Halo Tape</h1>
  <figure>
    <svg role="img" aria-label="A sliver of iridescent film threads the cuts." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1407" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*113)+' '+(j*0)+')'}><rect x="-266" y="-212" width="78" height="428" rx="38" fill="black" stroke="none" stroke-width="0" /></g>
        {/each}
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      <g class="flutter"><circle cx="0" cy="0" r="238" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      <g class="cut">
        <g mask="url(#C6x1407)"><g class="paper"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--ink)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--light)" stroke-width="12" /></g>
        {/each}</g>
      <circle cx="209" cy="-138" r="72" fill="var(--paper)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>A sliver of iridescent film threads the cuts.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(79.9% 0.086 77.2); --paper: oklch(21.6% 0.016 232.9); --ink: oklch(85.8% 0.032 130.5); --spot: oklch(69.0% 0.158 48.9); --shade: oklch(60.9% 0.035 169.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "panel" "text" "key";grid-template-rows:auto 1fr auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(56deg,var(--spot),var(--shade),var(--light));rotate:-6deg}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(12px 16px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(38px,72px) rotate(-11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(2deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title text" "panel panel" "panel panel" "key key";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,11dvh)}
    p {font-size:min(2.22vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:scaleX(.73)}}
    .depth {animation:bed 5.40s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-3deg)}}
  }
  
figure{scale:.91;rotate:2deg} @media(min-width:955px){figure{rotate:2deg;scale:.92}}
</style>

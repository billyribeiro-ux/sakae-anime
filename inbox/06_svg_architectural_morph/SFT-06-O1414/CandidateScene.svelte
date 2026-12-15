<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Stone Loop</h1>
  <figure>
    <svg role="img" aria-label="An arch returns in its own shadow." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1414" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <path d="M-163 198V-28A163 164 0 0 1 163 -28V198Z" fill="black" stroke="none" stroke-width="0" />
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--spot)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*45.0)+' 0 0)'}><ellipse cx="0" cy="0" rx="192" ry="57" fill="none" stroke="var(--paper)" stroke-width="12"/></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1414)"><g class="paper"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--ink)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*210)+' '+(j*0)+')'}><path d="M-409 263V-59H-189V264H-221V67A78 75 0 0 0 -378 67V264Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <rect x="-323" y="249" width="651" height="17" rx="1" fill="var(--light)" stroke="none" stroke-width="0" />
    </svg>
  </figure>
  <p>An arch returns in its own shadow.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(76.4% 0.181 109.8); --paper: oklch(21.8% 0.005 343.3); --ink: oklch(89.6% 0.019 115.7); --spot: oklch(76.0% 0.092 107.7); --shade: oklch(45.6% 0.120 79.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"panel" "title" "text" "key";grid-template-rows:1fr auto auto auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:repeating-linear-gradient(78deg,transparent 0 33px,color-mix(in oklch,var(--ink) 17%,transparent) 33px 34px);border-radius:0 45%}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(11px 16px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(10px,72px) rotate(11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-12deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title text" "panel panel" "panel panel" "key key";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,11dvh)}
    p {font-size:min(2.22vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.75s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translate(33px,-28px)}}
    .depth {animation:bed 4.70s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(5deg)}}
  }
  
</style>

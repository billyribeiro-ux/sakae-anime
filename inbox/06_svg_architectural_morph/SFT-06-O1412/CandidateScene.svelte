<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Bamboo Door</h1>
  <figure>
    <svg role="img" aria-label="A narrow opening frames the moon." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1412" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <rect x="-215" y="-186" width="439" height="361" rx="0" fill="black" stroke="none" stroke-width="0" />
        </mask>
      </defs>
      <g class="depth"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      <g class="flutter"><circle cx="63" cy="-24" r="127" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      <g class="cut">
        <g mask="url(#C6x1412)"><g class="paper"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--paper)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*124)+' '+(j*0)+')'}><rect x="-276" y="-256" width="21" height="506" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <path d="M-324 203H321" fill="none" stroke="var(--ink)" stroke-width="27" />
    </svg>
  </figure>
  <p>A narrow opening frames the moon.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(83.9% 0.086 78.2); --paper: oklch(92.7% 0.029 92.5); --ink: oklch(28.9% 0.019 215.0); --spot: oklch(48.9% 0.166 49.5); --shade: oklch(60.4% 0.034 189.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "text" "panel" "key";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:var(--shade);outline:2px solid;outline-offset:-1rem}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(9px 14px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(18px,72px) rotate(-11deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-8deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel title" "panel text" "key text";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.3vw,11dvh)}
    p {font-size:min(3.37vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 6.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:rotate(-19deg)}}
    .depth {animation:bed 6.10s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-3deg)}}
  }
  
</style>

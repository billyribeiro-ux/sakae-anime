<script lang="ts">
  import '@fontsource-variable/fraunces';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Shell Garden</h1>
  <figure>
    <svg role="img" aria-label="A shell opens onto a hidden tide." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1410" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <circle cx="0" cy="0" r="165" fill="black" stroke="none" stroke-width="0"/>
        </mask>
      </defs>
      <g class="depth"><rect x="-321" y="-251" width="642" height="502" rx="8" fill="var(--paper)" stroke="none" stroke-width="0" /><path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      <g class="flutter">{#each Array.from({length:11},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -104)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--spot)" stroke-width="9" /></g></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1410)"><g class="paper"><path d="M0 -273 35 -234 80 -261 103 -214 154 -226 161 -174 213 -170 205 -119 254 -100 231 -53 272 -20 236 18 266 61 221 87 236 136 185 148 186 200 134 196 118 246 70 226 41 270 0 237 -41 270 -70 226 -118 246 -134 196 -186 200 -185 148 -236 137 -221 87 -266 61 -236 18 -272 -20 -231 -53 -254 -100 -205 -118 -213 -170 -161 -174 -154 -226 -103 -214 -80 -261 -35 -234Z" fill="var(--light)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*40.0)+' 0 0)'}><rect x="-11" y="-271" width="23" height="111" rx="9" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g>
      <circle cx="-56" cy="85" r="73" fill="var(--ink)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>A shell opens onto a hidden tide.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(75.0% 0.102 355.6); --paper: oklch(14.8% 0.054 298.8); --ink: oklch(87.5% 0.020 43.5); --spot: oklch(69.8% 0.119 2.4); --shade: oklch(62.0% 0.118 288.0);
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
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(143deg,var(--shade),transparent 54%);border-radius:50%}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(7px 12px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(26px,72px) rotate(22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-4deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title panel" "text panel" "key panel";grid-template-columns:37fr 63fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.9vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.95s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:rotate(66deg)}}
    .depth {animation:bed 4.70s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(9deg)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>River Bowl</h1>
  <figure>
    <svg role="img" aria-label="The current bends inside a shallow cup." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1416" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <circle cx="0" cy="44" r="95" fill="black" stroke="none" stroke-width="0"/>
        </mask>
      </defs>
      <g class="depth">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--shade)" stroke-width="12" /></g>
        {/each}</g>
      <g class="flutter">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -94)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--spot)" stroke-width="9" /></g></g>
        {/each}</g>
      <g class="cut">
        <g mask="url(#C6x1416)"><g class="paper"><path d="M-327 -124Q0 498 327 -124Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><ellipse cx="0" cy="-124" rx="327" ry="61" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
      <ellipse cx="0" cy="195" rx="131" ry="29" fill="var(--spot)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>The current bends inside a shallow cup.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(84.9% 0.112 32.2); --paper: oklch(93.7% 0.037 46.5); --ink: oklch(29.9% 0.025 169.0); --spot: oklch(49.9% 0.215 3.5); --shade: oklch(61.4% 0.044 143.6);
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
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:var(--paper);border-block:3px double var(--ink)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(13px 11px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(2px,72px) rotate(-22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-16deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title key" "panel panel" "text text";grid-template-columns:63fr 37fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(7vw,11dvh)}
    p {font-size:min(2.37vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.95s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:rotate(31deg) skewX(7deg)}}
    .depth {animation:bed 6.10s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-7deg)}}
  }
  
</style>

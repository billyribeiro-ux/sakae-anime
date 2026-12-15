<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>White Crane</h1>
  <figure>
    <svg role="img" aria-label="A wing rises through a paper sky." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1406" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <path d="M-216 -102L201 -159L94 79L-177 128Z" fill="black" stroke="none" stroke-width="0" />
        </mask>
      </defs>
      <g class="depth"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
      <g class="flutter"><circle cx="-81" cy="-43" r="99" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      <g class="cut">
        <g mask="url(#C6x1406)"><g class="paper"><circle cx="0" cy="0" r="262" fill="var(--light)" stroke="none" stroke-width="0"/></g></g>
      </g>
      <g class="ridge"><path d="M-301 83L167 199L31 44Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      <path d="M0 92L-145 -199L169 123Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="4" />
    </svg>
  </figure>
  <p>A wing rises through a paper sky.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(63.7% 0.240 248.4); --paper: oklch(25.2% 0.030 175.0); --ink: oklch(97.0% 0.074 139.1); --spot: oklch(93.2% 0.263 101.6); --shade: oklch(61.1% 0.076 174.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {display:grid;grid-template-areas:"title" "text" "panel" "key";grid-template-rows:auto auto 1fr auto;padding:4dvh 5vw;gap:2.6dvh 3vw;box-sizing:border-box;height:100dvh;overflow:clip}
  h1 {grid-area:title;font-size:clamp(2.43rem,9.6vw,6.82rem);letter-spacing:-.06em;margin:0;line-height:.94;align-self:center}
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:linear-gradient(var(--shade),var(--paper));border-radius:0 0 50% 0}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(11px 15px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(42px,72px) rotate(-22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(4deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"panel title" "panel text" "key text";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.3vw,11dvh)}
    p {font-size:min(3.37vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 6.15s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:rotate(31deg) skewX(7deg)}}
    .depth {animation:bed 4.70s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(-7deg)}}
  }
  
</style>

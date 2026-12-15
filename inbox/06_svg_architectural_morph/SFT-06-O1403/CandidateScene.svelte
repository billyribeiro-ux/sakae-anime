<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Tea Shade</h1>
  <figure>
    <svg role="img" aria-label="A folded fan opens on the garden." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1403" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          <circle cx="0" cy="17" r="114" fill="black" stroke="none" stroke-width="0"/>
        </mask>
      </defs>
      <g class="depth"><circle cx="0" cy="17" r="114" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
      <g class="flutter"><circle cx="44" cy="44" r="81" fill="var(--spot)" stroke="none" stroke-width="0"/></g>
      <g class="cut">
        <g mask="url(#C6x1403)"><g class="paper"><path d="M-282 137Q0 -442 282 137Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g></g>
      </g>
      <g class="ridge"><path d="M-268 142L0 263L259 142Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
      <path d="M-202 146H212" fill="none" stroke="var(--light)" stroke-width="6" />
    </svg>
  </figure>
  <p>A folded fan opens on the garden.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(78.9% 0.104 45.2); --paper: oklch(20.6% 0.019 200.9); --ink: oklch(84.8% 0.038 98.5); --spot: oklch(68.0% 0.189 16.9); --shade: oklch(59.9% 0.042 137.3);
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
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(ellipse at top,var(--shade),transparent 58%);border-bottom:3px double}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(8px 12px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(54px,72px) rotate(0deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(10deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title panel" "text panel" "key panel";grid-template-columns:37fr 63fr;grid-template-rows:auto 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(5.9vw,11dvh)}
    p {font-size:min(2.7vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 4.35s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:translate(-15px,47px) scale(.81)}}
    .depth {animation:bed 5.40s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(1deg)}}
  }
  h1{font-style:italic}
</style>

<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let apart=$state(false);
</script>
<main class={{apart}}>
  <h1>Tea Seal</h1>
  <figure>
    <svg role="img" aria-label="A single blossom marks the wrapping." viewBox="-360 -302 720 604">
      <defs>
        <mask id="C6x1420" x="-450" y="-350" width="900" height="700" maskUnits="userSpaceOnUse">
          <rect x="-440" y="-344" width="880" height="688" fill="white"/>
          {#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><ellipse cx="0" cy="-114" rx="37" ry="99" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}
        </mask>
      </defs>
      <g class="depth"><circle cx="0" cy="0" r="202" fill="var(--paper)" stroke="none" stroke-width="0"/></g>
      <g class="flutter"><g transform="translate(110 177)"><circle cx="-54" cy="-71" r="134" fill="var(--ink)" stroke="none" stroke-width="0"/></g></g>
      <g class="cut">
        <g mask="url(#C6x1420)"><g class="paper"><circle cx="0" cy="0" r="211" fill="var(--spot)" stroke="none" stroke-width="0"/></g></g>
      </g>
      <g class="ridge"><path d="M-329 77Q0 9 316 117" fill="none" stroke="var(--shade)" stroke-width="21" /></g>
      <circle cx="0" cy="0" r="37" fill="var(--light)" stroke="none" stroke-width="0"/>
    </svg>
  </figure>
  <p>A single blossom marks the wrapping.</p>
  <button aria-pressed={apart} onclick={()=>apart=!apart}>{apart?'Close layers':'Explode layers'}</button>
</main>
<style>
  main { --light:oklch(96.1% 0.104 195.3); --paper: oklch(25.7% 0.066 293.9); --ink: oklch(97.0% 0.019 201.8); --spot: oklch(95.4% 0.105 202.7); --shade: oklch(73.4% 0.165 319.2);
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
  figure {position:relative;grid-area:panel;overflow:hidden;margin:0;background:radial-gradient(var(--shade) 1px,transparent 1px) 0 0/17px 17px;border-block:6px double}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .cut,.ridge {filter:drop-shadow(9px 15px 7px color-mix(in oklch,var(--ink) 31%,transparent))}
  p {grid-area:text;font-size:clamp(1.24rem,5vw,2.5rem);margin:0;letter-spacing:-.02em;line-height:1.14;align-self:center;text-wrap:balance}
  button {grid-area:key;min-height:7dvh;align-self:center}
  .apart .cut {transform:translate(-14px,72px) rotate(22deg)}
  .apart .ridge {transform:translate(-53px,-91px) rotate(-24deg)}
  .apart button {background:var(--ink);color:var(--paper)}
  @media(min-width:950px) {
    main {grid-template-areas:"title text" "panel panel" "panel panel" "key key";grid-template-columns:54fr 46fr;grid-template-rows:auto 1fr 1fr auto;gap:3dvh 4vw;padding:5dvh 4vw}
    h1 {font-size:min(6.1vw,11dvh)}
    p {font-size:min(2.22vw,5.7dvh)}
  }
  @media(prefers-reduced-motion:no-preference){
    .flutter {animation:leaf 3.75s cubic-bezier(.3,.64,.42,1) infinite alternate}
    
    .cut,.ridge {transition:transform .9s cubic-bezier(.18,.83,.18,1)}
    @keyframes leaf {to{transform:rotate(66deg)}}
    .depth {animation:bed 6.10s ease-in-out infinite alternate}
    @keyframes bed {to{transform:scale(1.12) rotate(9deg)}}
  }
  
</style>

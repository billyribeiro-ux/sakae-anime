<script lang="ts">
  import '@fontsource-variable/unbounded';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 04</small><h1>Fast Lake</h1></header>
  <figure>
    <svg role="img" aria-label="A bolt of lightning holds a still lake." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture3" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><path d="M-73 -267H287L72 -73H297L-229 291L-65 46H-309Z" fill="white" stroke="none" stroke-width="0" /></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture3)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:22},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -291)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}</g><circle cx="-14" cy="7" r="79" fill="var(--paper)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>A bolt of lightning holds a still lake.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(74.9% 0.152 233.0); --paper: oklch(20.0% 0.002 106.6); --ink: oklch(96.8% 0.034 103.4); --spot: oklch(64.4% 0.221 34.0); --shade: oklch(88.2% 0.201 120.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "detail" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:var(--shade)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(18deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster poster poster" "head detail open";grid-template-columns:36fr 41fr 23fr;grid-template-rows:1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 3.45s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translate(-82px,-25px)}}
  }
  
</style>

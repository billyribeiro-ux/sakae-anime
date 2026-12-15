<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 17</small><h1>Lake Fan</h1></header>
  <figure>
    <svg role="img" aria-label="Ripples unfold across pleated paper." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture16" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white">{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*9.75-54)+' 0 202)'}><path d="M0 202L-48 -225L51 -225Z" fill="white" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        </mask>
      </defs>
      
      <g mask="url(#aperture16)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--ink)"/>
        <g class="tide">{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -271)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--shade)" stroke-width="9" /></g></g>
        {/each}</g><circle cx="121" cy="-78" r="97" fill="var(--spot)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>Ripples unfold across pleated paper.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(82.9% 0.096 59.2); --paper: oklch(24.6% 0.018 214.9); --ink: oklch(88.8% 0.035 112.5); --spot: oklch(72.0% 0.175 30.9); --shade: oklch(63.9% 0.039 151.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"detail" "poster" "head" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(-30deg,var(--shade) 15%,transparent 15%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(31deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster head" "poster detail" "poster open";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 3.12s ease-in-out infinite alternate}
    @keyframes drift {to{transform:rotate(11deg) translateX(72px)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 11</small><h1>Velvet Vinyl</h1></header>
  <figure>
    <svg role="img" aria-label="Streetlights turn inside a record." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture10" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><circle cx="0" cy="0" r="253" fill="white" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="97" fill="black" stroke="none" stroke-width="0"/></g>
        </mask>
      </defs>
      <circle cx="0" cy="0" r="82" fill="var(--ink)" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="18" fill="var(--paper)" stroke="none" stroke-width="0"/>
      <g mask="url(#aperture10)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--shade)"/>
        <g class="tide">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--spot)"/>
        {/each}{#each Array.from({length:90},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--light)"/>
        {/each}</g><path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--paper)" stroke="none" stroke-width="0" />
      </g>
    </svg>
  </figure>
  <p>Streetlights turn inside a record.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(92.6% 0.101 91.7); --paper: oklch(18.6% 0.047 302.1); --ink: oklch(90.7% 0.036 49.2); --spot: oklch(61.3% 0.204 17.4); --shade: oklch(44.3% 0.115 299.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"detail" "poster" "head" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(ellipse,var(--shade) 16%,transparent 58%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(25deg)}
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
    @keyframes drift {to{transform:rotate(39deg)}}
  }
  
</style>

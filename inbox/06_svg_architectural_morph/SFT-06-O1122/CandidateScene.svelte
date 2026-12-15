<script lang="ts">
  import '@fontsource-variable/archivo';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 22</small><h1>Parcel Post</h1></header>
  <figure>
    <svg role="img" aria-label="The city travels by express mail." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture21" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><rect x="-281" y="-163" width="562" height="328" rx="21" fill="white" stroke="none" stroke-width="0" /><path d="M-293 -164L0 56L286 -162" fill="none" stroke="black" stroke-width="24" /></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture21)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--ink)"/>
        {/each}</g><circle cx="97" cy="-33" r="67" fill="var(--shade)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>The city travels by express mail.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(85.4% 0.080 15.0); --paper: oklch(61.9% 0.216 32.9); --ink: oklch(20.2% 0.006 285.9); --spot: oklch(94.7% 0.026 90.1); --shade: oklch(34.0% 0.145 286.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:repeating-linear-gradient(70deg,var(--paper) 0 66px,var(--shade) 66px 73px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(36deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster poster poster" "head detail open";grid-template-columns:36fr 41fr 23fr;grid-template-rows:1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 2.46s ease-in-out infinite alternate}
    @keyframes drift {to{transform:rotate(-19deg)}}
  }
  
</style>

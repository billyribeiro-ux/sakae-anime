<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 09</small><h1>Polar Relay</h1></header>
  <figure>
    <svg role="img" aria-label="Frost gathers along the signal trace." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture8" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*60.0)+' 0 0)'}><rect x="-41" y="-267" width="82" height="298" rx="22" fill="white" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        </mask>
      </defs>
      
      <g mask="url(#aperture8)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:24},(_,index)=>index) as j (j)}
          <circle r={18+j*13} stroke="var(--paper)" stroke-width="6" fill="none"/>
        {/each}</g><circle cx="0" cy="0" r="39" fill="var(--ink)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>Frost gathers along the signal trace.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(58.7% 0.205 277.4); --paper: oklch(19.1% 0.060 286.7); --ink: oklch(96.6% 0.003 128.5); --spot: oklch(87.8% 0.189 127.4); --shade: oklch(54.1% 0.132 272.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "open" "detail";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:repeating-linear-gradient(0deg,transparent 0 39px,var(--shade) 39px 40px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(23deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"head detail" "poster poster" "open open";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} button{justify-self:center;min-width:30vw}p{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 2.79s ease-in-out infinite alternate}
    @keyframes drift {to{transform:scale(1.42)}}
  }
  
</style>

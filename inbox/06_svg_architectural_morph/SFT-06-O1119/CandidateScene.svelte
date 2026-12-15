<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 19</small><h1>Deep Rotor</h1></header>
  <figure>
    <svg role="img" aria-label="A camera iris catches a volcanic plume." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture18" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white">{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*72.0)+' 0 0)'}><path d="M-38 0Q-242 -198 50 -269L39 0Z" fill="white" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        </mask>
      </defs>
      
      <g mask="url(#aperture18)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:188},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--paper)"/>
        {/each}<path d="M0 -217 17 -74 94 -196 47 -59 170 -135 68 -33 212 -48 76 0 212 48 68 33 170 135 47 59 94 196 17 74 0 217 -17 74 -94 196 -47 59 -170 135 -68 33 -212 48 -76 0 -212 -48 -68 -33 -170 -135 -47 -59 -94 -196 -17 -74Z" fill="var(--light)" stroke="none" stroke-width="0" /></g>
      </g>
    </svg>
  </figure>
  <p>A camera iris catches a volcanic plume.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(58.7% 0.205 277.4); --paper: oklch(94.4% 0.039 83.8); --ink: oklch(25.4% 0.075 260.2); --spot: oklch(47.2% 0.206 261.1); --shade: oklch(69.3% 0.205 41.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "detail" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(circle,var(--shade) 28%,transparent 29%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(33deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster detail" "poster open" "poster head";grid-template-columns:62fr 38fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 3.78s ease-in-out infinite alternate}
    @keyframes drift {to{transform:rotate(73deg)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 10</small><h1>Flare Index</h1></header>
  <figure>
    <svg role="img" aria-label="A star map spins inside the number eight." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture9" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><text x="4" y="229" text-anchor="middle" textLength="437" lengthAdjust="spacingAndGlyphs" font-size="697" fill="white" stroke="none" stroke-width="0" transform="rotate(0 4 229)" >8</text></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture9)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--shade)"/>
        <g class="tide">{#each Array.from({length:146},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--light)"/>
        {/each}{#each Array.from({length:19},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*18.947)+' 0 0)'}><ellipse cx="0" cy="0" rx="271" ry="118" fill="none" stroke="var(--ink)" stroke-width="3"/></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <p>A star map spins inside the number eight.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(93.1% 0.105 190.3); --paper: oklch(22.7% 0.067 288.9); --ink: oklch(97.2% 0.019 196.8); --spot: oklch(92.4% 0.106 197.7); --shade: oklch(70.4% 0.167 314.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "detail" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(40deg,var(--spot),transparent 48%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(24deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"open poster" "head poster" "detail poster";grid-template-columns:35fr 65fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} header{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 3.12s ease-in-out infinite alternate}
    @keyframes drift {to{transform:rotate(-44deg)}}
  }
  
</style>

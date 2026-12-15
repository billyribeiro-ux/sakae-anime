<script lang="ts">
  import '@fontsource-variable/newsreader';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 13</small><h1>Vesper Jar</h1></header>
  <figure>
    <svg role="img" aria-label="The rim catches a small evening storm." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture12" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><rect x="-167" y="-187" width="334" height="409" rx="56" fill="white" stroke="none" stroke-width="0" /><rect x="-192" y="-244" width="383" height="44" rx="8" fill="white" stroke="none" stroke-width="0" /></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture12)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:113},(_,index)=>index) as j (j)}
          <circle cx={j*239%834-418} cy={j*191%618-309} r={1+j%6} fill="var(--paper)"/>
        {/each}</g><path d="M-131 143L-78 -49L0 126L39 9L138 157Z" fill="var(--ink)" stroke="none" stroke-width="0" /><path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--shade)" stroke="none" stroke-width="0" />
      </g>
    </svg>
  </figure>
  <p>The rim catches a small evening storm.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(97.3% 0.061 100.4); --paper: oklch(90.7% 0.016 73.7); --ink: oklch(25.4% 0.015 302.4); --spot: oklch(46.6% 0.127 24.6); --shade: oklch(44.1% 0.069 251.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "detail" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(circle at bottom,var(--spot),transparent 53%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(27deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster head" "poster detail" "poster open";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 4.11s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateY(69px)}}
  }
  
</style>

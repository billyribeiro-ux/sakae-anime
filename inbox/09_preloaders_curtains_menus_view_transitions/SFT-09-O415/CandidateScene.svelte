<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import type { Attachment } from 'svelte/attachments';
  const play: Attachment<HTMLElement> = node => {
    const rest = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('i'),(layer,j)=>
      layer.animate([{transform:"scale(.77) rotate(-11deg)"},{transform:"scale(1) rotate(9deg)"}], {
        duration:2396, delay:-j*147, iterations:Infinity,
        direction:'alternate', easing:'cubic-bezier(.42,0,.32,1)'
      })
    );
    function sync() {
      for (const track of tracks) {
        if (rest.matches || document.hidden) track.pause();
        else track.play();
      }
    }
    sync();
    rest.addEventListener('change',sync);
    document.addEventListener('visibilitychange',sync);
    return ()=>{
      for (const track of tracks) track.cancel();
      rest.removeEventListener('change',sync);
      document.removeEventListener('visibilitychange',sync);
    };
  };
</script>

<main>
  <header><small>Vortex Bureau</small><h1>Vortex</h1></header>
  <div class="stack" role="img" aria-label="Cut mirrors held inside a turning optical barrel" {@attach play}>
    {#each Array.from({length:15},(_,j)=>j) as j (j)}
      <i style:--j={j}></i>
    {/each}
  </div>
  <button popovertarget="vortexnote">Glass index ↗</button>
  <aside popover="auto" id="vortexnote">
    <h2>Glass index</h2>
    <p>Every lens turns on a separate collar. A quarter turn closes the field.</p>
    <button popovertarget="vortexnote" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(25.7% 0.036 265.6); --ink: oklch(98.3% 0.010 228.9); --spot: oklch(79.3% 0.106 256.6); --shade: oklch(68.2% 0.126 312.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; grid-template-areas:"h" "s" "b";grid-template-rows:1fr minmax(0,3fr) 1fr;
    height:100dvh; padding:4vw; box-sizing:border-box; overflow:clip; text-align:center;
    place-items:center; gap:2dvh;container-type:inline-size }
  header { grid-area:h }
  small {font:500 clamp(.67rem,1cqi,1rem) monospace; text-transform:uppercase; letter-spacing:.16em}
  h1 {font:inherit;font-size:min(17.5vw,13dvh);letter-spacing:-.07em;margin:.18em 0 0;line-height:1}
  .stack { grid-area:s;position:relative; width:min(83vw,48dvh); aspect-ratio:1;container-type:inline-size }
  main>button {grid-area:b}
  aside { max-width:min(80vw,26rem);padding:clamp(1.5rem,4vw,3rem); box-sizing:border-box;
    background:var(--paper); color:var(--ink); border:1px solid; text-align:left }
  aside::backdrop {background:oklch(0% 0 0/.5)}
  h2 {font:inherit;font-size:clamp(1.5rem,3vw,2.3rem);margin:0}
  p {font:400 1.1rem/1.46 system-ui;margin:1.5rem 0}
  @media (prefers-reduced-motion:no-preference) {
    aside {transition:opacity .35s, translate .35s, display .35s allow-discrete, overlay .35s allow-discrete}
    aside:not(:popover-open) {opacity:0;translate:0 2rem}
    @starting-style {aside:popover-open {opacity:0; translate:0 2rem}}
  }
  @media(min-width:768px) {.stack {width:min(76vw,52dvh)}}
  @media(min-width:1200px) {
    .stack {width:min(46vw,78dvh)}
    h1 {font-size:7.5vw}
    main {grid-template-rows:1fr minmax(0,4fr) 1fr} h1{font-size:9dvh} .stack {width:min(58dvh,64vw)}
  }
  .stack {display:grid;place-items:center}
  i {grid-area:1/1;aspect-ratio:1; background:linear-gradient(75deg,var(--paper),var(--spot));border-radius:50%;clip-path:polygon(0 50%,100% 0,50% 100%);rotate:calc(var(--j)*24deg);background:linear-gradient(42deg,var(--paper),var(--spot) 51%,var(--ink));width:calc(96% - var(--j)*5%)}
</style>

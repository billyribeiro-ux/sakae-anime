<script lang="ts">
  import '@fontsource-variable/newsreader';
  import type { Attachment } from 'svelte/attachments';
  const play: Attachment<HTMLElement> = node => {
    const rest = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('i'),(layer,j)=>
      layer.animate([{translate:"-9% 0"},{translate:"10% 0"}], {
        duration:2268, delay:-j*147, iterations:Infinity,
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
  <header><small>Portico Bureau</small><h1>Portico</h1></header>
  <div class="stack" role="img" aria-label="An arched wall with a deepening colonnade" {@attach play}>
    <div class="light"></div>{#each Array.from({length:11},(_,j)=>j) as j (j)}
      <i style:--j={j}></i>
    {/each}
  </div>
  <button popovertarget="porticonote">Tour desk ↗</button>
  <aside popover="auto" id="porticonote">
    <h2>Tour desk</h2>
    <p>The guided walk starts at the north columns and ends in the sculpture court.</p>
    <button popovertarget="porticonote" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(85.0% 0.020 72.5); --ink: oklch(27.9% 0.027 359.7); --spot: oklch(42.3% 0.100 34.4); --shade: oklch(50.6% 0.041 68.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; grid-template-areas:"h" "s" "b";grid-template-rows:1fr minmax(0,3fr) 1fr;
    height:100dvh; padding:4vw; box-sizing:border-box; overflow:clip; text-align:center;
    place-items:center; gap:2dvh;container-type:inline-size }
  header { grid-area:h }
  small {font:500 clamp(.67rem,1cqi,1rem) monospace; text-transform:uppercase; letter-spacing:.16em}
  h1 {font:inherit;font-size:min(15.0vw,13dvh);letter-spacing:-.07em;margin:.18em 0 0;line-height:1}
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
    h1 {font-size:6.4vw}
    main {grid-template-areas:"s h" "s b";grid-template-columns:52fr 39fr;grid-template-rows:1fr 1fr;text-align:left} header{align-self:end} button{justify-self:start;align-self:start}
  }
  .stack {display:flex; align-items:center; justify-content:center; gap:.32cqi; isolation:isolate}
  .light {position:absolute;width:54%;height:auto;aspect-ratio:1;border-radius:50%;background:var(--spot);top:18%;left:21%;z-index:-1}
  i {height:calc(46% + 35% * sin(var(--j) * .69rad)); flex:1; background:var(--paper);border:1.5cqi solid var(--ink);border-radius:50% 50% 0 0;transform:scale(calc(1 - var(--j)*.071));grid-area:1/1;width:80%;height:100%} .stack{display:grid;place-items:center;grid-template-columns:100%; grid-template-rows:100%}
</style>

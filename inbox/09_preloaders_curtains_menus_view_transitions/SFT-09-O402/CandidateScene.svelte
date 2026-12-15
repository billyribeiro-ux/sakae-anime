<script lang="ts">
  import '@fontsource-variable/archivo';
  import type { Attachment } from 'svelte/attachments';
  const play: Attachment<HTMLElement> = node => {
    const rest = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('i'),(layer,j)=>
      layer.animate([{rotate:(-23+j*5)+"deg"},{rotate:(-12+j*7)+"deg"}], {
        duration:1564, delay:-j*130, iterations:Infinity,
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
  <header><small>Plakat Bureau</small><h1>Plakat</h1></header>
  <div class="stack" role="img" aria-label="An offset-print edition taped to a folded wall" {@attach play}>
    {#each Array.from({length:8},(_,j)=>j) as j (j)}
      <i style:--j={j}></i>
    {/each}
  </div>
  <button popovertarget="plakatnote">Ticket desk ↗</button>
  <aside popover="auto" id="plakatnote">
    <h2>Ticket desk</h2>
    <p>Edition of 60. Two passes of ultramarine on 240 gsm rag paper.</p>
    <button popovertarget="plakatnote" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(61.9% 0.216 32.9); --ink: oklch(20.2% 0.006 285.9); --spot: oklch(94.7% 0.026 90.1); --shade: oklch(34.0% 0.145 286.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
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
    main {grid-template-areas:"h s" "b s";grid-template-columns:39fr 52fr;grid-template-rows:1fr 1fr;text-align:left} header{align-self:end} button{justify-self:start;align-self:start}
  }
  .stack {display:grid;place-items:center;perspective:830px}
  i {grid-area:1/1; background:var(--ink);height:57%;width:55%;border:1px solid var(--paper);
    rotate:calc((var(--j) - 4) * 6deg);transform-origin:6% 93%}
  i:nth-child(2n) {background:var(--spot)}
  i::after {content:"Plakat"; display:block;margin:5%; font-size:10cqi;letter-spacing:-.08em;color:var(--paper);
    border-block:1px solid; line-height:1.6}
  i::before {content:"";display:block;height:16%;margin:5%;background:repeating-linear-gradient(90deg,var(--paper) 0 .5cqi,transparent .5cqi 1.1cqi)}
</style>

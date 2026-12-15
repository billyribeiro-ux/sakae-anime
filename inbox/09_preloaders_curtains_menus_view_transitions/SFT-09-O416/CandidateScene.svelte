<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  import type { Attachment } from 'svelte/attachments';
  const play: Attachment<HTMLElement> = node => {
    const rest = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('i'),(layer,j)=>
      layer.animate([{translate:(j*2-12)+"% "+((j-6)*35)+"%"},{translate:(-j*4+24)+"% "+((j-6)*39)+"%"}], {
        duration:2460, delay:-j*147, iterations:Infinity,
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
  <div class="stack" role="img" aria-label="Levitating cut slabs descending a flight of stairs" {@attach play}>
    {#each Array.from({length:13},(_,j)=>j) as j (j)}
      <i style:--j={j}></i>
    {/each}
  </div>
  <header><small>Quarry Bureau</small><h1>Quarry</h1></header>
  <button popovertarget="quarrynote">Stone catalogue ↗</button>
  <aside popover="auto" id="quarrynote">
    <h2>Stone catalogue</h2>
    <p>Sandstone sawn across the grain. Small iron deposits appear at each cut.</p>
    <button popovertarget="quarrynote" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(86.0% 0.032 86.5); --ink: oklch(23.9% 0.006 91.6); --spot: oklch(45.3% 0.128 35.7); --shade: oklch(67.9% 0.077 92.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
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
    main {grid-template-areas:"s h" "s b";grid-template-columns:54fr 38fr;grid-template-rows:1fr 1fr;text-align:right} header{align-self:end} button{justify-self:end;align-self:start} .stack{rotate:8deg}
  }
  .stack {display:grid;place-items:center}
  i {grid-area:1/1;width:18%;height:47%;margin-bottom:47%;transform-origin:50% 100%;width:65%;height:15%;transform:skewY(-11deg);translate:calc((var(--j) - 6)*2%) calc((var(--j) - 6)*42%);margin:0;border:1px solid var(--paper);background:linear-gradient(20deg,var(--shade),var(--ink))}
</style>

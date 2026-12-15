<script lang="ts">
  import '@fontsource-variable/jetbrains-mono';
  import type { Attachment } from 'svelte/attachments';
  const play: Attachment<HTMLElement> = node => {
    const rest = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('i'),(layer,j)=>
      layer.animate([{transform:"rotateY(32deg)"},{transform:"rotateY(-24deg)"}], {
        duration:2652, delay:-j*147, iterations:Infinity,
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
  <header><small>Wayline Bureau</small><h1>Wayline</h1></header>
  <div class="stack" role="img" aria-label="A tilted set of flight strips rising from the desk" {@attach play}>
    {#each Array.from({length:7},(_,j)=>j) as j (j)}
      <i style:--j={j}></i>
    {/each}
  </div>
  <button popovertarget="waylinenote">Flight card ↗</button>
  <aside popover="auto" id="waylinenote">
    <h2>Flight card</h2>
    <p>The upper strip records flight level. The lower strip carries crossing time.</p>
    <button popovertarget="waylinenote" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(18.4% 0.052 270.5); --ink: oklch(92.7% 0.035 273.3); --spot: oklch(72.2% 0.145 275.2); --shade: oklch(58.8% 0.175 274.9);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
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
    main {grid-template-rows:1fr minmax(0,4fr) 1fr} h1{font-size:9dvh} .stack {width:min(58dvh,64vw)}
  }
  .stack {display:grid;place-items:center;perspective:830px}
  i {grid-area:1/1; background:var(--ink);height:57%;width:55%;border:1px solid var(--paper);
    rotate:calc((var(--j) - 4) * 6deg);transform-origin:6% 93%}
  i:nth-child(2n) {background:var(--spot)}
  i::after {content:"Wayline"; display:block;margin:5%; font-size:10cqi;letter-spacing:-.08em;color:var(--paper);
    border-block:1px solid; line-height:1.6}
  i::before {content:"";display:block;height:16%;margin:5%;background:repeating-linear-gradient(90deg,var(--paper) 0 .5cqi,transparent .5cqi 1.1cqi)} i{height:24%;width:72%;rotate:-12deg; translate:0 calc((var(--j) - 3) * 38%)} i::after {margin:1% 5%;font-size:7cqi} i::before {margin:4% 5% 0}
  .stack {scale:.72;transform:translateY(4%)}
  .stack {scale:.57;transform:translateY(7%)}
  @media (max-width:768px){.stack {scale:.72}}
</style>

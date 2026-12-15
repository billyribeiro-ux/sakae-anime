<script lang="ts">
  import '@fontsource-variable/unbounded';
  import type { Attachment } from 'svelte/attachments';
  const play: Attachment<HTMLElement> = node => {
    const rest = matchMedia('(prefers-reduced-motion: reduce)');
    const tracks = Array.from(node.querySelectorAll('i'),(layer,j)=>
      layer.animate([{rotate:(j*8-16)+"deg"},{rotate:(j*29-35)+"deg"}], {
        duration:2332, delay:-j*147, iterations:Infinity,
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
  <header><small>Chop Bureau</small><h1>Chop</h1></header>
  <div class="stack" role="img" aria-label="A stack of cut concert handbills rotating into a jagged star" {@attach play}>
    {#each Array.from({length:6},(_,j)=>j) as j (j)}
      <i style:--j={j}></i>
    {/each}
  </div>
  <button popovertarget="chopnote">Release notes ↗</button>
  <aside popover="auto" id="chopnote">
    <h2>Release notes</h2>
    <p>First pressing on orange vinyl. Side B was recorded at a single rehearsal.</p>
    <button popovertarget="chopnote" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(67.3% 0.217 34.5); --ink: oklch(18.5% 0.020 293.5); --spot: oklch(96.6% 0.032 87.3); --shade: oklch(30.1% 0.104 313.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Unbounded Variable',sans-serif;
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
  h1 {font:inherit;font-size:min(26.2vw,13dvh);letter-spacing:-.07em;margin:.18em 0 0;line-height:1}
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
    h1 {font-size:11.2vw}
    main {grid-template-areas:"h s" "b s";grid-template-columns:39fr 52fr;grid-template-rows:1fr 1fr;text-align:left} header{align-self:end} button{justify-self:start;align-self:start}
  }
  .stack {display:grid;place-items:center;perspective:830px}
  i {grid-area:1/1; background:var(--ink);height:57%;width:55%;border:1px solid var(--paper);
    rotate:calc((var(--j) - 4) * 6deg);transform-origin:6% 93%}
  i:nth-child(2n) {background:var(--spot)}
  i::after {content:"Chop"; display:block;margin:5%; font-size:10cqi;letter-spacing:-.08em;color:var(--paper);
    border-block:1px solid; line-height:1.6}
  i::before {content:"";display:block;height:16%;margin:5%;background:repeating-linear-gradient(90deg,var(--paper) 0 .5cqi,transparent .5cqi 1.1cqi)} i{width:74%;height:65%;clip-path:polygon(0 0,100% 0,83% 50%,100% 100%,0 100%,15% 50%)} i::after {margin:0 18%;font-size:9cqi}
  .stack {scale:.63; transform:translateX(9%)}
  @media(max-width:767px){.stack {scale:.59;transform:translateX(12%)}}
  .stack {scale:.59; transform:translateX(0); rotate:-12deg}
  i {width:70%;height:59%;transform-origin:50% 50%;clip-path:polygon(0 0,100% 0,36% 36%,100% 50%,36% 65%,100% 100%,0 100%,20% 50%)}
  i:nth-child(even){background:var(--shade)}
  i::before {height:0}
  i::after {content:"";width:12%;height:32%;background:var(--spot);margin:25% 12%}
  main {background:var(--paper); --paper:oklch(86% .2 118);--shade:oklch(62% .22 25)}
  @media(min-width:1200px){ .stack {scale:.74} }
</style>

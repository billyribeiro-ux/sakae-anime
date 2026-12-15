<script lang="ts">
  import '@fontsource-variable/space-grotesk';

</script>

<main>
  <header><small>Quicksilver Bureau</small><h1>Quicksilver</h1></header>
  <div class="stack" role="img" aria-label="An optical liquid surface pulled by a shifting gloss">
    <i></i>
  </div>
  <button popovertarget="quicksilvernote">Material sample ↗</button>
  <aside popover="auto" id="quicksilvernote">
    <h2>Material sample</h2>
    <p>Polished tin on a black acrylic ground. Hold the sample against indirect light.</p>
    <button popovertarget="quicksilvernote" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.4% 0.041 214.1); --ink: oklch(27.2% 0.071 281.8); --spot: oklch(45.2% 0.203 307.0); --shade: oklch(54.4% 0.072 257.8);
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
  h1 {font:inherit;font-size:min(9.5vw,13dvh);letter-spacing:-.07em;margin:.18em 0 0;line-height:1}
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
    h1 {font-size:4.1vw}
    main {grid-template-areas:"s h" "s b";grid-template-columns:52fr 39fr;grid-template-rows:1fr 1fr;text-align:left} header{align-self:end} button{justify-self:start;align-self:start}
  }
  @property --spinquicksilver {syntax:"<angle>";inherits:false;initial-value:0deg}
  @keyframes spin {to {--spinquicksilver:360deg}}
  i {display:block; width:100%;height:100%;border-radius:50%;background:repeating-conic-gradient(from var(--spinquicksilver),var(--ink),var(--paper) 11deg,var(--spot) 43deg,var(--shade) 86deg,var(--ink) 120deg);position:relative}
  i::after {content:"";position:absolute;inset:24%;border-radius:50%;background:var(--paper)}
  @media(prefers-reduced-motion:no-preference) { i {animation:spin 6s linear infinite} } i{border-radius:63% 37% 71% 29%} i::after{border-radius:34% 66%}
</style>

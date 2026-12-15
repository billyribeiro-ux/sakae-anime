<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { source } from "./plate";
  let split=$state(42);
  let swapped=$state(false);
</script>
<main>
  <header><small>Folio　/　09</small><small>MET　10497</small></header>
  <div><h1>Oxbow</h1><p>Thomas Cole　·　1836</p></div>
  <figure class={{swapped}} style:--edge={split+"%"}><img src={source} alt="View from Mount Holyoke" /><span aria-hidden="true"><img src={source} alt="View from Mount Holyoke" /></span><i></i></figure>
  <footer><button onclick={()=>swapped=!swapped} aria-pressed={swapped}>Reverse</button><input type="range" aria-label="Proof boundary" bind:value={split}/></footer>
</main>
<style>
  main {--tone:oklch(from #132824 l c h);--ink:oklch(from #f4f3cf l c h);--spot:oklch(from #d7ef67 l c h);background:var(--tone);color:var(--ink);position:relative;isolation:isolate;min-height:100dvh;overflow:clip;font:500 13px/1.4 system-ui}
  h1 {font:730 clamp(3.4rem,16vw,16rem)/.93 'Bricolage Grotesque Variable',serif;letter-spacing:-.063em;margin:0}
  small {font:500 11px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em}
  button,input {min-width:48px;min-height:46px;cursor:pointer;color:inherit;accent-color:var(--spot)}
  button {padding:0 1.4em;border:1px solid;border-radius:3em;background:transparent;font:inherit}
  :focus-visible {outline:3px double currentColor;outline-offset:3px}
  @media (hover: hover) and (pointer: fine) {button:hover{box-shadow:inset 0 0 0 1px}}
main{display:grid;align-content:space-between;padding:4vh 5vw;gap:2vh}header,footer{display:flex;align-items:center;justify-content:space-between} figure{height:50dvh;grid-row:2} h1{font-style:italic} @media(min-width:880px){main{grid-template-columns:52% 43%;grid-template-rows:auto 1fr auto;padding:4vh 4vw;justify-content:space-between;align-items:center}figure{height:92dvh;grid-area:1/1/4/2}h1{font-size:8.3vw}}
  figure {margin:0;position:relative;overflow:hidden;background:var(--spot);isolation:isolate}
  img {position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  p {margin:1rem 0 0;font:500 clamp(.95rem,1.45vw,1.35rem)/1.35 system-ui;max-width:31ch}
  input {width:min(43vw,240px)}
  @media(prefers-reduced-motion:no-preference){figure{animation:print-in 1.65s cubic-bezier(.2,.72,.1,1)}}
  @keyframes print-in{from{opacity:.45;scale:.93} to{opacity:1;scale:1}}

  span {position:absolute;inset:0;clip-path:inset(0 0 0 var(--edge))}
  figure:not(.swapped) span img,.swapped > img {filter:hue-rotate(155deg)}
  i {position:absolute;left:var(--edge);width:2px;height:100%;background:white;box-shadow:0 0 0 1px #0006}

</style>

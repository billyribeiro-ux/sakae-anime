<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  import { source } from "./plate";
  let x=$state(38), y=$state(50), zoom=$state(2.4);
  function follow(event:PointerEvent & {currentTarget:EventTarget & HTMLElement}){
    const r=event.currentTarget.getBoundingClientRect();
    x=100*(event.clientX-r.left)/r.width;
    y=100*(event.clientY-r.top)/r.height;
  }
</script>
<main>
  <header><small>Folio　/　12</small><small>MET　438822</small></header>
  <div><h1>Repast</h1><p>Henri Rousseau (le Douanier)　·　ca. 1907</p></div>
  <figure onpointermove={follow} onpointerdown={follow} style:--x={x+"%"} style:--y={y+"%"} style:--z={zoom}><img src={source} alt="The Repast of the Lion" /><span aria-hidden="true"><img src={source} alt="The Repast of the Lion" /></span></figure>
  <footer><button onclick={()=>{x=(x+25)%100;y=50}}>Next detail</button><input aria-label="Lens power" type="range" min="1" max="4" step=".1" bind:value={zoom}/></footer>
</main>
<style>
  main {--tone:oklch(from #132824 l c h);--ink:oklch(from #f4f3cf l c h);--spot:oklch(from #d7ef67 l c h);background:var(--tone);color:var(--ink);position:relative;isolation:isolate;min-height:100dvh;overflow:clip;font:500 13px/1.4 system-ui}
  h1 {font:730 clamp(3.4rem,16vw,16rem)/.93 'Bricolage Grotesque Variable',serif;letter-spacing:-.063em;margin:0}
  small {font:500 11px/1.5 ui-monospace,monospace;text-transform:uppercase;letter-spacing:.12em}
  button,input {min-width:48px;min-height:46px;cursor:pointer;color:inherit;accent-color:var(--spot)}
  button {padding:0 1.4em;border:1px solid;border-radius:3em;background:transparent;font:inherit}
  :focus-visible {outline:3px double currentColor;outline-offset:3px}
  @media (hover: hover) and (pointer: fine) {button:hover{box-shadow:inset 0 0 0 1px}}
main{display:flex;flex-direction:column;justify-content:space-between;padding:3vh 5vw;gap:2vh}header,footer{display:flex;align-items:center;justify-content:space-between} figure{height:49dvh;clip-path:polygon(0 6%,100% 0,100% 94%,0 100%)} @media(min-width:900px){figure{height:55dvh}h1{font-size:16dvh}div{display:flex;align-items:center;justify-content:space-between}}
  figure {margin:0;position:relative;overflow:hidden;background:var(--spot);isolation:isolate}
  img {position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
  p {margin:1rem 0 0;font:500 clamp(.95rem,1.45vw,1.35rem)/1.35 system-ui;max-width:31ch}
  input {width:min(43vw,240px)}
  @media(prefers-reduced-motion:no-preference){figure{animation:print-in 1.65s cubic-bezier(.2,.72,.1,1)}}
  @keyframes print-in{from{opacity:.45;scale:.93} to{opacity:1;scale:1}}

  span{position:absolute;inset:0;clip-path:circle(21% at var(--x) var(--y));background:white}
  span img {scale:var(--z);transform-origin:var(--x) var(--y);filter:contrast(1.14)}
  figure{touch-action:pan-y;cursor:crosshair}
  figure > img {filter:brightness(.63)}

</style>

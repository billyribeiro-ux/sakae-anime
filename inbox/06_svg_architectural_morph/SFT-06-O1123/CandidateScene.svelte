<script lang="ts">
  import '@fontsource-variable/newsreader';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 23</small><h1>Hill Fold</h1></header>
  <figure>
    <svg role="img" aria-label="A temple is folded into a map." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture22" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><path d="M-291 -146L-103 -211L99 -151L302 -209V164L101 219L-99 162L-291 212Z" fill="white" stroke="none" stroke-width="0" /><path d="M-108 -239V251M99 -238V241" fill="none" stroke="black" stroke-width="9" /></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture22)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide"><path d="M-480 64L-346 -133L-208 47L-130 -35L-42 31L89 -114L177 11L277 -83L473 64V380H-480Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g><circle cx="102" cy="-72" r="77" fill="var(--ink)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>A temple is folded into a map.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(97.3% 0.061 100.4); --paper: oklch(22.3% 0.029 60.8); --ink: oklch(93.7% 0.040 80.9); --spot: oklch(78.9% 0.112 69.2); --shade: oklch(57.7% 0.149 40.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'Newsreader Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:1em }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"detail" "poster" "head" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(ellipse,var(--light),transparent 69%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(37deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"head poster" "detail poster" "open poster";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 2.79s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateX(-55px)}}
  }
  
</style>

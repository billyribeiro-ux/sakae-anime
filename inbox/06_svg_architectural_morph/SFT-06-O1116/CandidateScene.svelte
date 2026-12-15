<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 16</small><h1>Cut Stone</h1></header>
  <figure>
    <svg role="img" aria-label="A forest is carved from the base of a column." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture15" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><rect x="-104" y="-204" width="208" height="406" rx="2" fill="white" stroke="none" stroke-width="0" />{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*451)+')'}><rect x="-184" y="-249" width="368" height="41" rx="4" fill="white" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        </mask>
      </defs>
      
      <g mask="url(#aperture15)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:9},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*78)+' '+(j*0)+')'}><path d="M-357 347L-316 -139L-257 347Z" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="32" cy="-99" r="57" fill="var(--paper)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>A forest is carved from the base of a column.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(80.4% 0.144 74.8); --paper: oklch(89.6% 0.036 81.3); --ink: oklch(30.0% 0.020 66.9); --spot: oklch(53.3% 0.093 74.9); --shade: oklch(61.3% 0.036 71.6);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "detail" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(0deg,var(--shade) 40%,transparent 40%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(30deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster detail" "poster open" "poster head";grid-template-columns:62fr 38fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 2.79s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translate(46px,-23px)}}
  }
  
</style>

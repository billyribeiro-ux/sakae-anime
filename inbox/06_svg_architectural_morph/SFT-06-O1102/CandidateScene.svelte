<script lang="ts">
  import '@fontsource-variable/archivo';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 02</small><h1>Palm City</h1></header>
  <figure>
    <svg role="img" aria-label="A skyline rests in the palm of your hand." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture1" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><rect x="-179" y="-25" width="362" height="259" rx="81" fill="white" stroke="none" stroke-width="0" />{#each Array.from({length:4},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*95)+' '+(j*0)+')'}><rect x="-179" y="-203" width="72" height="295" rx="35" fill="white" stroke="none" stroke-width="0" /></g>
        {/each}<path d="M-138 46L-281 -28L-314 21L-102 219Z" fill="white" stroke="none" stroke-width="0" /></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture1)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--shade)"/>
        <g class="tide"><circle cx="45" cy="-95" r="107" fill="var(--spot)" stroke="none" stroke-width="0"/></g>{#each Array.from({length:18},(_,index)=>index) as j (j)}
          <rect x={-460+j*52} y={-127+j*89%189} width={32+j%4*8} height="540" fill="var(--ink)"/>
        {/each}{#each Array.from({length:12},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*39)+')'}><rect x="-456" y="-281" width="914" height="22" rx="0" fill="var(--light)" stroke="none" stroke-width="0" /></g>
        {/each}
      </g>
    </svg>
  </figure>
  <p>A skyline rests in the palm of your hand.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(85.4% 0.080 15.0); --paper: oklch(91.8% 0.023 93.3); --ink: oklch(24.2% 0.006 56.1); --spot: oklch(48.2% 0.216 263.3); --shade: oklch(67.6% 0.214 34.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"detail" "poster" "head" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:var(--paper)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(16deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster head" "poster detail" "poster open";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 2.79s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateY(83px)}}
  }
  
</style>

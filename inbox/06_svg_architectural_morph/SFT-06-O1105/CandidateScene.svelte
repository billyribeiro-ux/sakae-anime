<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 05</small><h1>Lost Lens</h1></header>
  <figure>
    <svg role="img" aria-label="A prism bends the horizon into ribbons." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture4" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><ellipse cx="0" cy="0" rx="316" ry="181" fill="white" stroke="none" stroke-width="0"/><circle cx="0" cy="0" r="77" fill="black" stroke="none" stroke-width="0"/></g>
        </mask>
      </defs>
      <circle cx="0" cy="0" r="41" fill="var(--ink)" stroke="none" stroke-width="0"/>
      <g mask="url(#aperture4)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--shade)"/>
        <g class="tide">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*29)+')'}><path d="M-474 -141C-190 -432 128 154 487 -161" fill="none" stroke="var(--light)" stroke-width="12" /></g>
        {/each}</g><path d="M-480 0H510" fill="none" stroke="var(--ink)" stroke-width="14" />
      </g>
    </svg>
  </figure>
  <p>A prism bends the horizon into ribbons.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(97.6% 0.053 100.4); --paper: oklch(92.3% 0.027 281.3); --ink: oklch(20.2% 0.045 283.5); --spot: oklch(55.5% 0.184 263.7); --shade: oklch(79.0% 0.054 301.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"detail" "poster" "head" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(ellipse,var(--spot),transparent 66%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(19deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"head detail" "poster poster" "open open";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} button{justify-self:center;min-width:30vw}p{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 3.78s ease-in-out infinite alternate}
    @keyframes drift {to{transform:scale(1.3)}}
  }
  
</style>

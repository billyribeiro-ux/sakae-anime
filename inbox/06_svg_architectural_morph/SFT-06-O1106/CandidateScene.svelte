<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 06</small><h1>Slate Choir</h1></header>
  <figure>
    <svg role="img" aria-label="Shadows climb the pipes of a stone organ." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture5" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white">{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*81)+' '+(j*0)+')'}><rect x="-274" y="-209" width="63" height="439" rx="32" fill="white" stroke="none" stroke-width="0" /></g>
        {/each}</g>
        </mask>
      </defs>
      
      <g mask="url(#aperture5)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:14},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*25.714)+' 0 0)'}><path d="M-23 -431L69 -404L0 0Z" fill="var(--shade)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="0" r="72" fill="var(--ink)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>Shadows climb the pipes of a stone organ.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(80.4% 0.144 74.8); --paper: oklch(21.1% 0.004 164.7); --ink: oklch(94.4% 0.017 99.6); --spot: oklch(58.6% 0.141 37.8); --shade: oklch(67.6% 0.022 145.3);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "open" "detail";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(to bottom,transparent 61%,var(--shade) 61%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(20deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster detail" "poster open" "poster head";grid-template-columns:62fr 38fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 4.11s ease-in-out infinite alternate}
    @keyframes drift {to{transform:rotate(33deg)}}
  }
  
</style>

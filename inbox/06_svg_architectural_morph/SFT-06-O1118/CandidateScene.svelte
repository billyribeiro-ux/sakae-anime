<script lang="ts">
  import '@fontsource-variable/fraunces';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 18</small><h1>Frog Choir</h1></header>
  <figure>
    <svg role="img" aria-label="The pond swells as a pair of eyes rises." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture17" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><ellipse cx="0" cy="51" rx="262" ry="149" fill="white" stroke="none" stroke-width="0"/>{#each Array.from({length:2},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*246)+' '+(j*0)+')'}><circle cx="-123" cy="-65" r="88" fill="white" stroke="none" stroke-width="0"/><circle cx="-123" cy="-65" r="28" fill="black" stroke="none" stroke-width="0"/></g>
        {/each}</g>
        </mask>
      </defs>
      
      <g mask="url(#aperture17)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--shade)"/>
        <g class="tide"><path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--light)" stroke="none" stroke-width="0" />{#each Array.from({length:5},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*0)+' '+(j*31)+')'}><g transform="translate(0 -4)"><path d="M-502 0Q-439 -48 -366 0T-215 0T-62 0T91 0T244 0T397 0T550 0" fill="none" stroke="var(--ink)" stroke-width="9" /></g></g>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <p>The pond swells as a pair of eyes rises.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(80.0% 0.103 352.6); --paper: oklch(88.0% 0.054 117.8); --ink: oklch(32.3% 0.055 144.2); --spot: oklch(53.5% 0.157 34.7); --shade: oklch(60.9% 0.113 132.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "open" "detail";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(ellipse,var(--spot),transparent 68%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(32deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster poster poster" "head detail open";grid-template-columns:36fr 41fr 23fr;grid-template-rows:1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:center}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 3.45s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateY(-49px)}}
  }
  
</style>

<script lang="ts">
  import '@fontsource-variable/fraunces';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 08</small><h1>Pear Season</h1></header>
  <figure>
    <svg role="img" aria-label="A warm orchard hides inside the fruit." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture7" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><path d="M-87 -131C-70 -231 74 -231 97 -131S273 78 160 189Q0 296 -160 189C-264 75 -112 -25 -87 -131Z" fill="white" stroke="none" stroke-width="0" /><ellipse cx="77" cy="-223" rx="61" ry="31" fill="white" stroke="none" stroke-width="0"/></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture7)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:8},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*86)+' '+(j*0)+')'}><rect x="-316" y="38" width="11" height="292" rx="0" fill="var(--paper)" stroke="none" stroke-width="0" /><ellipse cx="-312" cy="-19" rx="56" ry="96" fill="var(--shade)" stroke="none" stroke-width="0"/></g>
        {/each}</g><path d="M-524 106Q-411 39 -281 105T-24 105T244 105T513 105V410H-524Z" fill="var(--paper)" stroke="none" stroke-width="0" />
      </g>
    </svg>
  </figure>
  <p>A warm orchard hides inside the fruit.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(80.0% 0.103 352.6); --paper: oklch(27.0% 0.051 144.9); --ink: oklch(94.7% 0.104 105.3); --spot: oklch(83.5% 0.138 73.3); --shade: oklch(57.9% 0.090 149.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"detail" "poster" "head" "open";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:radial-gradient(ellipse at bottom,var(--shade),transparent 53%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(22deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"head poster" "detail poster" "open poster";grid-template-columns:27fr 73fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} p{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 2.46s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translateX(-78px)}}
  }
  
</style>

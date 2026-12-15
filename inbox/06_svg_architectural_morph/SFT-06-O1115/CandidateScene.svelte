<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 15</small><h1>Ripple Bell</h1></header>
  <figure>
    <svg role="img" aria-label="Underwater currents strike the chime." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture14" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><path d="M-245 156Q-152 99 -149 -37C-142 -279 137 -279 147 -37Q155 98 246 156Z" fill="white" stroke="none" stroke-width="0" /><circle cx="0" cy="184" r="56" fill="white" stroke="none" stroke-width="0"/></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture14)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:13},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*27.692)+' 0 0)'}><ellipse cx="0" cy="0" rx="231" ry="57" fill="none" stroke="var(--light)" stroke-width="7"/></g>
        {/each}</g><circle cx="0" cy="-37" r="68" fill="var(--paper)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>Underwater currents strike the chime.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(97.6% 0.053 100.4); --paper: oklch(19.9% 0.043 264.6); --ink: oklch(95.3% 0.022 260.7); --spot: oklch(88.8% 0.150 174.8); --shade: oklch(52.3% 0.140 275.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:560 clamp(1rem,1.6vw,2rem)/1.15 'Space Grotesk Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:99px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "open" "detail";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(125deg,transparent 43%,var(--shade) 43%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(29deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"head detail" "poster poster" "open open";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} button{justify-self:center;min-width:30vw}p{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 2.46s ease-in-out infinite alternate}
    @keyframes drift {to{transform:scale(1.3)}}
  }
  
</style>

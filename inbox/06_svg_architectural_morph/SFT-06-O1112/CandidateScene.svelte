<script lang="ts">
  import '@fontsource-variable/archivo';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 12</small><h1>Transit Pin</h1></header>
  <figure>
    <svg role="img" aria-label="Two railway lines point toward the centre." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture11" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><path d="M0 265Q-191 32 -191 -67A191 191 0 1 1 191 -67Q191 32 0 265Z" fill="white" stroke="none" stroke-width="0" /></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture11)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--spot)"/>
        <g class="tide">{#each Array.from({length:17},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*62)+' '+(j*0)+')'}><rect x="-450" y="-340" width="31" height="713" rx="0" fill="var(--ink)" stroke="none" stroke-width="0" /></g>
        {/each}</g><circle cx="0" cy="-54" r="88" fill="var(--paper)" stroke="none" stroke-width="0"/>
      </g>
    </svg>
  </figure>
  <p>Two railway lines point toward the centre.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(85.4% 0.080 15.0); --paper: oklch(41.4% 0.188 261.8); --ink: oklch(95.7% 0.027 95.3); --spot: oklch(87.5% 0.170 98.5); --shade: oklch(18.9% 0.019 235.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:850 clamp(1rem,1.6vw,2rem)/1.15 'Archivo Variable',sans-serif;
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
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:repeating-linear-gradient(150deg,var(--paper) 0 49px,var(--shade) 49px 51px)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(26deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"open poster" "head poster" "detail poster";grid-template-columns:35fr 65fr;grid-template-rows:auto 1fr auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} header{align-self:end}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 3.78s ease-in-out infinite alternate}
    @keyframes drift {to{transform:skewX(19deg)}}
  }
  
</style>

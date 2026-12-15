<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  let open = $state(false);
</script>

<main class={{ open }}>
  <header><small>Window 21</small><h1>Night Flight</h1></header>
  <figure>
    <svg role="img" aria-label="A crescent gathers migrating swifts." viewBox="-380 -305 760 610">
      <defs>
        <mask id="aperture20" maskUnits="userSpaceOnUse" x="-546" y="-433" width="1092" height="866">
          <g class="rim" fill="white"><circle cx="0" cy="0" r="251" fill="white" stroke="none" stroke-width="0"/><circle cx="-103" cy="-83" r="203" fill="black" stroke="none" stroke-width="0"/></g>
        </mask>
      </defs>
      
      <g mask="url(#aperture20)">
        <rect x="-490" y="-406" width="980" height="812" fill="var(--light)"/>
        <g class="tide">{#each Array.from({length:24},(_,index)=>index) as j (j)}
          <path d="M-47 -12L0 -1L47 -12L0 13Z" fill="var(--paper)" transform={'translate('+(j*69%451-201)+' '+(j*31%441-194)+')'}/>
        {/each}</g>
      </g>
    </svg>
  </figure>
  <p>A crescent gathers migrating swifts.</p>
  <button aria-pressed={open} onclick={()=>open=!open}>{open?'Restore cutout':'Expand view'}　↗</button>
</main>

<style>
  main { --light:oklch(92.6% 0.101 91.7); --paper: oklch(21.9% 0.024 181.4); --ink: oklch(94.0% 0.042 87.4); --spot: oklch(78.1% 0.124 70.2); --shade: oklch(46.7% 0.055 190.4);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main {box-sizing:border-box;height:100dvh;display:grid;grid-template-areas:"head" "poster" "open" "detail";grid-template-rows:auto 1fr auto auto;gap:2.5dvh 3vw;padding:5dvh 5vw;overflow:clip}
  header {grid-area:head;align-self:center}
  h1 {font-size:clamp(2.2rem,8.4vw,5.8rem);line-height:1;margin:.1em 0 0;letter-spacing:-.04em}
  small {font:600 clamp(.82rem,1.2vw,1.4rem) system-ui;text-transform:uppercase;letter-spacing:.15em}
  figure {grid-area:poster;position:relative;min-height:0;margin:0;overflow:hidden;background:linear-gradient(17deg,var(--shade),transparent 64%)}
  svg {position:absolute;inset:0;width:100%;height:100%;overflow:visible}
  .open .rim {transform:scale(2.13) rotate(35deg)}
  p {grid-area:detail;align-self:center;font:500 clamp(1.1rem,2.5vw,2.4rem)/1.18 system-ui;margin:0;text-wrap:balance}
  button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.4vw,1.6rem);padding:.4em}
  button[aria-pressed=true]{background:var(--ink);color:var(--paper)}
  @media(min-width:960px){
    main {grid-template-areas:"poster head" "poster detail" "poster open";grid-template-columns:68fr 32fr;grid-template-rows:1fr auto auto;padding:5dvh 4vw}
    h1 {font-size:min(4.5vw,9dvh)} header{text-align:right}
  }
  @media(prefers-reduced-motion:no-preference) {
    .rim {transition:transform 1.3s cubic-bezier(.2,.73,.26,1)}
    .tide {animation:drift 4.44s ease-in-out infinite alternate}
    @keyframes drift {to{transform:translate(66px,-41px)}}
  }
  
</style>

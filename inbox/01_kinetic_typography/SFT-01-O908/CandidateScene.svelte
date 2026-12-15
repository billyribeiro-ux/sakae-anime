<script lang="ts">
  import '@fontsource-variable/fraunces';
  const attraction = 'Bloom Room';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:10},(_,index)=>index) as j (j)}
          <g transform={'rotate('+(j*36.0)+' 500 360)'}><ellipse cx="500" cy="185" rx="122" ry="170" fill="var(--spot)" stroke="var(--paper)" stroke-width="9"/></g>
        {/each}</g><circle cx="500" cy="360" r="173" fill="var(--shade)" stroke="var(--ink)" stroke-width="10"/><path d="M290 357A210 210 0 1 1 710 357A210 210 0 1 1 290 357" fill="none" stroke="var(--ink)" stroke-width="19" stroke-linecap="round" stroke-dasharray="1 35" class="bulbs"/><g class="pulse"><text x="500" y="394" text-anchor="middle" textLength="826" lengthAdjust="spacingAndGlyphs" font-size="247" fill="var(--ink)" stroke="var(--paper)" stroke-width="27" transform="rotate(-8 500 394)" >Bloom</text></g><text x="500" y="561" text-anchor="middle" textLength="626" lengthAdjust="spacingAndGlyphs" font-size="169" fill="var(--paper)" stroke="var(--ink)" stroke-width="16" transform="rotate(-8 500 561)" >Room</text>
    </svg>
  </div>
  <output>22:20 <small>Dahlia Tent</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Bloom Room　/　Dahlia Tent</strong>
    <p>22:20　·　Walk beneath a canopy of paper petals opening in waves.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(60.5% 0.113 167.5); --paper: oklch(31.6% 0.081 332.1); --ink: oklch(97.2% 0.091 104.6); --spot: oklch(73.0% 0.167 4.3); --shade: oklch(56.6% 0.221 25.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:480 clamp(1rem,1.6vw,2rem)/1.15 'Fraunces Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:28px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(circle at 87% 92%,var(--light),transparent 34%),var(--paper) }
  header {grid-area:hall}
  h1 {font-size:clamp(2rem,9vw,4.8rem);line-height:1;margin:.22em 0}
  div {grid-area:art;min-height:0;position:relative}
  svg {width:100%;height:100%;position:absolute;inset:0;overflow:visible}
  text {paint-order:stroke fill;stroke-linejoin:round}
  output {grid-area:time;font-size:clamp(2.2rem,8vw,6rem);font-variant-numeric:tabular-nums}
  small {display:block;text-transform:uppercase;font:600 clamp(.78rem,1.3vw,1.4rem)/1.55 system-ui;letter-spacing:.15em}
  main > button {grid-area:open;min-height:7dvh;font-size:clamp(1rem,1.6vw,1.5rem)}

  aside {background:var(--ink);color:var(--paper);width:min(70vw,26rem);padding:2rem;font:500 clamp(1rem,1.6vw,1.35rem)/1.5 system-ui;border:0}
  aside button {color:var(--ink)}
  aside::backdrop {background:oklch(12% .04 260/.68)}
  @media (min-width:920px) {
    main {grid-template-areas:"hall time" "art art" "open open";grid-template-columns:1fr 1fr;grid-template-rows:auto 1fr auto;header{text-align:left} output{text-align:right;font-size:2rem} button{justify-self:center;min-width:25vw};padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 3.95s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.57s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(36deg)}}
    @keyframes flash {to {transform:scale(1.08)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
  div{scale:1.26}
  @media(max-width:919px) {
    main{background:radial-gradient(ellipse 65% 31%,var(--paper) 91%,var(--ink) 92%,var(--light) 93%);color:var(--paper)}
    div{scale:1.15 1.5}
    main > button{color:var(--ink)}
  }
  @media(max-width:919px){main{background:radial-gradient(ellipse 65% 31%,var(--paper) 91%,var(--light) 92%,var(--ink) 93%)}}
</style>

<script lang="ts">
  import '@fontsource-variable/plus-jakarta-sans';
  const attraction = 'Gold Bell';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <path d="M180 656V219Q502 -148 820 219V656Z" fill="none" stroke="var(--shade)" stroke-width="24" /><g class="swing"><circle cx="500" cy="592" r="93" fill="var(--shade)" stroke="none" stroke-width="0"/><path d="M253 581C360 482 228 184 500 184S671 485 747 581Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="9" /><circle cx="500" cy="156" r="30" fill="var(--spot)" stroke="none" stroke-width="0"/></g><path d="M230 330Q500 -102 770 330" fill="none" stroke="var(--light)" stroke-width="13" stroke-linecap="round" stroke-dasharray="1 31" class="bulbs"/><g class="pulse"><text x="515" y="421" text-anchor="middle" textLength="749" lengthAdjust="spacingAndGlyphs" font-size="222" fill="var(--ink)" stroke="var(--paper)" stroke-width="21" transform="rotate(0 515 421)" >GOLD</text></g><text x="501" y="558" text-anchor="middle" textLength="356" lengthAdjust="spacingAndGlyphs" font-size="96" fill="var(--paper)" stroke="none" stroke-width="0" transform="rotate(0 501 558)" >B E L L</text>
    </svg>
  </div>
  <output>22:00 <small>Bell Tower</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Gold Bell　/　Bell Tower</strong>
    <p>22:00　·　Visit the carillon loft for a peal across the fairgrounds.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(93.6% 0.084 95.2); --paper: oklch(22.7% 0.016 268.9); --ink: oklch(93.5% 0.029 89.6); --spot: oklch(76.2% 0.134 74.9); --shade: oklch(52.4% 0.056 67.1);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(90deg,var(--shade) 1%,transparent 1% 99%,var(--shade) 99%),var(--paper) }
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
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.17s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(12deg)}}
    @keyframes flash {to {transform:scaleX(1.13)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>

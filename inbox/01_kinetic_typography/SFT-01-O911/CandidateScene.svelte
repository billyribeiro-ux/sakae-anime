<script lang="ts">
  import '@fontsource/instrument-serif/latin-400.css';
  const attraction = 'Fox Trot';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing"><path d="M113 42L390 201L650 181L912 47L833 379L505 655L176 361Z" fill="var(--spot)" stroke="var(--ink)" stroke-width="6" /><path d="M176 361Q389 201 505 607Q582 221 833 379L505 655Z" fill="var(--ink)" stroke="none" stroke-width="0" /><circle cx="506" cy="601" r="37" fill="var(--paper)" stroke="none" stroke-width="0"/><path d="M282 338L370 358M613 355L701 339" fill="none" stroke="var(--paper)" stroke-width="13" /></g><path d="M88 89L140 389L496 692L862 406L937 117" fill="none" stroke="var(--light)" stroke-width="13" stroke-linecap="round" stroke-dasharray="1 28" class="bulbs"/><g class="pulse"><text x="499" y="263" text-anchor="middle" textLength="375" lengthAdjust="spacingAndGlyphs" font-size="214" fill="var(--ink)" stroke="var(--paper)" stroke-width="10" transform="rotate(0 499 263)" >Fox</text></g><text x="735" y="573" text-anchor="middle" textLength="382" lengthAdjust="spacingAndGlyphs" font-size="213" fill="var(--light)" stroke="var(--paper)" stroke-width="11" transform="rotate(-5 735 573)" >Trot</text>
    </svg>
  </div>
  <output>23:00 <small>Orchid Lounge</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Fox Trot　/　Orchid Lounge</strong>
    <p>23:00　·　A masked duo teaches the foxtrot before the house band begins.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(82.9% 0.127 82.9); --paper: oklch(22.1% 0.021 292.9); --ink: oklch(93.5% 0.041 73.2); --spot: oklch(63.1% 0.186 35.0); --shade: oklch(30.5% 0.048 311.2);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"hall" "art" "time" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:linear-gradient(to bottom,var(--shade) 70%,transparent 70%),var(--paper) }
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
    main {grid-template-areas:"art time" "art hall" "art open";grid-template-columns:70fr 30fr;grid-template-rows:1fr auto auto;padding:6dvh 4vw;gap:2vw}
    h1 {font-size:min(4.9vw,9dvh)}
  }
  @media (prefers-reduced-motion:no-preference) {
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.70s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.17s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:rotate(5deg)}}
    @keyframes flash {to {transform:skewX(-9deg)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
</style>

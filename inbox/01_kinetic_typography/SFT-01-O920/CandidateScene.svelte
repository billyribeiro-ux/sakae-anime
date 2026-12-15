<script lang="ts">
  import '@fontsource-variable/bricolage-grotesque';
  const attraction = 'Jelly Jam';
</script>

<main>
  <header><small>Midnight Fair</small><h1>{attraction}</h1></header>
  <div>
    <svg viewBox="0 0 1000 720" aria-hidden="true">
      <g class="swing">{#each Array.from({length:6},(_,index)=>index) as j (j)}
          <g transform={'translate('+(j*100)+' '+(j*0)+')'}><path d="M239 329Q151 400 266 502T278 676" fill="none" stroke="var(--spot)" stroke-width="23" /></g>
        {/each}<path d="M161 320C161 -21 835 -42 835 320Z" fill="var(--shade)" stroke="none" stroke-width="0" /><path d="M173 322H829" fill="none" stroke="var(--light)" stroke-width="22" stroke-linecap="round" stroke-dasharray="1 38" class="bulbs"/></g><g class="pulse"><text x="495" y="323" text-anchor="middle" textLength="735" lengthAdjust="spacingAndGlyphs" font-size="259" fill="var(--ink)" stroke="var(--paper)" stroke-width="22" transform="rotate(0 495 323)" >Jelly</text></g><text x="472" y="579" text-anchor="middle" textLength="651" lengthAdjust="spacingAndGlyphs" font-size="267" fill="var(--light)" stroke="var(--paper)" stroke-width="21" transform="rotate(0 472 579)" >Jam</text>
    </svg>
  </div>
  <output>01:05 <small>Arcade Pool</small></output>
  <button popovertarget="bill">Playbill　↗</button>
  <aside popover="auto" id="bill">
    <strong>Jelly Jam　/　Arcade Pool</strong>
    <p>01:05　·　Suspended jellyfish pulse above a late electronic jam.</p>
    <button popovertarget="bill" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --light:oklch(91.9% 0.129 195.2); --paper: oklch(26.7% 0.118 291.0); --ink: oklch(96.8% 0.017 304.8); --spot: oklch(66.6% 0.165 264.0); --shade: oklch(77.5% 0.209 331.0);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:770 clamp(1rem,1.6vw,2rem)/1.15 'Bricolage Grotesque Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:999px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh;box-sizing:border-box;display:grid;grid-template-areas:"time" "art" "hall" "open";grid-template-rows:auto 1fr auto auto;gap:3dvh;padding:5dvh 5vw;text-align:center;overflow:clip;background:radial-gradient(circle at 10% 70%,var(--spot),transparent 49%),var(--paper) }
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
    .swing {transform-box:fill-box;transform-origin:center;animation:turn 2.95s ease-in-out alternate infinite}
    .pulse {transform-box:fill-box;transform-origin:center;animation:flash 1.97s cubic-bezier(.37,0,.42,1) alternate infinite}
    .bulbs {animation:chase 2.1s linear infinite alternate}
    @keyframes turn {to {transform:scaleY(.81) skewX(7deg)}}
    @keyframes flash {to {transform:translateY(-29px)}}
    @keyframes chase {to {stroke-dashoffset:65;opacity:.58}}
  }
  
  @media(max-width:919px) {
    main{background:linear-gradient(164deg,var(--paper) 22%,var(--shade) 23% 70%,var(--paper) 71%)}
    div{scale:1.1 1.45;rotate:7deg}
    header, output{background:var(--paper)}
  }
  @media(min-width:920px){div{scale:1.17}}
</style>

<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/jetbrains-mono';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'scale(.89,1.03)'},{transform:'none'}],{
        easing:'cubic-bezier(.27,.92,.32,1)', duration:180000/138, iterations:Infinity,
        direction:'alternate', delay:-index*30000/138
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/138; }
        else bar.play();
      }
    }
    sync();
    preference.addEventListener('change',sync);
    return () => {
      preference.removeEventListener('change',sync);
      bars.forEach(bar => bar.cancel());
    };
  };
</script>

<main>
  <header>Electronic suite</header>
  <strong>09 Feb</strong>
  <h1 aria-label="Deep Space">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      {#each Array.from({length:8},(_,index)=>index) as j (j)}
          <circle r={21+j*51} cx="660" cy="259" stroke="var(--shade)" fill="none" stroke-dasharray="4 11" stroke-width="15"/>
        {/each}<g transform="translate(82 299) rotate(0)">
          <text class="word" font-size="275" text-anchor="start" textLength="724" lengthAdjust="spacingAndGlyphs" fill="var(--spot)" stroke="none" stroke-width="0" font-style="normal">DEEP</text>
        </g><g transform="translate(17 575) rotate(0)">
          <text class="word" font-size="337" text-anchor="start" textLength="969" lengthAdjust="spacingAndGlyphs" fill="var(--paper)" stroke="var(--ink)" stroke-width="3" font-style="normal">SPACE</text>
        </g>
    </svg>
  </h1>
  <span>Sector West</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Deep Space</h2>
    <p>19:30　Array one</p>
    <p>20:45　Transfer window</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(20.2% 0.026 204.0); --ink: oklch(92.4% 0.063 168.1); --spot: oklch(88.2% 0.225 130.6); --shade: oklch(56.1% 0.065 203.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:500 clamp(1rem,1.6vw,2rem)/1.15 'JetBrains Mono Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:2px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; padding:5dvh 5vw; box-sizing:border-box; display:grid; align-items:center; gap:2.5dvh 3vw; overflow:clip;
    grid-template-areas:"date event" "bill bill" "venue action"; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr auto }
  header { grid-area:event; font:600 clamp(.87rem,1.54vw,1.9rem)/1.11 system-ui; background:var(--shade); padding:.3em; color:var(--paper) }
  strong { grid-area:date; font-size:clamp(1.5rem,5vw,5.5rem); line-height:1; font-weight:inherit; text-align:left }
  span { grid-area:venue; font-size:clamp(1.1rem,2.35vw,3.3rem) }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.8rem); padding:.5em }
  h1 { grid-area:bill; position:relative; margin:0; font-weight:inherit; height:100%; min-height:0; overflow:hidden }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  .word { transform-origin:center; transform-box:fill-box }
  aside { width:min(19rem,72vw); padding:2rem; border:2px solid; background:var(--paper); color:var(--ink); font:1rem system-ui }
  aside::backdrop { background:oklch(12% 0 0/.72) }
  @media (min-width:900px) {
    main { grid-template-areas:"event event date" "bill bill bill" "venue action action"; grid-template-columns:1fr 1fr 1fr; grid-template-rows:auto 1fr auto }
    strong { text-align:left }
  }
main {background:repeating-linear-gradient(0deg,transparent 0 9px,oklch(80% .17 109/.09) 9px 10px),radial-gradient(circle at 39% 29%,var(--shade),var(--paper) 72%)} h1 {rotate:-8deg} h1 circle{stroke:var(--ink);stroke-width:8px} .word {paint-order:stroke;stroke-width:17px;stroke:var(--paper);fill:var(--spot)}
</style>

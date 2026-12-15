<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource-variable/plus-jakarta-sans';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'skewY(4deg)'},{transform:'none'}],{
        easing:'cubic-bezier(.6,.05,.2,1)', duration:180000/111, iterations:Infinity,
        direction:'alternate', delay:-index*30000/111
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/111; }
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
  <header>Industrial orchestra</header>
  <strong>06 Feb</strong>
  <h1 aria-label="Iron Choir">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <rect x="0" y="24" width="1000" height="626" fill="var(--shade)"/>{#each Array.from({length:7},(_,index)=>index) as j (j)}
          <rect x={39+139*j} y="43" width="62" height="577" fill="var(--paper)"/>
        {/each}<g transform="translate(171 296) rotate(0)">
          <text class="word" font-size="303" text-anchor="start" textLength="791" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">IRON</text>
        </g><g transform="translate(30 597) rotate(0)">
          <text class="word" font-size="288" text-anchor="start" textLength="734" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">CHOIR</text>
        </g>
    </svg>
  </h1>
  <span>Old Mill</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>Iron Choir</h2>
    <p>19:30　Spinning frames</p>
    <p>20:45　Last shift</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(25.8% 0.004 308.3); --ink: oklch(93.6% 0.015 80.7); --spot: oklch(80.0% 0.073 72.7); --shade: oklch(49.6% 0.095 44.7);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:700 clamp(1rem,1.6vw,2rem)/1.15 'Plus Jakarta Sans Variable',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:0 }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { height:100dvh; padding:5dvh 5vw; box-sizing:border-box; display:grid; align-items:center; gap:2.5dvh 3vw; overflow:clip;
    grid-template-areas:"event date" "bill bill" "venue action"; grid-template-columns:1fr 1fr; grid-template-rows:auto 1fr auto }
  header { grid-area:event; font:600 clamp(.87rem,1.54vw,1.9rem)/1.11 system-ui; border-left:.65em solid var(--spot); padding-left:.7em }
  strong { grid-area:date; font-size:clamp(1.5rem,5vw,5.5rem); line-height:1; font-weight:inherit; text-align:right }
  span { grid-area:venue; font-size:clamp(1.1rem,2.35vw,3.3rem) }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.8rem); padding:.5em }
  h1 { grid-area:bill; position:relative; margin:0; font-weight:inherit; height:100%; min-height:0; overflow:hidden }
  svg { width:100%; height:100%; position:absolute; inset:0 }
  .word { transform-origin:center; transform-box:fill-box }
  aside { width:min(19rem,72vw); padding:2rem; border:2px solid; background:var(--paper); color:var(--ink); font:1rem system-ui }
  aside::backdrop { background:oklch(12% 0 0/.72) }
  @media (min-width:900px) {
    main { grid-template-areas:"event bill" "date bill" "venue bill" "action bill"; grid-template-columns:21fr 79fr; grid-template-rows:auto 1fr auto auto }
    strong { text-align:left }
  }
main{background:linear-gradient(0deg,var(--spot) 20%,var(--paper) 20%)} h1 {clip-path:polygon(4% 0,100% 15%,90% 100%,0 84%); rotate:6deg} .word{stroke:var(--paper);stroke-width:6px;font-style:italic}
</style>

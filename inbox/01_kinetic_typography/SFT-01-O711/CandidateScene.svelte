<script lang="ts">
  import type { Attachment } from 'svelte/attachments';
  import '@fontsource/instrument-serif/latin-400.css';

  const pulse: Attachment<SVGSVGElement> = svg => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const bars = Array.from(svg.querySelectorAll('text'), (word,index) =>
      word.animate([{transform:'scale(1,.81)'},{transform:'none'}],{
        easing:'cubic-bezier(.27,.92,.32,1)', duration:180000/94, iterations:Infinity,
        direction:'alternate', delay:-index*30000/94
      }));
    function sync() {
      for (const bar of bars) {
        if (preference.matches) { bar.pause(); bar.currentTime = 180000/94; }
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
  <header>Monologue</header>
  <strong>11 May</strong>
  <h1 aria-label="One Take">
    <svg viewBox="-48 -42 1096 784" preserveAspectRatio="none" aria-hidden="true" {@attach pulse}>
      <rect x="-32" y="-22" fill="var(--spot)" width="1062" height="722" rx="120"/><g transform="translate(48 393) rotate(0)">
          <text class="word" font-size="425" text-anchor="start" textLength="937" lengthAdjust="spacingAndGlyphs" fill="var(--ink)" stroke="none" stroke-width="0" font-style="normal">One</text>
        </g><g transform="translate(26 645) rotate(0)">
          <text class="word" font-size="306" text-anchor="start" textLength="910" lengthAdjust="spacingAndGlyphs" fill="var(--shade)" stroke="none" stroke-width="0" font-style="italic">Take</text>
        </g><path d="M435 39H688V116H435Z" fill="var(--shade)" stroke="none" stroke-width="3" />
    </svg>
  </h1>
  <span>Movie House</span>
  <button popovertarget="score">Programme　↗</button>
  <aside popover="auto" id="score">
    <h2>One Take</h2>
    <p>19:30　A locked room</p>
    <p>20:45　Before the bell</p>
    <button popovertarget="score" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(20.6% 0.037 17.9); --ink: oklch(91.6% 0.084 82.8); --spot: oklch(64.8% 0.178 41.2); --shade: oklch(44.8% 0.081 60.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Instrument Serif',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:30px }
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
h1{background:radial-gradient(ellipse at 43% 50%,var(--shade) 42%,transparent 43%);rotate:7deg} .word{stroke:var(--paper);stroke-width:4px;fill:var(--ink)} h1 g:nth-child(3) text{fill:var(--spot)}
h1{background:repeating-conic-gradient(from 27deg at 3% 47%,var(--shade) 0deg 4deg,transparent 4deg 8deg);rotate:-6deg}
    h1 g:nth-child(3) text{fill:var(--ink);stroke-width:12px;paint-order:stroke}
    header{background:var(--ink);color:var(--paper)}
      main {background:linear-gradient(0deg,var(--ink) 0 24%,var(--paper) 24%)}
  main > span {background:var(--ink);color:var(--paper);z-index:1;padding:.35em}
  main > button {z-index:1}
  h1 {background:radial-gradient(ellipse at center,var(--shade) 32%,transparent 32.2%),repeating-linear-gradient(90deg,var(--ink) 0 13px,transparent 13px 30px);rotate:0deg;border-radius:50%;border:2px solid}
  h1 svg{scale:.78}
  strong{background:var(--paper);color:var(--ink);z-index:1}
  @media(max-width:899px){main{grid-template-areas:"event date" "bill bill" "action action" "venue venue";grid-template-rows:auto 1fr auto auto} h1 {align-self:center;height:91%;border-radius:32% 32% 8% 8%;rotate:-7deg} main > span{text-align:center}}
</style>

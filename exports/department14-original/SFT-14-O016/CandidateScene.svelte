<script lang="ts">
  import '@fontsource-variable/space-grotesk';
  import { page } from '$app/state';
  const initial = $derived(page.url.searchParams.get('frame') === '2' ? 1 : 0);
  let flipped = $state(false);
  const active = $derived(flipped ? 1 - initial : initial);
  const labels = ['Front', 'Back'];
</script>

<main>
  <header><strong>◫　Portico Bureau</strong><span>Kyoto　/　09</span></header>
  <article>
    <section><h1>Transit</h1><small>Plan　09　 /　 Spatial model</small></section>
    <figure role="img" aria-label="Orbital paths around a navigation beacon" class={{ reverse: active === 1 }}><svg viewBox="-310 -310 620 620" aria-hidden="true">
    <defs>
      <radialGradient id="pearl" cx=".3" cy=".25" r=".72">
        <stop stop-color="#fff"/><stop offset=".25" stop-color="var(--a)"/><stop offset=".86" stop-color="var(--b)"/><stop offset="1" stop-color="var(--c)"/>
      </radialGradient>
    </defs>
    <path d="M-280 0H280M0 -280V280M-260 -260H260V260H-260Z" fill="none" stroke="var(--a)" opacity=".35"/>
    <g class="drift">
      <circle r="46" fill="url(#pearl)"/><path d="M-288 0H288M0 -288V288" stroke="var(--a)" stroke-dasharray="2 5"/>
      {#each Array(14) as _, i (i)}
        <g transform="rotate({i*180/14})"><ellipse rx="254" ry={84+3*i} stroke="var(--a)" opacity=".73" fill="none" stroke-width="1.4"/><circle cx="254" r={i%3?4:8} fill="var(--c)"/></g>
      {/each}
    </g>
  </svg></figure>
    <div class="controls">{#each labels as label, index (label)}
      <button type="button" aria-pressed={index === active} onclick={() => flipped = initial !== index}>{label}</button>
    {/each}</div>
  </article>
  <footer><span>Section drawing</span><span aria-hidden="true">+　　+　　+</span></footer>
</main>

<style>
  main {
    --bg:oklch(from #252522 l c h); --ink:oklch(from #eae4cc l c h); --a:#d8b574; --b:#78654c; --c:#b4b1a2;
    color:var(--ink); background:repeating-linear-gradient(90deg, transparent 0 12.4vw,#ffffff0a 12.4vw 12.5vw),var(--bg);
    min-height:100dvh; padding:0 6vw; display:flex; flex-direction:column;
    font:500 clamp(10px,1vw,14px)/1.4 ui-monospace,monospace; letter-spacing:.09em;
  }
  header,footer,.controls { display:flex; align-items:center; justify-content:space-between; gap:1em; flex-wrap:wrap }
  header,footer,small { text-transform:uppercase; font-size:inherit }
  header { min-height:8dvh;  }
  footer { min-height:7dvh; border-top:1px solid color-mix(in oklch,currentColor 42%,transparent) }
  article { flex:1; display:grid; grid-template-areas:"intro" "art" "controls"; grid-template-columns:minmax(0,1fr); align-items:center; gap:1rem; padding:1.5rem 0; text-align:start }
  section { grid-area:intro }
  h1 { margin:.09em 0; font:550 clamp(2rem,18.9vw,8rem)/1.03 'Space Grotesk Variable',sans-serif; letter-spacing:-.058em; overflow-wrap:anywhere;  }
  figure { grid-area:art; margin:0; width:min(100%,48dvh); aspect-ratio:1; justify-self:center; position:relative }
  .reverse { transform:scaleX(-1) rotate(32deg); filter:hue-rotate(54deg) }
  svg { display:block; width:100%; height:100% }
  .controls { grid-area:controls; justify-content:start }
  button { font:inherit; min-height:48px; min-width:48px; background:var(--ink); color:var(--bg); padding:0 1.5em; border:1px solid var(--ink); border-radius:1px; cursor:pointer }
  button[aria-pressed="false"] { background:transparent; color:var(--ink) }
  button:focus-visible { outline:3px solid var(--ink); outline-offset:4px }
  @media (hover: hover) and (pointer: fine) { button:hover { box-shadow:0 0 0 2px var(--ink) } }
  @media (min-width:768px) {
    main { padding:0 5vw; font-size:clamp(12px,1vw,16px) }
    figure { width:min(100%,56dvh) }
  }
  @media (min-width:1200px) {
    article { grid-template-areas:"intro art" "controls art"; grid-template-columns:1fr 1.25fr; grid-template-rows:1fr auto; width:min(100%,1680px); margin:auto }
    figure { width:min(100%,min(52vw,72dvh)); grid-area:art }
    h1 { font-size:min(9.4vw,24dvh) }
    section { align-self:end }
    .controls { align-self:start }
  }
  @media (prefers-reduced-motion: no-preference) {
    .drift { animation: drift 4s cubic-bezier(.45,0,.25,1) infinite alternate }
    figure { transition: transform .55s cubic-bezier(.45,0,.25,1) }
  }
  @keyframes drift { to { transform:scale(.91) rotate(-8deg) } }
</style>

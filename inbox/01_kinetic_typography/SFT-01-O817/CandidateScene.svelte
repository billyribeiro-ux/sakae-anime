<script lang="ts">
  import '@fontsource/cormorant-garamond/latin-400.css';
  const headline = 'Sumi';
</script>

<main>
  <header><span>City theatre</span><span>Issue 17</span></header>
  <h1 aria-label={headline}>
    {#each Array.from(headline) as glyph,j (j)}
      <b aria-hidden="true" style:animation-delay={-j*.18+'s'}>{glyph}</b>
    {/each}
  </h1>
  <div aria-hidden="true">
    <svg viewBox="0 0 800 320" preserveAspectRatio="none">
      <circle cx="519" cy="162" r="134" fill="var(--spot)"/><path d="M22 223Q226 77 433 139Q525 196 789 21Q716 178 522 232Q183 156 88 287Z" fill="var(--ink)"/>
    </svg>
  </div>
  <h2>A brush for the skyline</h2>
  <button popovertarget="dispatch">Read dispatch　↗</button>
  <aside id="dispatch" popover="auto">
    <strong>City theatre</strong>
    <h3>A brush for the skyline</h3>
    <p>A drawing arm moves a charcoal brush along a paper facade.</p>
    <button popovertarget="dispatch" popovertargetaction="hide">Close</button>
  </aside>
</main>

<style>
  main { --paper: oklch(90.2% 0.022 95.3); --ink: oklch(26.1% 0.006 134.9); --spot: oklch(47.2% 0.027 60.7); --shade: oklch(52.1% 0.137 36.5);
    min-height:100dvh; background:var(--paper); color:var(--ink);
    font:400 clamp(1rem,1.6vw,2rem)/1.15 'Cormorant Garamond',sans-serif;
  }
  button { border:1px solid currentColor; background:var(--paper); color:inherit; padding:0 1.3em;
    min-width:48px; min-height:48px; font:500 13px system-ui; cursor:pointer; border-radius:50px }
  button:focus-visible {outline:3px solid currentColor;outline-offset:4px}
  @media (hover: hover) and (pointer: fine) {
    button:hover { background:var(--ink); color:var(--paper); border-color:var(--ink) }
  }
  main { display:grid; height:100dvh; grid-template-areas:"agency" "letters" "picture" "story" "action"; grid-template-rows:auto 1fr 1.2fr auto auto; gap:4dvh; padding:5dvh 5vw; box-sizing:border-box; overflow:clip }
  header { grid-area:agency; display:flex; justify-content:space-between; align-items:center; padding-bottom:1em; border-bottom:1px solid; font:600 clamp(.8rem,1.3vw,1.6rem)/1.2 system-ui; text-transform:uppercase; letter-spacing:.12em }
  h1 { grid-area:letters; font:inherit; font-size:min(18vw,25dvh); margin:0; line-height:1; display:flex; gap:.48vw; perspective:800px }
  b { font-weight:inherit; display:grid; place-items:center; flex:1; min-width:0; transform-origin:center }
  b {color:var(--ink); text-shadow:.03em .06em var(--shade); border-radius:3rem 0;} b:nth-child(3n){color:var(--spot)}
  h2 { grid-area:story; margin:0; align-self:center; font-weight:inherit; font-size:clamp(1.8rem,7.2vw,4.5rem); line-height:1.02; text-align:right }
  div { grid-area:picture; position:relative; min-height:0; overflow:hidden; background:repeating-linear-gradient(30deg,transparent 0 8px,color-mix(in oklch,var(--shade) 32%,transparent) 8px 9px) }
  svg { position:absolute; width:100%; height:100%; inset:0 }
  main > button { grid-area:action; font-size:clamp(.95rem,1.5vw,1.7rem); min-height:7dvh }
  aside { color:var(--ink); background:var(--paper); padding:2rem; width:min(70vw,27rem); border:1px solid; font:1.1rem/1.5 system-ui }
  aside::backdrop { background:oklch(10% 0 0/.63) }
  @media (min-width:920px) {
    main { grid-template-areas:"agency agency" "letters letters" "picture story" "picture action";grid-template-rows:auto 1fr .64fr auto;grid-template-columns:55fr 45fr;padding:5dvh 4vw;column-gap:6vw }
    h2 { font-size:min(4.4vw,9dvh) }
  }
  @media (prefers-reduced-motion:no-preference) {
    b { animation:flip 1.90s cubic-bezier(.5,.02,.28,1) infinite alternate }
    svg { animation:relay 4.2s ease-in-out infinite alternate }
    @keyframes flip { 50%,100% { transform:rotate(-8deg) } }
    @keyframes relay { from {transform:scale(.88)} to {transform:scale(1.08) translateX(-1%)} }
  }
</style>
